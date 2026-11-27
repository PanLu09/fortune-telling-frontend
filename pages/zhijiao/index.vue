<script setup>
import { throttle } from 'lodash-es'
import { cleanChatHistory, streamAssistantMessage } from '~/utils/fortuneApi'
const chatHistoryDiv = ref(null)
const loading = ref(false)
const chatHistory = ref([])
const loadingDiv = ref(null)
const userMessage = ref('')
const zhijiaoResult = ref('')

onMounted(() => {
  const savedHistory = localStorage.getItem('chatHistoryZhijiao')
  if (savedHistory) {
    chatHistory.value = JSON.parse(savedHistory)
  }
})

const saveChatHistory = throttle((history) => {
  localStorage.setItem('chatHistoryZhijiao', JSON.stringify(history))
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
    userMessage.value = input.content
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
  const query = zhijiaoResult.value
    ? `${userMessage.value}\n\n掷茭结果：${zhijiaoResult.value}`
    : userMessage.value

  try {
    await streamAssistantMessage({
      endpoint: '/almanac/query',
      conversationKey: 'zhijiao',
      payload: {
        user_message: query,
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

const onUpdateZhijiaoResult = async (result) => {
  zhijiaoResult.value = result.zhijiaoResult
  userMessage.value = result.user_message
  chatHistory.value.push({
    role: 'user',
    content: userMessage.value
  })
  await nextTick()
  scrollToBottom()

  loading.value = true
  await nextTick()
  loadingDiv.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  await fetchAlmanac()
}
</script>

<template>
  <div class="fixed flex justify-center w-screen h-screen left-0">
    <div class="flex flex-col w-[904px] h-screen pt-[72px]">
      <div class="w-full h-[calc(100%_-_104px)] overflow-x-hidden overflow-y-auto"
        style="scrollbar-gutter: stable both-edges; scrollbar-width: thin;">
        <div class="w-full h-auto mb-[24px]">
          <ol class="list-none font-pingfang font-bold text-[#000000] text-left text-[32px] leading-[1.5] space-y-1">
            <li>茭落知神意，静掷问苍穹🎴</li>
            <li>掷茭启示助手，为您聆听神明旨意、照见福祸迷津</li>
          </ol>
        </div>
        <div class="w-[854px] h-auto text-[#000000] text-[20px] leading-[1.5] font-pingfang mb-[48px]">
          <div class="break-all">
            掷茭程序简介：
          </div>
          <div class="break-all mt-[24px]">
            <ul class="list-disc list-inside">
              <li>茭杯是一种用来占卜的工具，茭杯的两面分别是阳面和阴面。</li>
              <li>圣筊: 表示神明允许、同意，或行事会顺利。又称允筊。</li>
              <li>笑筊: 表示神明一笑、不解，或者考虑中，行事状况不明，可以重新再掷筊请示神明。</li>
              <li>哭筊: 表示神明否定、愤怒，或者不宜行事，可以重新再掷筊请示。又称哭筊、阴筊、无筊、怒筊。</li>
            </ul>
          </div>
        </div>
        <div class="w-[716px] h-[455px] ml-[80px] mb-[24px]">
          <ZhijiaoWindow @update-zhijiao-result="onUpdateZhijiaoResult" />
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
              :message-id="`zhijiao-${index}`"
              :rendered-content="message.renderedContent"
              :references="message.ragReferences"
            />
          </template>
        </div>
        <template v-if="loading">
          <div ref="loadingDiv" class="w-[90%] h-[180px] content-center ml-[24px] justify-start">
            <div class="w-[36px] h-[36px]">
              <img src="/icons/loading.svg" alt="loading" class="w-full h-full object-contain animate-spin" />
            </div>
          </div>
        </template>
      </div>
      <BaziChatbox @updateChatHistory="handleChatHistory" :loading="loading" />
    </div>
  </div>
</template>

<style scoped></style>
