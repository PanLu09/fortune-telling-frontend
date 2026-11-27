<script setup>
import { throttle } from 'lodash-es'
import { cleanChatHistory, streamAssistantMessage } from '~/utils/fortuneApi'
const chatHistoryDiv = ref(null)
const loading = ref(false)
const chatHistory = ref([])
const loadingDiv = ref(null)
const userMessage = ref('')
const randomAnswer = ref({
    en: '',
    zh: ''
})

onMounted(() => {
    const savedHistory = localStorage.getItem('chatHistoryBook')
    if (savedHistory) {
        chatHistory.value = JSON.parse(savedHistory)
    }
})

const saveChatHistory = throttle((history) => {
    localStorage.setItem('chatHistoryBook', JSON.stringify(history))
}, 1000)

watch(chatHistory, async (newHistory) => {
    saveChatHistory(newHistory)
})

const scrollToBottom = () => {
    const lastItem = chatHistoryDiv.value?.[chatHistory.value.length - 1]
    if (lastItem) {
        lastItem.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
}

const handleChatHistory = async (input) => {
    try {
        chatHistory.value.push(input)
        await nextTick()

        scrollToBottom()

        loading.value = true
        await nextTick()
        // Scroll to loading div
        loadingDiv.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        if (!chatHistory.value.length) {
            throw new Error('Chat history is empty')
        }

        await fetchAlmanac() // this now handles streaming and chatHistory updates
    } catch (err) {
        loading.value = false
        // Show error message in chat
        chatHistory.value.push({
            role: 'assistant',
            content: '发生错误，请稍后再试。🛠️',
            renderedContent: '<p>发生错误，请稍后再试。🛠️</p>'
        })
    }
}

const fetchAlmanac = async () => {
    const lastMessage = chatHistory.value[chatHistory.value.length - 1];
    const content = lastMessage?.content;
    try {
        await streamAssistantMessage({
            endpoint: '/answer-book/query',
            conversationKey: 'answer_book',
            payload: {
                user_message: content,
                random_answer: randomAnswer.value,
                history: cleanChatHistory(chatHistory.value).slice(0, -1),
                stream: true,
            },
            chatHistory,
            onChunk: () => {
                loading.value = false
                scrollToBottom()
            },
            onDone: () => {
                loading.value = false
            },
        })
    } catch (error) {
        loading.value = false
        console.error('Error fetching data:', error)
        throw error
    }
}

const onUpdateBookAnswer = async (bookAnswer) => {
    console.log('random.answer:', bookAnswer.random_answer)
    userMessage.value = bookAnswer.user_message
    randomAnswer.value = bookAnswer.random_answer
    chatHistory.value.push({
        role: 'user',
        content: bookAnswer.user_message,
    })
    await nextTick()

    scrollToBottom()

    loading.value = true
    await nextTick()
    loadingDiv.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    await fetchAlmanac() // this now handles streaming and chatHistory updates
    console.log('userMessage:', userMessage.value)
    console.log('randomAnswer:', randomAnswer.value)
}
</script>

<template>
    <div class="fixed flex justify-center w-screen h-screen left-0">
        <div class="flex flex-col w-[904px] h-screen pt-[72px]">
            <div class="w-full h-[calc(100%_-_104px)] overflow-x-hidden overflow-y-auto"
                style="scrollbar-gutter: stable both-edges; scrollbar-width: thin;">
                <div class="w-full h-auto mb-[24px]">
                    <ol
                        class="list-none font-pingfang font-bold text-[#000000] text-left text-[32px] leading-[1.5] space-y-1">
                        <li>命运没有预设，只是一种悄无声息的倾斜。</li>
                        <li>你翻开的这一页📖，是风吹动时，命运洒下的光。</li>
                    </ol>
                </div>
                <div class="w-[854px] h-auto text-[#000000] text-[20px] leading-[1.5] font-pingfang">
                    <div class="break-all">
                        亲爱的朋友,无论如何,当迷茫让你感到无所适从,或当你觉得一切该抛个硬币来解决的时候,你来到这里,是一个正确的选择。在这里,你将获得心灵的指引和暖心的慰藉。
                    </div>
                </div>
                <div class="w-[716px] h-[455px] ml-[80px] mb-[24px]">
                    <BookWindow @update-book-answer="onUpdateBookAnswer" />
                </div>
                <div ref="chatHistoryDiv" v-for="(message, index) in chatHistory" :key="index"
                    class="flex-col h-auto w-[calc(100%_-_24px)] ml-[12px]">
                    <template v-if="message.role === 'user'">
                        <div class="flex justify-end w-full h-auto mt-72px mb-[24px] mr-0">
                            <div
                                class="flex min-w-[188px] max-w-[723.2px] min-h-[60px] rounded-[16px] bg-[#FF621A] justify-center items-center p-[16px]">
                                <div class="font-pingfang text-[20px] w-fit h-fit text-left leading-none py-[8px]">
                                    {{ message.content }}
                                </div>
                            </div>
                        </div>
                    </template>
                    <template v-else-if="message.role === 'assistant'">
                        <AssistantMessage
                            :message-id="`book-${index}`"
                            :rendered-content="message.renderedContent"
                            :references="message.ragReferences"
                        />
                    </template>
                </div>
                <template v-if="loading">
                    <div ref="loadingDiv" class="w-[90%] h-[180px] content-center ml-[24px] justify-start">
                        <div class="w-[36px] h-[36px]">
                            <img src="/icons/loading.svg" alt="loading"
                                class="w-full h-full object-contain animate-spin" />
                        </div>
                    </div>
                </template>
            </div>
            <BaziChatbox @updateChatHistory="handleChatHistory" :loading="loading" />
        </div>
    </div>
</template>

<style scoped></style>
