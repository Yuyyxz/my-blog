<template>
  <div :class="['relative inline-flex items-center justify-center rounded-full', sizeClasses[size]]">
    <img v-if="src" :src="src" :alt="alt" class="w-full h-full object-cover rounded-full" />
    <div v-else class="w-full h-full flex items-center justify-center bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-full">
      <span class="text-white font-bold" :class="textSizeClasses[size]">{{ initials }}</span>
    </div>
    <div v-if="status" :class="['absolute bottom-0 right-0 rounded-full border-2 border-gray-950', statusSizeClasses[size], statusColors[status]]" />
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  src: { type: String, default: '' },
  alt: { type: String, default: '' },
  name: { type: String, default: '' },
  size: { type: String, default: 'md' },
  status: { type: String, default: '' }
})

const initials = computed(() => {
  if (!props.name) return '?'
  return props.name.charAt(0).toUpperCase()
})

const sizeClasses = {
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-12 h-12',
  xl: 'w-16 h-16'
}

const textSizeClasses = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
  xl: 'text-xl'
}

const statusSizeClasses = {
  sm: 'w-2.5 h-2.5',
  md: 'w-3 h-3',
  lg: 'w-3.5 h-3.5',
  xl: 'w-4 h-4'
}

const statusColors = {
  online: 'bg-emerald-500',
  offline: 'bg-gray-500',
  busy: 'bg-red-500',
  away: 'bg-amber-500'
}
</script>
