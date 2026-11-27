import { marked } from 'marked'
import { nextTick, type Ref } from 'vue'

type FortunePayload = Record<string, unknown>

type StreamHandlers = {
  onConversation?: (conversationId: string) => void
  onReferences?: (references: unknown[]) => void
  onRagStatus?: (status: Record<string, unknown>) => void
  onLatency?: (latency: Record<string, unknown>) => void
  onResponse?: (content: string) => void | Promise<void>
  onOutImage?: (imageBase64: string) => void | Promise<void>
}

type StreamAssistantOptions = {
  endpoint: string
  conversationKey: string
  payload: FortunePayload
  chatHistory: Ref<any[]>
  onChunk?: () => void | Promise<void>
  onDone?: () => void | Promise<void>
  onOutImage?: (imageBase64: string) => void | Promise<void>
}

const USER_ID_KEY = 'fortuneUserId'
const CONVERSATION_PREFIX = 'fortuneConversationId'

const storageGet = (key: string) => {
  if (!import.meta.client) return null
  return localStorage.getItem(key)
}

const storageSet = (key: string, value: string) => {
  if (!import.meta.client) return
  localStorage.setItem(key, value)
}

const normalizeApiBase = (base: string) => base.replace(/\/+$/, '')

export const getFortuneApiUrl = (endpoint: string) => {
  const config = useRuntimeConfig()
  const apiBase = normalizeApiBase(String(config.public.fortuneApiBase || 'http://localhost:8000'))
  const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`
  return `${apiBase}${path}`
}

export const getFortuneRagVariant = () => {
  const config = useRuntimeConfig()
  const value = String(config.public.fortuneRagVariant || '').trim()
  return value || 'hybrid'
}

export const getFortuneEnableMemory = () => {
  const config = useRuntimeConfig()
  const value = config.public.fortuneEnableMemory
  return value === false || String(value).toLowerCase() === 'false' ? false : true
}

export const getFortuneUserId = () => {
  const existing = storageGet(USER_ID_KEY)
  if (existing) return existing

  const userId = import.meta.client && crypto?.randomUUID
    ? crypto.randomUUID()
    : `fortune-user-${Date.now()}-${Math.random().toString(36).slice(2)}`
  storageSet(USER_ID_KEY, userId)
  return userId
}

const conversationStorageKey = (conversationKey: string) => `${CONVERSATION_PREFIX}:${conversationKey}`

export const getFortuneConversationId = (conversationKey: string) => {
  return storageGet(conversationStorageKey(conversationKey))
}

export const setFortuneConversationId = (conversationKey: string, conversationId: string) => {
  storageSet(conversationStorageKey(conversationKey), conversationId)
}

export const clearFortuneConversationIds = (conversationKeys = ['bazi', 'zhijiao', 'answer_book', 'tarot', 'palm_line']) => {
  if (!import.meta.client) return
  conversationKeys.forEach(key => localStorage.removeItem(conversationStorageKey(key)))
}

export const cleanChatHistory = (history: any[], maxMessages = 16) => {
  return history
    .filter(item => item?.role && typeof item.content === 'string')
    .map(item => ({
      role: item.role,
      content: item.content,
    }))
    .slice(-maxMessages)
}

export const buildFortunePayload = (payload: FortunePayload, conversationKey?: string) => {
  const conversationId = conversationKey ? getFortuneConversationId(conversationKey) : null

  return {
    ...payload,
    stream: payload.stream ?? true,
    rag_variant: payload.rag_variant ?? getFortuneRagVariant(),
    enable_memory: payload.enable_memory ?? getFortuneEnableMemory(),
    user_id: payload.user_id ?? getFortuneUserId(),
    ...(conversationId && !payload.conversation_id ? { conversation_id: conversationId } : {}),
  }
}

export const readFortuneStream = async (response: Response, handlers: StreamHandlers = {}) => {
  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    throw new Error(detail || `Request failed with ${response.status}`)
  }

  if (!response.body) {
    throw new Error('无流式响应数据')
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder('utf-8')
  let buffer = ''

  const consumeLine = async (line: string) => {
    const trimmed = line.trim()
    if (!trimmed) return

    const json = JSON.parse(trimmed)
    const event = json.event

    if (event === 'conversation' && json.conversation_id) {
      handlers.onConversation?.(json.conversation_id)
      return
    }

    if (event === 'rag_references') {
      handlers.onReferences?.(Array.isArray(json.rag_references) ? json.rag_references : [])
      return
    }

    if (event === 'rag_status') {
      handlers.onRagStatus?.(json.rag_status || {})
      return
    }

    if (event === 'latency') {
      handlers.onLatency?.(json.latency || {})
      return
    }

    if (event === 'out_img' && json.out_img) {
      await handlers.onOutImage?.(json.out_img)
      return
    }

    if ((event === 'response' || !event) && json.response) {
      await handlers.onResponse?.(json.response)
    }
  }

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split(/\r?\n/)
    buffer = lines.pop() || ''

    for (const line of lines) {
      await consumeLine(line)
    }
  }

  buffer += decoder.decode()
  if (buffer.trim()) {
    await consumeLine(buffer)
  }
}

export const postFortuneStream = async (
  endpoint: string,
  payload: FortunePayload,
  handlers: StreamHandlers = {},
  conversationKey?: string,
) => {
  const body = conversationKey ? buildFortunePayload(payload, conversationKey) : payload
  const response = await fetch(getFortuneApiUrl(endpoint), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    redirect: 'follow',
  })

  await readFortuneStream(response, {
    ...handlers,
    onConversation: (conversationId) => {
      if (conversationKey) {
        setFortuneConversationId(conversationKey, conversationId)
      }
      handlers.onConversation?.(conversationId)
    },
  })
}

export const getFortuneJson = async <T = unknown>(endpoint: string): Promise<T> => {
  const response = await fetch(getFortuneApiUrl(endpoint), {
    method: 'GET',
    redirect: 'follow',
  })

  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    throw new Error(detail || `Request failed with ${response.status}`)
  }

  return response.json()
}

export const streamAssistantMessage = async ({
  endpoint,
  conversationKey,
  payload,
  chatHistory,
  onChunk,
  onDone,
  onOutImage,
}: StreamAssistantOptions) => {
  let fullResponse = ''
  let renderedLength = 0
  let renderTimer: ReturnType<typeof setTimeout> | null = null
  let renderInFlight: Promise<void> = Promise.resolve()
  const assistantMsg: any = {
    role: 'assistant',
    content: '',
    renderedContent: '',
    ragReferences: [],
    ragStatus: null,
    latency: null,
  }

  chatHistory.value.push(assistantMsg)

  const refreshAssistant = () => {
    const lastIndex = chatHistory.value.length - 1
    chatHistory.value.splice(lastIndex, 1, { ...assistantMsg })
    chatHistory.value = [...chatHistory.value]
  }

  const renderAssistant = async () => {
    if (renderedLength === fullResponse.length) return
    const responseToRender = fullResponse
    assistantMsg.content = responseToRender
    assistantMsg.renderedContent = await Promise.resolve(marked(responseToRender))
    renderedLength = responseToRender.length
    refreshAssistant()
    await nextTick()
    await onChunk?.()
  }

  const scheduleAssistantRender = () => {
    if (renderTimer !== null) return
    renderTimer = setTimeout(() => {
      renderTimer = null
      renderInFlight = renderInFlight.then(renderAssistant)
    }, 40)
  }

  await postFortuneStream(
    endpoint,
    payload,
    {
      onReferences: (references) => {
        assistantMsg.ragReferences = references
        refreshAssistant()
      },
      onRagStatus: (status) => {
        assistantMsg.ragStatus = status
        refreshAssistant()
      },
      onLatency: (latency) => {
        assistantMsg.latency = latency
        refreshAssistant()
      },
      onOutImage: async (imageBase64) => {
        assistantMsg.outImg = imageBase64
        await onOutImage?.(imageBase64)
        refreshAssistant()
      },
      onResponse: (content) => {
        fullResponse += content
        assistantMsg.content = fullResponse
        scheduleAssistantRender()
      },
    },
    conversationKey,
  )

  if (renderTimer !== null) {
    clearTimeout(renderTimer)
    renderTimer = null
  }
  await renderInFlight
  await renderAssistant()

  await onDone?.()
  return assistantMsg
}
