<template>
  <div class="relative inline-block" @mouseenter="show" @mouseleave="hide">
    <slot />
    <Transition name="tooltip">
      <div
        v-if="visible"
        :class="[
          'absolute z-50 px-3 py-2 text-xs font-medium rounded-lg whitespace-nowrap',
          'bg-gray-800/90 backdrop-blur-xl border border-white/[0.08] text-gray-200 shadow-xl',
          positionClasses[position]
        ]"
      >
        {{ text }}
        <div :class="['absolute w-2 h-2 bg-gray-800/90 border border-white/[0.08] rotate-45', arrowClasses[position]]" />
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  text: { type: String, required: true },
  position: { type: String, default: 'top' }
})

const visible = ref(false)

const positionClasses = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left: 'right-full top-1/2 -translate-y-1/2 mr-2',
  right: 'left-full top-1/2 -translate-y-1/2 ml-2'
}

const arrowClasses = {
  top: 'top-full left-1/2 -translate-x-1/2 -mt-1',
  bottom: 'bottom-full left-1/2 -translate-x-1/2 -mb-1',
  left: 'left-full top-1/2 -translate-y-1/2 -ml-1',
  right: 'right-full top-1/2 -translate-y-1/2 -mr-1'
}

function show() { visible.value = true }
function hide() { visible.value = false }
</script>

<style scoped>
.tooltip-enter-active { transition: all 0.2s ease-[cubic-bezier(0.16,1,0.3,1)]; }
.tooltip-leave-active { transition: all 0.15s ease-[cubic-bezier(0.16,1,0.3,1)]; }
.tooltip-enter-from, .tooltip-leave-to { opacity: 0; transform: scale(0.95); }
</style>
