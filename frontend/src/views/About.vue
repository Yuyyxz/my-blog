<template>
  <div class="min-h-screen py-24 px-6">
    <div class="max-w-3xl mx-auto">
      <!-- Header -->
      <div class="mb-16">
        <h1 class="text-4xl md:text-5xl font-light text-white mb-4" style="letter-spacing: -0.03em">关于</h1>
      </div>

      <!-- Bio -->
      <div class="glass-card p-8 mb-8">
        <div class="flex items-start gap-6">
          <div class="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-accent-bright flex items-center justify-center flex-shrink-0">
            <span class="text-white text-xl font-medium">Y</span>
          </div>
          <div>
            <h2 class="text-xl font-medium text-white mb-2" style="letter-spacing: -0.01em">yukkxi</h2>
            <p class="text-gray-400 leading-relaxed">
              设计爱好者 / 技术探索者<br>
              记录设计、技术与生活中的思考
            </p>
          </div>
        </div>
      </div>

      <!-- Skills -->
      <div class="glass-card p-8 mb-8">
        <h3 class="text-sm font-medium text-gray-500 uppercase tracking-wider mb-6">技能</h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div v-for="skill in skills" :key="skill.name" class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-sm">
              {{ skill.icon }}
            </div>
            <div>
              <p class="text-sm text-gray-300 font-medium">{{ skill.name }}</p>
              <p class="text-xs text-gray-600">{{ skill.desc }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Timeline -->
      <div class="glass-card p-8 mb-8">
        <h3 class="text-sm font-medium text-gray-500 uppercase tracking-wider mb-6">经历</h3>
        <div class="space-y-6">
          <div v-for="item in timeline" :key="item.year" class="flex gap-4">
            <div class="flex-shrink-0 w-12 text-right">
              <span class="text-xs font-mono text-gray-600">{{ item.year }}</span>
            </div>
            <div class="relative pl-4 border-l border-white/[0.05]">
              <div class="absolute -left-1.5 top-1.5 w-2.5 h-2.5 rounded-full bg-accent/30 border border-accent"></div>
              <p class="text-sm text-gray-300">{{ item.text }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Contact -->
      <div class="glass-card p-8">
        <h3 class="text-sm font-medium text-gray-500 uppercase tracking-wider mb-6">联系</h3>
        <div class="space-y-3">
          <a href="mailto:your@email.com" class="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors">
            <span class="w-5 text-center text-gray-600">✉</span>
            your@email.com
          </a>
          <a href="https://github.com/yourusername" target="_blank" class="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors">
            <span class="w-5 text-center text-gray-600">GH</span>
            github.com/yourusername
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const skills = [
  { icon: '🎨', name: 'UI设计', desc: 'Figma, Sketch' },
  { icon: '💻', name: '前端开发', desc: 'Vue, React' },
  { icon: '✏️', name: '写作', desc: '技术博客' },
  { icon: '📷', name: '摄影', desc: '街头摄影' },
]

const timeline = [
  { year: '2026', text: '开始写个人博客' },
  { year: '2025', text: '学习前端开发' },
  { year: '2024', text: '接触UI设计' },
]
</script>
