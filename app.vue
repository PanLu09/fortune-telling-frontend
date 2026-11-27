<template>
  <div>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<style>
.ant-tooltip-inner {
  border-radius: 1rem !important;
  /* 2xl => 1rem => 16px */
}

/* Base container styling */
.markdown-content {
  line-height: 1.6;
  color: #333;
  padding: 12px 16px;
  background-color: #f9f9f9;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  font-family: 'PingFang SC', sans-serif;
}

/* Deep selectors for elements rendered inside v-html */
.markdown-content :deep(p) {
  margin-bottom: 16px;
}

/* Style for headings */
.markdown-content :deep(h1),
.markdown-content :deep(h2),
.markdown-content :deep(h3) {
  margin-top: 24px;
  margin-bottom: 16px;
  font-weight: 600;
}

.markdown-content :deep(h1) {
  font-size: 1.5em;
}

.markdown-content :deep(h2) {
  font-size: 1.3em;
}

.markdown-content :deep(h3) {
  font-size: 1.1em;
}

/* Style for lists */
.markdown-content :deep(ul),
.markdown-content :deep(ol) {
  padding-left: 24px;
  margin-bottom: 16px;
}

.markdown-content :deep(li) {
  margin-bottom: 8px;
}

/* Style for code blocks */
.markdown-content :deep(pre) {
  background-color: #f3f3f3;
  padding: 12px;
  border-radius: 8px;
  overflow-x: auto;
  margin-bottom: 16px;
}

.markdown-content :deep(code) {
  font-family: 'Courier New', monospace;
  font-size: 0.9em;
  background-color: #f3f3f3;
  padding: 2px 4px;
  border-radius: 4px;
}

/* Style for blockquotes */
.markdown-content :deep(blockquote) {
  border-left: 4px solid #ddd;
  padding-left: 16px;
  margin-left: 0;
  margin-bottom: 16px;
  color: #666;
}

/* Style for links */
.markdown-content :deep(a) {
  color: #FF621A;
  text-decoration: none;
}

.markdown-content :deep(a:hover) {
  text-decoration: underline;
}

/* Style for tables */
.markdown-content :deep(table) {
  border-collapse: collapse;
  width: 100%;
  margin-bottom: 16px;
}

.markdown-content :deep(th),
.markdown-content :deep(td) {
  border: 1px solid #ddd;
  padding: 8px 12px;
  text-align: left;
}

.markdown-content :deep(th) {
  background-color: #f2f2f2;
}

/* Style for horizontal rules */
.markdown-content :deep(hr) {
  border: 0;
  height: 1px;
  background-color: #ddd;
  margin: 24px 0;
}

/* Style for strong tags */
.markdown-content :deep(strong) {
  font-weight: bold;
  color: #333;
}

</style>
