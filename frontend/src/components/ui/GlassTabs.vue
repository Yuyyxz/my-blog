<template>
  <div class="glass-tabs">
    <div class="flex items-center gap-1 p-1 bg-white/[0.03] backdrop-blur-xl border border-white/[0.06] rounded-xl">
      <button
        v-for="tab in tabs"
        :key="tab.value"
        @click="$emit('update:modelValue', tab.value)"
        :class="[
          'relative px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]',
          modelValue === tab.value
            ? 'text-gray-100'
            : 'text-gray-500 hover:text-gray-300 hover:bg-white/[0.04]'
        ]"
      >
        <!-- Active indicator -->
        <div
          v-if="modelValue === tab.value"
          class="absolute inset-0 bg-white/[0.08] backdrop-blur-sm rounded-lg border border-white/[0.08]"
        />
        <span class="relative z-10">{{ tab.label }}</span>
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  tabs: { type: Array, required: true },
  modelValue: { type: String, required: true }
})
defineEmits(['update:modelValue'])
</script>
