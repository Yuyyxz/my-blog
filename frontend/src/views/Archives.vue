<template>
  <div class="min-h-screen py-24 px-6">
    <div class="max-w-4xl mx-auto">
      <!-- Header -->
      <div class="mb-16">
        <h1 class="text-4xl md:text-5xl font-light text-white mb-4" style="letter-spacing: -0.03em">归档</h1>
        <p class="text-gray-500">共 {{ totalPosts }} 篇文章</p>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="space-y-8">
        <div v-for="i in 3" :key="i" class="animate-pulse">
          <div class="h-6 bg-white/[0.04] rounded w-20 mb-4"></div>
          <div class="space-y-3 pl-8">
            <div v-for="j in 3" :key="j" class="flex items-center gap-4">
              <div class="h-3 bg-white/[0.03] rounded w-12"></div>
              <div class="h-3 bg-white/[0.03] rounded w-2/3"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Archives timeline -->
      <div v-else-if="archives.length > 0" class="space-y-16">
        <div v-for="yearGroup in archives" :key="yearGroup.year">
          <!-- Year -->
          <div class="flex items-center gap-4 mb-6">
            <h2 class="text-2xl font-light text-white" style="letter-spacing: -0.02em">{{ yearGroup.year }}</h2>
            <div class="flex-1 h-px bg-white/[0.05]"></div>
            <span class="text-xs text-gray-600">{{ yearGroup.posts.length }} 篇</span>
          </div>

          <!-- Posts -->
          <div class="space-y-1 pl-4 border-l border-white/[0.05]">
            <router-link
              v-for="post in yearGroup.posts"
              :key="post.id"
              :to="`/post/${post.slug}`"
              class="group flex items-baseline gap-4 py-2.5 pl-4 -ml-px border-l border-transparent hover:border-accent transition-colors duration-200"
            >
              <span class="text-xs text-gray-600 font-mono flex-shrink-0 w-12">{{ formatMonthDay(post.created_at) }}</span>
              <span class="text-sm text-gray-400 group-hover:text-white transition-colors">{{ post.title }}</span>
              <span v-if="post.category" class="text-xs text-gray-600 hidden sm:inline">{{ post.category.name }}</span>
            </router-link>
          </div>
        </div>
      </div>

      <!-- Empty -->
      <div v-else class="text-center py-24">
        <p class="text-gray-600">还没有文章</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useBlogStore } from '../stores/blog'

const blogStore = useBlogStore()
const loading = ref(true)
const archives = ref([])

const totalPosts = computed(() => archives.value.reduce((sum, g) => sum + g.posts.length, 0))

function formatMonthDay(dateString) {
  if (!dateString) return ''
  const d = new Date(dateString)
  return `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

onMounted(async () => {
  try {
    archives.value = await blogStore.fetchArchives()
  } finally {
    loading.value = false
  }
})
</script>
