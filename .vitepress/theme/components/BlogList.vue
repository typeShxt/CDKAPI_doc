<script setup lang="ts">
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

// Card list for the blog index. Posts come from the index page's frontmatter (written by scripts/generate.mjs).
const { page, frontmatter, lang } = useData()

const isIndex = computed(() => /^(zh|en)\/blog\/index\.md$/.test(page.value.relativePath))
const locale = computed(() => (lang.value.startsWith('en') ? 'en' : 'zh'))
const posts = computed<{ title: string; slug: string; date: string; summary: string }[]>(() => frontmatter.value.posts ?? [])
const readText = computed(() => (locale.value === 'en' ? 'Read article' : '阅读全文'))
</script>

<template>
  <ul v-if="isIndex" class="cdk-blog-list">
    <li v-for="p in posts" :key="p.slug">
      <a class="cdk-blog-card" :href="withBase(`/${locale}/blog/${p.slug}`)">
        <time class="cdk-blog-card-date" :datetime="p.date">{{ p.date }}</time>
        <span class="cdk-blog-card-title">{{ p.title }}</span>
        <span class="cdk-blog-card-summary">{{ p.summary }}</span>
        <span class="cdk-blog-card-more">{{ readText }} →</span>
      </a>
    </li>
  </ul>
</template>
