<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

// Shown under blog articles only (not the blog list). Links carry UTM parameters so
// sign-ups from the docs site can be told apart in the main site's analytics.
const { page } = useData()

const match = computed(() => /^(zh|en)\/blog\/([^/]+)\.md$/.exec(page.value.relativePath))
const show = computed(() => !!match.value && match.value[2] !== 'index')
const locale = computed(() => match.value?.[1] ?? 'zh')
const slug = computed(() => match.value?.[2] ?? '')

const utm = computed(() => `utm_source=docs&utm_medium=blog&utm_campaign=${slug.value}`)
const signUp = computed(() => `https://cdkapi.com/sign-up?${utm.value}`)
const docsHref = computed(() => `/${locale.value}/start/quick-start`)

const text = computed(() =>
  locale.value === 'en'
    ? { title: 'Try CDKAPI', body: 'One API key for Claude, GPT and Gemini, with pay-as-you-go billing and a per-request usage log.', primary: 'Create an account', secondary: 'Read the quick start' }
    : { title: '试试 CDKAPI', body: '一个 API Key 调用 Claude、GPT、Gemini 等模型，按量计费，每次调用都能在用量日志中查到。', primary: '注册账号', secondary: '查看快速开始' },
)
</script>

<template>
  <aside v-if="show" class="cdk-blog-cta">
    <p class="cdk-blog-cta-title">{{ text.title }}</p>
    <p class="cdk-blog-cta-body">{{ text.body }}</p>
    <p class="cdk-blog-cta-actions">
      <a class="cdk-blog-cta-primary" :href="signUp">{{ text.primary }}</a>
      <a class="cdk-blog-cta-secondary" :href="docsHref">{{ text.secondary }}</a>
    </p>
  </aside>
</template>
