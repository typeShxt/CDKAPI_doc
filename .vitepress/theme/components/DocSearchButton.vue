<script setup lang="ts">
import { onMounted, ref } from 'vue'

const isMac = ref(true)

// VitePress' built-in search listens for Cmd/Ctrl+K on the window.
// Dispatching the same event opens the local search modal.
function openSearch() {
  window.dispatchEvent(
    new KeyboardEvent('keydown', { key: 'k', metaKey: true, bubbles: true })
  )
}

onMounted(() => {
  isMac.value = /mac|iphone|ipad/i.test(
    navigator.platform || navigator.userAgent
  )
})
</script>

<template>
  <button class="cdk-search" type="button" aria-label="搜索文档" @click="openSearch">
    <svg class="cdk-search-icon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.6-3.6" />
    </svg>
    <span class="cdk-search-text">搜索...</span>
    <kbd class="cdk-search-kbd">{{ isMac ? '⌘K' : 'Ctrl K' }}</kbd>
  </button>
</template>

<style scoped>
.cdk-search {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 36px;
  margin: 0 0 18px;
  padding: 0 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
  font-size: 13px;
  cursor: pointer;
  transition: border-color 0.2s, background-color 0.2s;
}

.cdk-search:hover {
  border-color: var(--vp-c-border);
  background: var(--vp-c-bg-elv);
}

.cdk-search-icon {
  width: 15px;
  height: 15px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
}

.cdk-search-text {
  flex: 1;
  text-align: left;
}

.cdk-search-kbd {
  flex: none;
  padding: 1px 6px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 5px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  line-height: 18px;
}
</style>
