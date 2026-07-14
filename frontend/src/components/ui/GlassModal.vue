<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="modelValue" class="fixed inset-0 z-[90] flex items-center justify-center p-6">
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm" @click="close" />
        
        <!-- Modal -->
        <div class="relative w-full bg-gray-900/90 backdrop-blur-2xl border border-white/[0.08] rounded-2xl shadow-2xl overflow-hidden"
          :class="sizeClasses[size]">
          
          <!-- Header -->
          <div v-if="title" class="flex items-center justify-between px-6 py-4 border-b border-white/[0.05]">
            <h3 class="text-lg font-semibold text-gray-100">{{ title }}</h3>
            <button @click="close" class="p-2 text-gray-400 hover:text-gray-200 hover:bg-white/[0.06] rounded-lg transition-all">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <!-- Body -->
          <div class="px-6 py-5">
            <slot />
          </div>
          
          <!-- Footer -->
          <div v-if="$slots.footer" class="px-6 py-4 border-t border-white/[0.05] flex items-center justify-end gap-3">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: '' },
  size: { type: String, default: 'md' }
})

const emit = defineEmits(['update:modelValue'])

const sizeClasses = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
  xl: 'max-w-4xl'
}

function close() {
  emit('update:modelValue', false)
}
</script>

<style scoped>
.modal-enter-active { transition: all 0.4s ease-[cubic-bezier(0.16,1,0.3,1)]; }
.modal-leave-active { transition: all 0.3s ease-[cubic-bezier(0.16,1,0.3,1)]; }
.modal-enter-from { opacity: 0; }
.modal-enter-from > div:last-child { transform: scale(0.95) translateY(1rem); }
.modal-leave-to { opacity: 0; }
.modal-leave-to > div:last-child { transform: scale(0.95) translateY(1rem); }
</style>
