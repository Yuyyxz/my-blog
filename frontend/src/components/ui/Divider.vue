<template>
  <div class="flex items-center gap-4 my-6">
    <div class="flex-1 h-px bg-white/[0.05]" />
    <span v-if="label" class="text-xs text-gray-500 font-medium uppercase tracking-wider">{{ label }}</span>
    <div class="flex-1 h-px bg-white/[0.05]" />
  </div>
</template>

<script setup>
defineProps({
  label: { type: String, default: '' }
})
</script>
