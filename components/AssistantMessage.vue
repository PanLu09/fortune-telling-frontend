<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref } from 'vue'

type RagReference = Record<string, unknown>

const props = withDefaults(defineProps<{
  renderedContent?: string
  references?: RagReference[]
  messageId: string | number
}>(), {
  renderedContent: '',
  references: () => [],
})

const activeCitation = ref<number | null>(null)
let highlightTimer: ReturnType<typeof setTimeout> | null = null

const normalizedReferences = computed(() => (
  Array.isArray(props.references)
    ? props.references.filter(reference => reference && typeof reference === 'object')
    : []
))

const safeMessageId = computed(() => String(props.messageId).replace(/[^a-zA-Z0-9_-]/g, '-'))
const referenceId = (citationNumber: number) => `rag-reference-${safeMessageId.value}-${citationNumber}`

const asText = (value: unknown) => typeof value === 'string' ? value.trim() : ''

const sectionLabel = (reference: RagReference) => {
  if (Array.isArray(reference.section_path)) {
    return reference.section_path.map(asText).filter(Boolean).join(' / ')
  }
  return asText(reference.section_path)
}

const referenceTitle = (reference: RagReference, index: number) => (
  asText(reference.title)
  || sectionLabel(reference)
  || asText(reference.source)
  || `参考资料 ${index + 1}`
)

const referenceUrl = (reference: RagReference) => {
  const candidate = asText(reference.source_url) || asText(reference.url)
  if (!candidate) return ''

  try {
    const url = new URL(candidate)
    return ['http:', 'https:'].includes(url.protocol) ? url.toString() : ''
  } catch {
    return ''
  }
}

const linkedContent = computed(() => {
  const html = props.renderedContent || ''
  const referenceCount = normalizedReferences.value.length
  if (!html || !referenceCount || !import.meta.client) return html

  const documentFragment = new DOMParser().parseFromString(html, 'text/html')
  const walker = documentFragment.createTreeWalker(documentFragment.body, NodeFilter.SHOW_TEXT)
  const textNodes: Text[] = []

  while (walker.nextNode()) {
    const textNode = walker.currentNode as Text
    const parent = textNode.parentElement
    if (!parent?.closest('a, code, pre, script, style') && /\[\d+\]/.test(textNode.data)) {
      textNodes.push(textNode)
    }
  }

  textNodes.forEach((textNode) => {
    const replacement = documentFragment.createDocumentFragment()
    const citationPattern = /\[(\d+)\]/g
    let cursor = 0
    let match: RegExpExecArray | null

    while ((match = citationPattern.exec(textNode.data)) !== null) {
      const citationNumber = Number(match[1])
      if (citationNumber < 1 || citationNumber > referenceCount) continue

      replacement.append(textNode.data.slice(cursor, match.index))
      const anchor = documentFragment.createElement('a')
      const targetId = referenceId(citationNumber)
      anchor.href = `#${targetId}`
      anchor.className = 'citation-inline'
      anchor.dataset.citationNumber = String(citationNumber)
      anchor.dataset.citationTarget = targetId
      anchor.setAttribute('aria-label', `查看参考资料 ${citationNumber}`)
      anchor.textContent = match[0]
      replacement.append(anchor)
      cursor = match.index + match[0].length
    }

    if (cursor === 0) return
    replacement.append(textNode.data.slice(cursor))
    textNode.replaceWith(replacement)
  })

  return documentFragment.body.innerHTML
})

const handleCitationClick = async (event: MouseEvent) => {
  const clickedElement = event.target instanceof Element ? event.target : null
  const citation = clickedElement?.closest<HTMLAnchorElement>('a[data-citation-number]')
  if (!citation) return

  const citationNumber = Number(citation.dataset.citationNumber)
  const targetId = citation.dataset.citationTarget
  if (!targetId || !Number.isInteger(citationNumber)) return

  event.preventDefault()
  activeCitation.value = citationNumber
  await nextTick()
  document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'center' })

  if (highlightTimer) clearTimeout(highlightTimer)
  highlightTimer = setTimeout(() => {
    activeCitation.value = null
    highlightTimer = null
  }, 1800)
}

