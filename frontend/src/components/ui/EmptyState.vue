<template>
  <div class="flex flex-col items-center justify-center py-16 px-6">
    <div class="text-6xl mb-6 opacity-20">{{ icon }}</div>
    <h3 class="text-lg font-semibold text-gray-100 mb-2">{{ title }}</h3>
    <p class="text-sm text-gray-500 text-center max-w-sm mb-6">{{ description }}</p>
    <slot name="action" />
  </div>
</template>

<script setup>
defineProps({
  icon: { type: String, default: '📭' },
  title: { type: String, default: '暂无数据' },
  description: { type: String, default: '这里空空如也' }
})
</script>
