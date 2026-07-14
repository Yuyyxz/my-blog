<template>
  <div class="min-h-screen">
    <!-- Reading progress bar -->
    <div class="fixed top-0 left-0 right-0 z-[60] h-0.5 bg-white/[0.05]">
      <div class="h-full bg-accent transition-all duration-100" :style="{ width: readProgress + '%' }"></div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="pt-24 px-6">
      <div class="max-w-3xl mx-auto">
        <div class="space-y-4 animate-pulse">
          <div class="h-8 bg-white/[0.04] rounded w-3/4"></div>
          <div class="h-4 bg-white/[0.03] rounded w-1/3"></div>
          <div class="h-64 bg-white/[0.03] rounded-xl mt-8"></div>
        </div>
      </div>
    </div>

    <!-- Article -->
    <article v-else-if="post" class="pt-24 pb-20 px-6">
      <div class="max-w-3xl mx-auto">
        <!-- Back -->
        <router-link to="/" class="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-300 transition-colors mb-8">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M15 19l-7-7 7-7" />
          </svg>
          返回
        </router-link>

        <!-- Header -->
        <header class="mb-10">
          <div class="flex items-center gap-3 mb-4">
            <span v-if="post.category" class="text-xs text-accent-bright font-medium">{{ post.category.name }}</span>
            <span class="text-xs text-gray-600">·</span>
            <span class="text-xs text-gray-600">{{ formatDate(post.created_at) }}</span>
            <span class="text-xs text-gray-600">·</span>
            <span class="text-xs text-gray-600">{{ estimateReadTime(post.content) }} 分钟阅读</span>
          </div>
          
          <h1 class="text-3xl sm:text-4xl md:text-5xl font-medium text-white leading-tight mb-6" style="letter-spacing: -0.03em">
            {{ post.title }}
          </h1>
          
          <p v-if="post.summary" class="text-lg text-gray-400 leading-relaxed">
            {{ post.summary }}
          </p>
          
          <!-- Tags -->
          <div v-if="post.tags?.length" class="flex flex-wrap gap-2 mt-6">
            <span v-for="tag in post.tags" :key="tag.id" class="tag text-xs">
              #{{ tag.name }}
            </span>
          </div>
        </header>

        <!-- Content with TOC -->
        <div class="flex gap-10">
          <!-- Main content -->
          <div class="flex-1 min-w-0">
            <div class="markdown-body" v-html="renderedContent"></div>
          </div>

          <!-- TOC sidebar (desktop only) -->
          <aside v-if="toc.length > 0" class="hidden xl:block w-56 flex-shrink-0">
            <div class="sticky top-24">
              <h4 class="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">目录</h4>
              <nav class="space-y-1">
                <a
                  v-for="item in toc"
                  :key="item.id"
                  :href="`#${item.id}`"
                  :class="[
                    'block text-sm py-1 transition-colors duration-200',
                    item.level === 2 ? 'pl-0 font-medium text-gray-400' : 'pl-3 text-gray-600',
                    activeHeading === item.id ? 'text-accent-bright' : 'hover:text-gray-300'
                  ]"
                >
                  {{ item.text }}
                </a>
              </nav>
            </div>
          </aside>
        </div>

        <!-- Footer -->
        <footer class="mt-16 pt-8 border-t border-white/[0.05]">
          <!-- Share -->
          <div class="flex items-center gap-4 mb-8">
            <span class="text-sm text-gray-500">分享：</span>
            <button @click="shareToTwitter" class="text-sm text-gray-500 hover:text-gray-300 transition-colors">Twitter</button>
            <button @click="shareToWeibo" class="text-sm text-gray-500 hover:text-gray-300 transition-colors">微博</button>
            <button @click="copyLink" class="text-sm text-gray-500 hover:text-gray-300 transition-colors">{{ copied ? '已复制 ✓' : '复制链接' }}</button>
          </div>

          <!-- Prev/Next -->
          <div class="flex flex-col sm:flex-row gap-4">
            <router-link 
              v-if="post.prev_post" 
              :to="`/post/${post.prev_post.slug}`"
              class="flex-1 glass-card p-4 group hover:border-white/[0.12] transition-all"
            >
              <span class="text-xs text-gray-600">上一篇</span>
              <p class="text-sm text-gray-300 group-hover:text-white transition-colors mt-1 line-clamp-1">{{ post.prev_post.title }}</p>
            </router-link>
            <router-link 
              v-if="post.next_post" 
              :to="`/post/${post.next_post.slug}`"
              class="flex-1 glass-card p-4 group hover:border-white/[0.12] transition-all text-right"
            >
              <span class="text-xs text-gray-600">下一篇</span>
              <p class="text-sm text-gray-300 group-hover:text-white transition-colors mt-1 line-clamp-1">{{ post.next_post.title }}</p>
            </router-link>
          </div>
        </footer>
      </div>
    </article>

    <!-- 404 -->
    <div v-else class="pt-24 pb-20 px-6 text-center">
      <p class="text-gray-500 text-lg">文章不存在</p>
      <router-link to="/" class="btn-ghost mt-4 inline-block">返回首页</router-link>
    </div>

    <!-- Back to top -->
    <button 
      v-show="readProgress > 10"
      @click="scrollToTop"
      class="fixed bottom-6 right-6 z-50 w-10 h-10 glass-card flex items-center justify-center text-gray-400 hover:text-white transition-colors"
    >
      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
      </svg>
    </button>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { marked } from 'marked'
