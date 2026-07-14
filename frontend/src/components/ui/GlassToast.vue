<template>
  <Teleport to="body">
    <Transition name="toast">
      <div v-if="visible" class="fixed top-6 right-6 z-[100] flex flex-col gap-3">
        <div
          v-for="toast in toasts"
          :key="toast.id"
          :class="[
            'flex items-center gap-3 px-5 py-4 rounded-xl backdrop-blur-2xl border shadow-2xl min-w-[320px] max-w-[420px]',
            'transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]',
            typeClasses[toast.type]
          ]"
        >
          <span class="text-lg">{{ icons[toast.type] }}</span>
          <p class="text-sm font-medium text-gray-100 flex-1">{{ toast.message }}</p>
          <button @click="remove(toast.id)" class="text-gray-400 hover:text-gray-200 transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, computed } from 'vue'

const toasts = ref([])
const visible = computed(() => toasts.value.length > 0)

const icons = {
  success: '✓',
  error: '✕',
  warning: '⚠',
  info: 'ℹ'
}

const typeClasses = {
  success: 'bg-emerald-950/80 border-emerald-500/20',
  error: 'bg-red-950/80 border-red-500/20',
  warning: 'bg-amber-950/80 border-amber-500/20',
  info: 'bg-blue-950/80 border-blue-500/20'
}

let id = 0

function add(message, type = 'info', duration = 3000) {
  const toast = { id: ++id, message, type }
  toasts.value.push(toast)
  if (duration > 0) {
    setTimeout(() => remove(toast.id), duration)
  }
}

function remove(toastId) {
  toasts.value = toasts.value.filter(t => t.id !== toastId)
}

defineExpose({ add })
</script>

<style scoped>
.toast-enter-active { transition: all 0.5s ease-[cubic-bezier(0.16,1,0.3,1)]; }
.toast-leave-active { transition: all 0.3s ease-[cubic-bezier(0.16,1,0.3,1)]; }
.toast-enter-from { opacity: 0; transform: translateX(2rem); }
.toast-leave-to { opacity: 0; transform: translateX(2rem); }
</style>
