<template>
  <div class="glass-card p-6">
    <div class="flex items-center justify-between mb-4">
      <span class="text-sm text-gray-500 font-medium">{{ label }}</span>
      <span v-if="icon" class="text-lg opacity-40">{{ icon }}</span>
    </div>
    <div class="flex items-end gap-2">
      <span class="text-3xl font-bold text-gray-100 tracking-tight">{{ value }}</span>
      <span v-if="suffix" class="text-sm text-gray-500 mb-1">{{ suffix }}</span>
    </div>
    <div v-if="change !== undefined" class="flex items-center gap-1 mt-3">
      <span :class="['text-xs font-medium', change >= 0 ? 'text-emerald-400' : 'text-red-400']">
        {{ change >= 0 ? '↑' : '↓' }} {{ Math.abs(change) }}%
      </span>
      <span class="text-xs text-gray-600">较上周</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], required: true },
  suffix: { type: String, default: '' },
  icon: { type: String, default: '' },
  change: { type: Number, default: undefined }
})
</script>
