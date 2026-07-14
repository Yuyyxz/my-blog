<template>
  <div>
    <div class="flex items-center justify-between mb-8">
      <div>
        <h1 class="text-xl font-medium text-white" style="letter-spacing: -0.02em">文章管理</h1>
        <p class="text-sm text-gray-500 mt-1">管理所有文章</p>
      </div>
      <router-link to="/admin/posts/create" class="btn-primary text-sm">写文章</router-link>
    </div>

    <!-- Filters -->
    <div class="glass-card p-4 mb-6">
      <div class="flex flex-col sm:flex-row gap-3">
        <input v-model="searchQuery" type="text" placeholder="搜索文章..." class="input-glass text-sm flex-1">
        <select v-model="statusFilter" class="select-glass text-sm w-full sm:w-32">
          <option value="">全部状态</option>
          <option value="published">已发布</option>
          <option value="draft">草稿</option>
        </select>
      </div>
    </div>

    <!-- Posts table -->
    <div class="glass-card overflow-hidden">
      <div v-if="loading" class="p-8 text-center">
        <p class="text-gray-500">加载中...</p>
      </div>

      <table v-else class="w-full">
        <thead>
          <tr class="border-b border-white/[0.05]">
            <th class="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">文章</th>
            <th class="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">分类</th>
            <th class="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">状态</th>
            <th class="px-5 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">阅读</th>
            <th class="px-5 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-white/[0.03]">
          <tr v-for="post in filteredPosts" :key="post.id" class="hover:bg-white/[0.02] transition-colors">
            <td class="px-5 py-4">
              <p class="text-sm text-gray-200 font-medium truncate max-w-xs">{{ post.title }}</p>
              <p class="text-xs text-gray-600 mt-0.5">{{ formatDate(post.created_at) }}</p>
            </td>
            <td class="px-5 py-4 hidden sm:table-cell">
              <span v-if="post.category" class="text-xs text-gray-400">{{ post.category.name }}</span>
              <span v-else class="text-xs text-gray-700">—</span>
            </td>
            <td class="px-5 py-4">
              <span :class="[
                'text-xs px-2 py-0.5 rounded-full',
                post.is_published ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
              ]">
                {{ post.is_published ? '已发布' : '草稿' }}
              </span>
            </td>
            <td class="px-5 py-4 text-sm text-gray-500 hidden md:table-cell">
              {{ post.view_count || 0 }}
            </td>
            <td class="px-5 py-4 text-right">
              <div class="flex items-center justify-end gap-2">
                <router-link :to="`/admin/posts/${post.id}/edit`" class="p-1.5 text-gray-500 hover:text-gray-300 transition-colors" title="编辑">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </router-link>
                <button @click="handleDelete(post)" class="p-1.5 text-gray-500 hover:text-red-400 transition-colors" title="删除">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Empty -->
      <div v-if="!loading && filteredPosts.length === 0" class="text-center py-12">
        <p class="text-gray-600 text-sm">暂无文章</p>
        <router-link to="/admin/posts/create" class="btn-primary text-sm mt-4 inline-block">写第一篇</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useBlogStore } from '../../stores/blog'

const blogStore = useBlogStore()
const loading = ref(true)
const searchQuery = ref('')
const statusFilter = ref('')

const filteredPosts = computed(() => {
  let posts = [...blogStore.posts]
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    posts = posts.filter(p => p.title.toLowerCase().includes(q))
  }
  if (statusFilter.value === 'published') posts = posts.filter(p => p.is_published)
  else if (statusFilter.value === 'draft') posts = posts.filter(p => !p.is_published)
  return posts
})

function formatDate(dateString) {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })
}

async function handleDelete(post) {
  if (!confirm(`确定删除"${post.title}"？`)) return
  const result = await blogStore.deletePost(post.id)
  if (!result.success) alert(result.message || '删除失败')
}

onMounted(async () => {
  await blogStore.fetchPosts()
  loading.value = false
})
</script>
