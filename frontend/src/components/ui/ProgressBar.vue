<template>
  <div class="w-full">
    <div v-if="label" class="flex items-center justify-between mb-2">
      <span class="text-sm text-gray-400">{{ label }}</span>
      <span class="text-sm text-gray-500">{{ value }}%</span>
    </div>
    <div class="h-2 bg-white/[0.04] rounded-full overflow-hidden">
      <div
        class="h-full rounded-full transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
        :class="variantClasses[variant]"
        :style="{ width: `${value}%` }"
      />
    </div>
  </div>
</template>

<script setup>
defineProps({
  value: { type: Number, required: true },
  label: { type: String, default: '' },
  variant: { type: String, default: 'primary' }
})

const variantClasses = {
  primary: 'bg-gradient-to-r from-emerald-500 to-cyan-500',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-red-500'
}
</script>