import hljs from 'highlight.js'
import 'highlight.js/styles/github-dark.css'
import { useBlogStore } from '../stores/blog'

const route = useRoute()
const blogStore = useBlogStore()

const loading = ref(true)
const post = ref(null)
const readProgress = ref(0)
const toc = ref([])
const activeHeading = ref('')
const copied = ref(false)

// Configure marked
marked.setOptions({
  highlight: (code, lang) => {
    if (lang && hljs.getLanguage(lang)) try { return hljs.highlight(code, { language: lang }).value } catch {}
    return hljs.highlightAuto(code).value
  },
  breaks: true,
  gfm: true
})

// Add IDs to headings for TOC
const renderer = new marked.Renderer()
renderer.heading = function(text, level) {
  const id = text.toLowerCase().replace(/[^\w\u4e00-\u9fa5]+/g, '-').replace(/(^-|-$)/g, '')
  return `<h${level} id="${id}">${text}</h${level}>`
}
marked.setOptions({ renderer })

const renderedContent = computed(() => {
  if (!post.value?.content) return ''
  return marked(post.value.content)
})

function formatDate(dateString) {
  if (!dateString) return ''
  return new Date(dateString).toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' })
}

function estimateReadTime(content) {
  if (!content) return 1
  return Math.max(1, Math.ceil(content.length / 500))
}

function extractToc() {
  if (!post.value?.content) return
  const headings = post.value.content.match(/^#{2,3}\s+.+$/gm) || []
  toc.value = headings.map(h => {
    const level = h.match(/^(#{2,3})/)[1].length
    const text = h.replace(/^#{2,3}\s+/, '')
    const id = text.toLowerCase().replace(/[^\w\u4e00-\u9fa5]+/g, '-').replace(/(^-|-$)/g, '')
    return { level, text, id }
  })
}

function handleScroll() {
  const doc = document.documentElement
  const scrollTop = doc.scrollTop
  const scrollHeight = doc.scrollHeight - doc.clientHeight
  readProgress.value = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0

  // Update active TOC heading
  const headings = toc.value.map(h => document.getElementById(h.id)).filter(Boolean)
  for (let i = headings.length - 1; i >= 0; i--) {
    if (headings[i].getBoundingClientRect().top <= 100) {
      activeHeading.value = toc.value[i].id
      break
    }
  }
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function shareToTwitter() {
  window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.value.title)}&url=${encodeURIComponent(window.location.href)}`)
}

function shareToWeibo() {
  window.open(`https://service.weibo.com/share/share.php?title=${encodeURIComponent(post.value.title + ' ' + window.location.href)}`)
}

async function copyLink() {
  try {
    await navigator.clipboard.writeText(window.location.href)
    copied.value = true
    setTimeout(() => copied.value = false, 2000)
  } catch {}
}

async function fetchPost(slug) {
  loading.value = true
  try {
    const data = await blogStore.fetchPost(slug)
    post.value = data
    await nextTick()
    extractToc()
  } catch {
    post.value = null
  } finally {
    loading.value = false
  }
}

watch(() => route.params.slug, (slug) => { if (slug) fetchPost(slug) })

onMounted(() => {
  fetchPost(route.params.slug)
  window.addEventListener('scroll', handleScroll, { passive: true })
})
onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>
