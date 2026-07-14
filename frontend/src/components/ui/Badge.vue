<template>
  <span :class="['inline-flex items-center gap-1.5 font-medium', sizeClasses[size], variantClasses[variant]]">
    <span v-if="dot" class="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
    <slot />
  </span>
</template>

<script setup>
defineProps({
  variant: { type: String, default: 'default' },
  size: { type: String, default: 'md' },
  dot: { type: Boolean, default: false }
})

const sizeClasses = {
  sm: 'px-2 py-0.5 text-[10px] rounded-md',
  md: 'px-2.5 py-1 text-xs rounded-lg',
  lg: 'px-3 py-1.5 text-sm rounded-xl'
}

const variantClasses = {
  default: 'bg-white/[0.06] text-gray-400 border border-white/[0.06]',
  primary: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/15',
  success: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/15',
  warning: 'bg-amber-500/10 text-amber-400 border border-amber-500/15',
  danger: 'bg-red-500/10 text-red-400 border border-red-500/15',
  info: 'bg-blue-500/10 text-blue-400 border border-blue-500/15'
}
</script>
