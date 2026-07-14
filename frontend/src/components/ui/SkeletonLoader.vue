<template>
  <div class="space-y-4">
    <div v-for="i in lines" :key="i" class="flex items-center gap-4">
      <div v-if="avatar" class="w-10 h-10 bg-white/[0.04] rounded-full animate-pulse" />
      <div class="flex-1 space-y-2">
        <div
          class="h-4 bg-white/[0.04] rounded-lg animate-pulse"
          :style="{ width: `${Math.random() * 40 + 60}%` }"
        />
        <div
          v-if="i === 1"
          class="h-3 bg-white/[0.03] rounded-lg animate-pulse w-2/3"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  lines: { type: Number, default: 3 },
  avatar: { type: Boolean, default: false }
})
</script>
