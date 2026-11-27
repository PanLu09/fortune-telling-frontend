<script setup>
import { throttle } from 'lodash-es'
import { cleanChatHistory, streamAssistantMessage } from '~/utils/fortuneApi'
const chatHistoryDiv = ref(null)
const loading = ref(false)
const chatHistory = ref([])
const loadingDiv = ref(null)
const userMessage = ref('')
const tarotResult = ref('')
const startShuffle = ref(false)
const isFirstTimeShuffle = ref(true)

onMounted(() => {
  const savedHistory = localStorage.getItem('chatHistoryTarot')
  if (savedHistory) {
    chatHistory.value = JSON.parse(savedHistory)
    isFirstTimeShuffle.value = false
  }
  const savedTarotResult = localStorage.getItem('tarotResult')
  if (savedTarotResult) {
    tarotResult.value = JSON.parse(savedTarotResult)
  }
})

const saveChatHistory = throttle((history) => {
  localStorage.setItem('chatHistoryTarot', JSON.stringify(history))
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

const waitForShuffle = () => {
  return new Promise((resolve) => {
    const stop = watch(isFirstTimeShuffle, (val) => {
      if (val === false) {
        stop() // 取消 watcher，避免资源浪费
        resolve()
      }
    })
  })
}

const formatPms = (cards) => {
  return JSON.stringify(cards || [])
}

const handleChatHistory = async (input) => {
  try {
    if (isFirstTimeShuffle.value) {
      startShuffle.value = true
      await waitForShuffle()
    }
    // Wait for shuffle to finish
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
  try {
    await streamAssistantMessage({
      endpoint: '/tarot/query',
      conversationKey: 'tarot',
      payload: {
        text: userMessage.value,
        pms: formatPms(tarotResult.value),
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

const onUpdateTarotResult = async (result) => {
  tarotResult.value = result.finalCards
  localStorage.setItem('tarotResult', JSON.stringify(result.finalCards))
  isFirstTimeShuffle.value = false
}
</script>

<template>
  <div class="fixed flex justify-center w-screen h-screen left-0">
    <div class="flex flex-col w-[904px] h-screen pt-[72px]">
      <div class="w-full h-[calc(100%_-_104px)] overflow-x-hidden overflow-y-auto"
        style="scrollbar-gutter: stable both-edges; scrollbar-width: thin;">
        <div class="w-[90%] h-auto mb-[24px]">
          <ol
            class="list-none font-pingfang font-bold text-[#000000] text-left text-[32px] leading-[1.5] space-y-1 break-all">
            <li>🔮 嗨~准备好来一场和宇宙的小型对话了吗？</li>
            <li>现在请输入你的问题，我们马上抽牌，看命运怎么说——Let’s Tarot！</li>
          </ol>
        </div>
        <div class="w-[854px] h-auto text-[#000000] text-[20px] leading-[1.5] font-pingfang">
          <div class="break-all font-bold">
            使用方法：
          </div>
          <div class="break-all mt-[12px]">
            <ul class="list-decimal list-inside">
              <li>请在输入框中清晰描述您目前的状况或问题；</li>
              <li>系统将为您抽取一张或多张塔罗牌；</li>
              <li>根据抽中的牌面与您提问的主题，给予详尽解读与建议；</li>
              <li>您可以持续提问，进行更深入的咨询。</li>
            </ul>
          </div>
          <div class="break-all mt-[24px]">
            请输入您想了解的问题，例如：「我最近的感情运如何？」或「我是否该接受这份新机会？」 让我为您抽一张塔罗牌，揭示命运的启示
          </div>
        </div>
        <div class="w-[846px] h-[455px] ml-[10px] mb-[10px]">
          <TarotWindow @update-tarot-result="onUpdateTarotResult" :start-shuffle="startShuffle" />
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
              :message-id="`tarot-${index}`"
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
      <TarotChatBox @updateChatHistory="handleChatHistory" :loading="loading" />
    </div>
  </div>
</template>

<style scoped></style>
