<template>
  <div>
    <div class="mb-8">
      <h1 class="text-xl font-medium text-white" style="letter-spacing: -0.02em">仪表盘</h1>
      <p class="text-sm text-gray-500 mt-1">博客数据概览</p>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <div v-for="stat in stats" :key="stat.label" class="glass-card p-5">
        <p class="text-xs text-gray-500 uppercase tracking-wider mb-2">{{ stat.label }}</p>
        <p class="text-2xl font-medium text-white" style="letter-spacing: -0.02em">{{ stat.value }}</p>
      </div>
    </div>

    <!-- Quick actions -->
    <div class="glass-card p-6 mb-8">
      <h3 class="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">快速操作</h3>
      <div class="flex flex-wrap gap-3">
        <router-link to="/admin/posts/create" class="btn-primary text-sm">
          写文章
        </router-link>
        <router-link to="/admin/posts" class="btn-ghost text-sm">
          管理文章
        </router-link>
        <router-link to="/" class="btn-ghost text-sm">
          查看博客
        </router-link>
      </div>
    </div>

    <!-- Recent posts -->
    <div class="glass-card p-6">
      <h3 class="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">最近文章</h3>
      <div class="space-y-3">
        <router-link
          v-for="post in recentPosts"
          :key="post.id"
          :to="`/admin/posts/${post.id}/edit`"
          class="flex items-center justify-between py-2.5 group"
        >
          <div class="flex-1 min-w-0">
            <p class="text-sm text-gray-300 group-hover:text-white transition-colors truncate">{{ post.title }}</p>
            <p class="text-xs text-gray-600 mt-0.5">{{ formatDate(post.created_at) }}</p>
          </div>
          <span :class="[
            'text-xs px-2 py-0.5 rounded-full',
            post.is_published ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
          ]">
            {{ post.is_published ? '已发布' : '草稿' }}
          </span>
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useBlogStore } from '../../stores/blog'

const blogStore = useBlogStore()

const stats = ref([
  { label: '文章', value: 0 },
  { label: '分类', value: 0 },
  { label: '标签', value: 0 },
  { label: '总阅读', value: 0 },
])

const recentPosts = computed(() => blogStore.posts.slice(0, 5))

function formatDate(dateString) {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })
}

onMounted(async () => {
  await Promise.all([
    blogStore.fetchPosts(),
    blogStore.fetchCategories(),
    blogStore.fetchTags(),
  ])
  
  stats.value = [
    { label: '文章', value: blogStore.posts.length },
    { label: '分类', value: blogStore.categories.length },
    { label: '标签', value: blogStore.tags.length },
    { label: '总阅读', value: blogStore.posts.reduce((sum, p) => sum + (p.view_count || 0), 0) },
  ]
})
</script>
