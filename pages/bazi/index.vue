<script setup>
import { throttle } from 'lodash-es'
import { cleanChatHistory, streamAssistantMessage } from '~/utils/fortuneApi'
const chatHistoryDiv = ref(null)
const loading = ref(false)
const chatHistory = ref([])
const loadingDiv = ref(null)

onMounted(() => {
    const savedHistory = localStorage.getItem('chatHistory')
    if (savedHistory) {
        chatHistory.value = JSON.parse(savedHistory)
    }
})

const saveChatHistory = throttle((history) => {
    localStorage.setItem('chatHistory', JSON.stringify(history))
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
            endpoint: '/almanac/query',
            conversationKey: 'bazi',
            payload: {
                user_message: content,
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
</script>

<template>
    <div class="fixed flex justify-center w-screen h-screen left-0">
        <div class="flex flex-col w-[904px] h-screen pt-[72px]">
            <div class="w-full h-[calc(100%_-_104px)] overflow-x-hidden overflow-y-auto"
                style="scrollbar-gutter: stable both-edges; scrollbar-width: thin;">
                <div class="w-full h-[144px] mb-[24px]">
                    <ol
                        class="list-none font-pingfang font-bold text-[#000000] text-left text-[32px] leading-[1.5] space-y-1">
                        <li>欢迎使用玄学助手! 👋</li>
                        <li>我是您的玄学咨询顾问，可以帮您解读日期、八字、五行等</li>
                        <li>玄学信息。</li>
                    </ol>
                </div>
                <!-- <div class="w-[310px] h-[78px]">
                <div class="flex w-full h-[20px] text-[#999999] leading-none text-[14px]">
                    选择日期
                    <div class="text-[#FF0000]">
                        *
                    </div>
                </div>
            </div> -->
                <div class="w-[854px] h-[210px] text-[#000000] text-[20px] leading-[1.5] font-pingfang">
                    <div class="font-[1000] break-all">
                        使用方法:
                    </div>
                    <!-- <div class="break-all">
                    1. 日期查询：选择日期并点击"查询"按钮，获取该日期的黄历信息
                </div> -->
                    <div class="break-all">
                        1. 自由对话：在下方输入框直接提问任何问题，系统会根据您的提问和玄学因素给出回答
                    </div>
                    <div class="break-all">
                        2. 持续对话：系统会记住我们的对话历史，可以进行连续咨询
                    </div>
                    <div class="h-4"></div>
                    <div class="break-all">
                        您可以询问诸如："我的八字如何？"、"今天适合做什么？"或"某日期适合做某事吗？"等问题。
                    </div>
                    <div class="break-all">
                        准备好了吗？请开始您的提问吧！
                    </div>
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
                            :message-id="`bazi-${index}`"
                            :rendered-content="message.renderedContent"
                            :references="message.ragReferences"
                        />
                    </template>
                </div>
                <template v-if="loading">
                    <div ref="loadingDiv" class="w-full h-[180px] content-center justify-start">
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
