<template>
  <div class="flex items-center justify-center gap-2">
    <button
      @click="$emit('update:modelValue', modelValue - 1)"
      :disabled="modelValue <= 1"
      class="w-9 h-9 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-200 hover:bg-white/[0.04] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
    >
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
      </svg>
    </button>

    <button
      v-for="page in visiblePages"
      :key="page"
      @click="$emit('update:modelValue', page)"
      :class="[
        'w-9 h-9 flex items-center justify-center rounded-lg text-sm font-medium transition-all duration-300',
        page === modelValue
          ? 'bg-white/[0.08] text-gray-100 border border-white/[0.08]'
          : 'text-gray-500 hover:text-gray-200 hover:bg-white/[0.04]'
      ]"
    >
      {{ page }}
    </button>

    <button
      @click="$emit('update:modelValue', modelValue + 1)"
      :disabled="modelValue >= total"
      class="w-9 h-9 flex items-center justify-center rounded-lg text-gray-400 hover:text-gray-200 hover:bg-white/[0.04] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
    >
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
      </svg>
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: { type: Number, required: true },
  total: { type: Number, required: true }
})

defineEmits(['update:modelValue'])

const visiblePages = computed(() => {
  const pages = []
  const start = Math.max(1, props.modelValue - 2)
  const end = Math.min(props.total, props.modelValue + 2)
  for (let i = start; i <= end; i++) pages.push(i)
  return pages
})
</script>
