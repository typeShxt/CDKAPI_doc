<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

// "Enter console" button at the right end of the top bar.
const { lang } = useData()
const label = computed(() => (lang.value.startsWith('zh') ? '进入控制台' : 'Console'))
</script>

<template>
  <a class="cdk-console-btn" href="https://cdkapi.com/dashboard" target="_blank" rel="noopener noreferrer">{{ label }}</a>
</template>
