<template>
  <nav 
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300" 
    :class="scrolled ? 'navbar-glass' : 'bg-transparent'"
    role="navigation"
    aria-label="主导航"
  >
    <div class="max-w-5xl mx-auto px-6">
      <div class="flex items-center justify-between h-14">
        <!-- Logo -->
        <router-link to="/" class="flex items-center gap-2.5 group" aria-label="首页">
          <span class="text-base font-medium text-white tracking-tight">yukkxi.me</span>
        </router-link>

        <!-- Desktop nav -->
        <div class="hidden md:flex items-center gap-1" role="menubar">
          <router-link
            v-for="link in navLinks"
            :key="link.path"
            :to="link.path"
            class="px-3 py-1.5 text-[13px] font-medium text-gray-400 hover:text-white rounded-md transition-colors duration-200"
            active-class="!text-white bg-white/[0.06]"
            role="menuitem"
            :aria-current="$route.path === link.path ? 'page' : undefined"
          >
            {{ link.name }}
          </router-link>
        </div>

        <!-- Mobile hamburger -->
        <button
          class="md:hidden p-2 text-gray-400 hover:text-white transition-colors rounded-md"
          @click="toggleMenu"
          :aria-expanded="isMenuOpen"
          aria-label="切换菜单"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path v-if="!isMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6h16M4 12h16M4 18h16" />
            <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    <Transition
      enter-active-class="transition-all duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div v-if="isMenuOpen" class="md:hidden navbar-glass border-t border-white/[0.05]" role="menu">
        <div class="px-6 py-4 space-y-1">
          <router-link
            v-for="link in navLinks"
            :key="link.path"
            :to="link.path"
            class="block px-3 py-2.5 text-sm font-medium text-gray-400 hover:text-white rounded-md transition-colors"
            role="menuitem"
            :aria-current="$route.path === link.path ? 'page' : undefined"
            @click="isMenuOpen = false"
          >
            {{ link.name }}
          </router-link>
        </div>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '../../stores/auth'

const authStore = useAuthStore()
const route = useRoute()
const isMenuOpen = ref(false)
const scrolled = ref(false)

const navLinks = computed(() => {
  const links = [
    { path: '/', name: '首页' },
    { path: '/archives', name: '归档' },
    { path: '/about', name: '关于' },
  ]
  if (authStore.isAdmin) links.push({ path: '/admin', name: '管理' })
  return links
})

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
  document.body.style.overflow = isMenuOpen.value ? 'hidden' : ''
}

function handleScroll() {
  scrolled.value = window.scrollY > 20
}

watch(() => route.path, () => {
  isMenuOpen.value = false
  document.body.style.overflow = ''
})

onMounted(() => window.addEventListener('scroll', handleScroll, { passive: true }))
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.body.style.overflow = ''
})
</script>
