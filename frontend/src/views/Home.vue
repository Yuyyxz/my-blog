<template>
  <div class="min-h-screen text-gray-100 overflow-x-hidden">
    <!-- Hero -->
    <section class="relative min-h-[100dvh] flex items-center justify-center" role="banner">
      <div class="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <!-- Eyebrow -->
        <div class="mb-8 animate-fade-in">
          <span class="inline-flex items-center gap-2 px-3 py-1.5 bg-white/[0.04] border border-white/[0.06] rounded-full text-[11px] font-medium text-gray-500 tracking-widest uppercase">
            <span class="w-1.5 h-1.5 bg-accent rounded-full" aria-hidden="true"></span>
            Personal Blog
          </span>
        </div>
        
        <!-- Title -->
        <h1 class="text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-light mb-8 animate-slide-up leading-[0.9]" style="letter-spacing: -0.04em">
          <span class="text-white">Digital</span><br>
          <span class="text-gray-400">Garden</span>
        </h1>
        
        <!-- Subtitle -->
        <p class="text-lg sm:text-xl text-gray-500 mb-12 max-w-lg mx-auto leading-relaxed animate-slide-up" style="animation-delay: 0.15s">
          记录设计、技术与生活的思考
        </p>
        
        <!-- CTA -->
        <div class="flex flex-col sm:flex-row justify-center gap-4 animate-slide-up" style="animation-delay: 0.3s">
          <a href="#articles" class="btn-primary" aria-label="开始阅读文章">
            开始阅读
          </a>
          <router-link to="/about" class="btn-ghost" aria-label="了解更多关于我">
            关于我
          </router-link>
        </div>
      </div>
      
      <!-- Scroll indicator -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in" style="animation-delay: 0.6s" aria-hidden="true">
        <div class="w-5 h-8 border border-white/20 rounded-full flex items-start justify-center p-1">
          <div class="w-1 h-2 bg-white/40 rounded-full animate-float"></div>
        </div>
      </div>
    </section>

    <!-- Articles -->
    <section id="articles" class="relative py-24 md:py-32 px-6" aria-label="最新文章">
      <div class="max-w-5xl mx-auto">
        <!-- Section header -->
        <div ref="sectionHeaderRef" class="mb-16 scroll-reveal">
          <h2 class="text-3xl md:text-4xl font-light text-white mb-3" style="letter-spacing: -0.03em">
            最新文章
          </h2>
          <p class="text-gray-500">探索我的思考与创作</p>
        </div>

        <!-- Article list -->
        <div class="space-y-4" role="feed" aria-label="文章列表">
          <article
            v-for="(post, index) in posts"
            :key="post.id"
            ref="cardRefs"
            class="group scroll-reveal"
            :style="{ transitionDelay: `${index * 80}ms` }"
            :aria-label="`文章: ${post.title}`"
          >
            <router-link :to="`/post/${post.slug}`" class="block focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas rounded-xl">
              <div class="glass-card p-6 flex items-start gap-6">
                <!-- Date -->
                <div class="hidden sm:block flex-shrink-0 w-16 text-right">
                  <time class="text-xs text-gray-600 font-mono" :datetime="post.created_at">
                    {{ formatShortDate(post.created_at) }}
                  </time>
                </div>
                
                <!-- Content -->
                <div class="flex-1 min-w-0">
                  <div class="flex items-center gap-3 mb-2">
                    <span v-if="post.category" class="text-xs text-accent-bright font-medium">
                      {{ post.category.name }}
                    </span>
                    <time class="sm:hidden text-xs text-gray-600 font-mono" :datetime="post.created_at">
                      {{ formatShortDate(post.created_at) }}
                    </time>
                  </div>
                  <h3 class="text-lg font-medium text-white group-hover:text-accent-bright transition-colors duration-200 mb-1.5" style="letter-spacing: -0.01em">
                    {{ post.title }}
                  </h3>
                  <p class="text-sm text-gray-500 line-clamp-2 leading-relaxed">
                    {{ post.summary || '暂无摘要...' }}
                  </p>
                </div>
                
                <!-- Arrow -->
                <div class="flex-shrink-0 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200" aria-hidden="true">
                  <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </router-link>
          </article>
        </div>

        <!-- Empty state -->
        <div v-if="posts.length === 0 && !loading" class="text-center py-24">
          <p class="text-gray-600 text-lg">还没有文章，敬请期待...</p>
        </div>

        <!-- Loading skeleton -->
        <div v-if="loading" class="space-y-4">
          <div v-for="i in 3" :key="i" class="glass-card p-6 animate-pulse">
            <div class="flex items-start gap-6">
              <div class="hidden sm:block w-16">
                <div class="h-3 bg-white/[0.04] rounded w-12"></div>
              </div>
              <div class="flex-1 space-y-3">
                <div class="h-3 bg-white/[0.04] rounded w-20"></div>
                <div class="h-5 bg-white/[0.04] rounded w-3/4"></div>
                <div class="h-4 bg-white/[0.03] rounded w-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="border-t border-white/[0.05] py-12 px-6" role="contentinfo">
      <div class="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
        <p class="text-sm text-gray-600">© 2026 yukkxi.me</p>
        <nav class="flex items-center gap-6" aria-label="社交链接">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" class="text-sm text-gray-600 hover:text-gray-400 transition-colors" aria-label="GitHub">GitHub</a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" class="text-sm text-gray-600 hover:text-gray-400 transition-colors" aria-label="Twitter">Twitter</a>
          <a href="/rss.xml" class="text-sm text-gray-600 hover:text-gray-400 transition-colors" aria-label="RSS订阅">RSS</a>
        </nav>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { useBlogStore } from '../stores/blog'

const blogStore = useBlogStore()
const posts = ref([])
const loading = ref(true)
const sectionHeaderRef = ref(null)

function formatShortDate(dateString) {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' })
}

function setupScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  )
  if (sectionHeaderRef.value) observer.observe(sectionHeaderRef.value)
  document.querySelectorAll('article.scroll-reveal').forEach((el) => observer.observe(el))
}

onMounted(async () => {
  try {
    await blogStore.fetchPosts()
    posts.value = blogStore.posts
  } finally {
    loading.value = false
  }
  await nextTick()
  setupScrollReveal()
})
</script>

<style scoped>
.animate-fade-in {
  animation: fadeIn 0.6s cubic-bezier(0.16,1,0.3,1) forwards;
}
.animate-slide-up {
  animation: slideUp 0.6s cubic-bezier(0.16,1,0.3,1) forwards;
  opacity: 0;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes slideUp {
  from { opacity: 0; transform: translateY(2rem); }
  to { opacity: 1; transform: translateY(0); }
}
</style>
