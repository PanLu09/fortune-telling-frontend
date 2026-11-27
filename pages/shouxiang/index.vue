<script setup>
import { throttle } from 'lodash-es'
import { cleanChatHistory, streamAssistantMessage } from '~/utils/fortuneApi'
const chatHistoryDiv = ref(null)
const loading = ref(false)
const chatHistory = ref([])
const loadingDiv = ref(null)
const analysisStarted = ref(false)

onMounted(() => {
    const savedHistory = localStorage.getItem('chatHistoryShouXiang')
    if (savedHistory) {
        chatHistory.value = JSON.parse(savedHistory)
    }
})

const saveChatHistory = throttle((history) => {
    localStorage.setItem('chatHistoryShouXiang', JSON.stringify(history))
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
            endpoint: '/palm-line/query',
            conversationKey: 'palm_line',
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

const createAssistantMsg = async () => {
    loading.value = true
    analysisStarted.value = true
    await nextTick()
    const loadingComponent = loadingDiv.value
    if (loadingComponent) {
        loadingComponent.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    const assistantMsg = {
        role: 'assistant',
        content: '',
        renderedContent: '',
    }

    chatHistory.value.push(assistantMsg)
}

const stopStreamFunc = () => {
    loading.value = false
}

const handleStreamResponse = async (response) => {
    let fullResponse = response.content
    let renderedOutput = response.renderedContent
    if (response.renderedContent) {
        analysisStarted.value = false
    }
    let assistantMsg = {
        role: 'assistant',
        content: fullResponse,
        renderedContent: renderedOutput,
    }
    chatHistory.value.splice(chatHistory.value.length - 1, 1, { ...assistantMsg })
    chatHistory.value = [...chatHistory.value]
    await nextTick()
    loading.value = false
    scrollToBottom()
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
                        <li>掌中乾坤，纹里玄机🖐️</li>
                        <li>手相知命助手，为您指点命途玄机、掌中天机</li>
                    </ol>
                </div>
                <div class="w-[854px] h-[210px] text-[#000000] text-[20px] leading-[1.5] font-pingfang">
                    <div class="font-[1000] break-all">
                        使用方法:
                    </div>
                    <div class="break-all">
                        上传您的手掌照片或使用摄像头拍照，AI 将为您分析手相...
                    </div>
                    <div class="break-all">
                        您可以询问诸如："我的感情线代表什么？"、"事业线怎么看？"或"从手相看我未来的运势如何？"等问题。
                    </div>
                    <div class="h-4"></div>
                    <div class="break-all">
                        准备好了吗？请开始您的提问吧！
                    </div>
                </div>
                <div class="w-[716px] h-[455px] ml-[80px] mb-[24px]">
                    <ShouxiangUploader @streamResponse="handleStreamResponse" @stop-steam="stopStreamFunc"
                        @create-assistant-msg="createAssistantMsg" />
                </div>
                <div ref="chatHistoryDiv" v-for="(message, index) in chatHistory" :key="index"
                    class="flex-col h-auto w-[calc(100%_-_24px)] ml-[12px]" :class="{
                        'hidden': analysisStarted
                    }">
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
                            :message-id="`palm-${index}`"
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
