<template>
  <div class="min-h-[100dvh] flex items-center justify-center py-12 px-6">
    <div class="w-full max-w-sm">
      <div class="glass-card p-8">
        <!-- Logo -->
        <div class="text-center mb-8">
          <h1 class="text-xl font-medium text-white mb-1.5" style="letter-spacing: -0.02em">登录后台</h1>
          <p class="text-sm text-gray-500">管理你的博客内容</p>
        </div>

        <!-- Form -->
        <form class="space-y-4" @submit.prevent="handleLogin">
          <div>
            <label class="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wider">用户名</label>
            <input v-model="form.username" type="text" required class="input-glass" placeholder="admin" :disabled="authStore.loading">
          </div>
          <div>
            <label class="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wider">密码</label>
            <input v-model="form.password" type="password" required class="input-glass" placeholder="••••••••" :disabled="authStore.loading">
          </div>
          
          <div v-if="errorMessage" class="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
            {{ errorMessage }}
          </div>

          <button type="submit" class="w-full btn-primary py-3" :disabled="authStore.loading">
            {{ authStore.loading ? '登录中...' : '登录' }}
          </button>

          <div class="text-center pt-2">
            <router-link to="/" class="text-sm text-gray-600 hover:text-gray-400 transition-colors">
              ← 返回首页
            </router-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const form = reactive({ username: '', password: '' })
const errorMessage = ref('')

async function handleLogin() {
  errorMessage.value = ''
  const result = await authStore.login(form.username, form.password)
  if (result.success) {
    router.push(route.query.redirect || '/admin')
  } else {
    errorMessage.value = result.message
  }
}
</script>