onBeforeUnmount(() => {
  if (highlightTimer) clearTimeout(highlightTimer)
})
</script>

<template>
  <div class="assistant-message">
    <div
      class="markdown-content"
      @click="handleCitationClick"
      v-html="linkedContent"
    />

    <section v-if="normalizedReferences.length" class="reference-list" aria-label="参考资料">
      <h3 class="reference-heading">参考资料</h3>
      <article
        v-for="(reference, index) in normalizedReferences"
        :id="referenceId(index + 1)"
        :key="`${String(reference.parent_id || reference.chunk_id || 'reference')}-${index}`"
        class="reference-card"
        :class="{ 'reference-card--active': activeCitation === index + 1 }"
      >
        <div class="reference-card__header">
          <span class="reference-card__number">[{{ index + 1 }}]</span>
          <strong>{{ referenceTitle(reference, index) }}</strong>
        </div>
        <p v-if="sectionLabel(reference)" class="reference-card__meta">
          章节：{{ sectionLabel(reference) }}
        </p>
        <p v-if="asText(reference.source)" class="reference-card__meta">
          来源：{{ asText(reference.source) }}
        </p>
        <p v-if="asText(reference.license)" class="reference-card__meta">
          许可：{{ asText(reference.license) }}
        </p>
        <a
          v-if="referenceUrl(reference)"
          class="reference-card__link"
          :href="referenceUrl(reference)"
          target="_blank"
          rel="noopener noreferrer"
        >
          查看原文
        </a>
      </article>
    </section>
  </div>
</template>

<style scoped>
.assistant-message {
  width: 100%;
  height: auto;
  margin-bottom: 24px;
  font-family: 'PingFang SC', sans-serif;
  font-size: 20px;
  line-height: 1.5;
  text-align: left;
}

.assistant-message .markdown-content {
  margin-bottom: 0;
}

.assistant-message :deep(.citation-inline) {
  display: inline-flex;
  align-items: center;
  margin: 0 2px;
  border-radius: 5px;
  color: #e6500d;
  font-size: 0.82em;
  font-weight: 700;
  line-height: 1;
  text-decoration: none;
  vertical-align: super;
  cursor: pointer;
}

.assistant-message :deep(.citation-inline:hover),
.assistant-message :deep(.citation-inline:focus-visible) {
  color: #b83d05;
  text-decoration: underline;
  outline: none;
}

.reference-list {
  margin-top: 14px;
  padding: 16px;
  border: 1px solid #f0d4c7;
  border-radius: 12px;
  background: #fffaf7;
}

.reference-heading {
  margin: 0 0 12px;
  color: #222;
  font-size: 18px;
  font-weight: 700;
}

.reference-card {
  scroll-margin-top: 96px;
  padding: 12px 14px;
  border: 1px solid #eaded8;
  border-radius: 10px;
  background: #fff;
  transition: border-color 180ms ease, box-shadow 180ms ease, background-color 180ms ease;
}

.reference-card + .reference-card {
  margin-top: 10px;
}

.reference-card--active {
  border-color: #ff621a;
  background: #fff4ed;
  box-shadow: 0 0 0 3px rgba(255, 98, 26, 0.14);
}

.reference-card__header {
  display: flex;
  gap: 8px;
  align-items: baseline;
  color: #2b2b2b;
  font-size: 16px;
  line-height: 1.45;
}

.reference-card__number {
  flex: 0 0 auto;
  color: #e6500d;
  font-weight: 700;
}

.reference-card__meta {
  margin: 6px 0 0;
  color: #666;
  font-size: 14px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.reference-card__link {
  display: inline-block;
  margin-top: 8px;
  color: #d94d0b;
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
}

.reference-card__link:hover,
.reference-card__link:focus-visible {
  text-decoration: underline;
}
</style>
