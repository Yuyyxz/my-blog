import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../api'

export const useBlogStore = defineStore('blog', () => {
  // 状态
  const posts = ref([])
  const currentPost = ref(null)
  const categories = ref([])
  const tags = ref([])
  const loading = ref(false)
  const pagination = ref({
    page: 1,
    per_page: 10,
    total: 0,
    pages: 0
  })

  // 计算属性
  const publishedPosts = computed(() => 
    posts.value.filter(post => post.is_published)
  )
  
  const pinnedPosts = computed(() => 
    posts.value.filter(post => post.is_pinned && post.is_published)
  )

  // 获取文章列表
  async function fetchPosts(params = {}) {
    loading.value = true
    try {
      const response = await api.get('/posts', { 
        params: {
          page: pagination.value.page,
          per_page: pagination.value.per_page,
          ...params
        }
      })
      posts.value = response.data.posts
      pagination.value = response.data.pagination
    } catch (error) {
      console.error('获取文章列表失败:', error)
    } finally {
      loading.value = false
    }
  }

  // 获取文章详情
  async function fetchPost(slug) {
    loading.value = true
    try {
      const response = await api.get(`/posts/${slug}`)
      currentPost.value = response.data.post
      return response.data.post
    } catch (error) {
      console.error('获取文章详情失败:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  // 创建文章
  async function createPost(postData) {
    try {
      const response = await api.post('/posts', postData)
      posts.value.unshift(response.data.post)
      return { success: true, post: response.data.post }
    } catch (error) {
      console.error('创建文章失败:', error)
      return { 
        success: false, 
        message: error.response?.data?.message || '创建失败' 
      }
    }
  }

  // 更新文章
  async function updatePost(id, postData) {
    try {
      const response = await api.put(`/posts/${id}`, postData)
      const index = posts.value.findIndex(p => p.id === id)
      if (index !== -1) {
        posts.value[index] = response.data.post
      }
      if (currentPost.value?.id === id) {
        currentPost.value = response.data.post
      }
      return { success: true, post: response.data.post }
    } catch (error) {
      console.error('更新文章失败:', error)
      return { 
        success: false, 
        message: error.response?.data?.message || '更新失败' 
      }
    }
  }

  // 删除文章
  async function deletePost(id) {
    try {
      await api.delete(`/posts/${id}`)
      posts.value = posts.value.filter(p => p.id !== id)
      if (currentPost.value?.id === id) {
        currentPost.value = null
      }
      return { success: true }
    } catch (error) {
      console.error('删除文章失败:', error)
      return { 
        success: false, 
        message: error.response?.data?.message || '删除失败' 
      }
    }
  }

  // 获取分类列表
  async function fetchCategories() {
    try {
      const response = await api.get('/categories')
      categories.value = response.data.categories
    } catch (error) {
      console.error('获取分类列表失败:', error)
    }
  }

  // 获取标签列表
  async function fetchTags() {
    try {
      const response = await api.get('/tags')
      tags.value = response.data.tags
    } catch (error) {
      console.error('获取标签列表失败:', error)
    }
  }

  // 获取归档数据
  async function fetchArchives() {
    try {
      const response = await api.get('/posts/archives')
      return response.data.archives
    } catch (error) {
      console.error('获取归档数据失败:', error)
      return []
    }
  }

  // 设置页码
  function setPage(page) {
    pagination.value.page = page
  }

  // 重置状态
  function reset() {
    posts.value = []
    currentPost.value = null
    pagination.value = {
      page: 1,
      per_page: 10,
      total: 0,
      pages: 0
    }
  }

  return {
    posts,
    currentPost,
    categories,
    tags,
    loading,
    pagination,
    publishedPosts,
    pinnedPosts,
    fetchPosts,
    fetchPost,
    createPost,
    updatePost,
    deletePost,
    fetchCategories,
    fetchTags,
    fetchArchives,
    setPage,
    reset
  }
})
