<template>
  <div>
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
      <div>
        <h1 class="text-xl font-medium text-white" style="letter-spacing: -0.02em">
          {{ isEditing ? '编辑文章' : '写文章' }}
        </h1>
        <p class="text-sm text-gray-500 mt-1">{{ isEditing ? '修改文章内容' : '创建新文章' }}</p>
      </div>
      <div class="flex items-center gap-3">
        <button @click="saveDraft" class="btn-ghost text-sm" :disabled="saving">保存草稿</button>
        <button @click="publish" class="btn-primary text-sm" :disabled="saving">{{ saving ? '保存中...' : '发布' }}</button>
      </div>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Main editor -->
      <div class="lg:col-span-2 space-y-4">
        <input v-model="form.title" type="text" placeholder="文章标题" class="w-full text-2xl font-medium bg-transparent border-0 outline-none placeholder:text-gray-700 text-white px-0" style="letter-spacing: -0.02em">
        <textarea v-model="form.summary" placeholder="文章摘要（可选）" rows="2" class="textarea-glass"></textarea>

        <div class="glass-card overflow-hidden">
          <!-- Toolbar -->
          <div class="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.05]">
            <div class="flex items-center gap-0.5">
              <button v-for="btn in editorButtons" :key="btn.title" @click="insertMarkdown(btn.prefix, btn.suffix)" class="p-1.5 hover:bg-white/[0.06] rounded text-gray-500 hover:text-gray-300 transition-colors text-xs font-mono" :title="btn.title">
                {{ btn.icon }}
              </button>
            </div>
            <button @click="showPreview = !showPreview" :class="['px-2.5 py-1 text-xs rounded-md transition-colors', showPreview ? 'bg-accent/20 text-accent-bright' : 'text-gray-500 hover:text-gray-300']">
              预览
            </button>
          </div>
          <!-- Editor area -->
          <div class="grid grid-cols-1" :class="{ 'md:grid-cols-2': showPreview }">
            <div>
              <textarea ref="editorRef" v-model="form.content" placeholder="支持 Markdown 语法..." rows="20" class="w-full p-5 bg-transparent border-0 outline-none resize-none font-mono text-sm text-gray-300 placeholder:text-gray-700" @input="updatePreview"></textarea>
            </div>
            <div v-if="showPreview" class="border-l border-white/[0.05] p-5 markdown-body bg-white/[0.01]" v-html="renderedPreview"></div>
          </div>
        </div>
      </div>

      <!-- Sidebar -->
      <div class="space-y-4">
        <!-- Settings -->
        <div class="glass-card p-5">
          <h3 class="text-sm font-medium text-white mb-4">发布设置</h3>
          <div class="space-y-3">
            <div>
              <label class="block text-xs text-gray-500 mb-1.5">URL别名</label>
              <input v-model="form.slug" type="text" class="input-glass text-sm" placeholder="url-slug">
            </div>
            <div>
              <label class="block text-xs text-gray-500 mb-1.5">分类</label>
              <select v-model="form.category_id" class="select-glass text-sm">
                <option value="">选择分类</option>
                <option v-for="c in blogStore.categories" :key="c.id" :value="c.id">{{ c.name }}</option>
              </select>
            </div>
            <div>
              <label class="block text-xs text-gray-500 mb-1.5">标签</label>
              <div class="flex flex-wrap gap-1.5 mb-2">
                <span v-for="tag in selectedTags" :key="tag.id" class="tag">
                  {{ tag.name }}
                  <button @click="removeTag(tag)" class="hover:text-white transition-colors">×</button>
                </span>
              </div>
              <select @change="addTag($event)" class="select-glass text-sm">
                <option value="">添加标签</option>
                <option v-for="tag in availableTags" :key="tag.id" :value="tag.id">{{ tag.name }}</option>
              </select>
            </div>
          </div>
        </div>

        <!-- Featured image -->
        <div class="glass-card p-5">
          <h3 class="text-sm font-medium text-white mb-4">特色图片</h3>
          <div v-if="form.featured_image" class="mb-3">
            <img :src="form.featured_image" class="w-full h-32 object-cover rounded-lg border border-white/[0.05]">
            <button @click="form.featured_image = ''" class="mt-2 text-xs text-red-400 hover:text-red-300 transition-colors">移除</button>
          </div>
          <label v-else class="cursor-pointer block">
            <div class="border border-dashed border-white/[0.08] rounded-lg p-6 text-center hover:border-white/[0.15] transition-colors">
              <p class="text-xs text-gray-500">点击上传图片</p>
            </div>
            <input type="file" class="hidden" accept="image/*" @change="handleImageUpload">
          </label>
        </div>

        <!-- Pin toggle -->
        <div class="glass-card p-5">
          <label class="flex items-center gap-3 cursor-pointer group">
            <div class="relative">
              <input v-model="form.is_pinned" type="checkbox" class="sr-only peer">
              <div class="w-9 h-5 bg-white/[0.06] border border-white/[0.1] rounded-full peer-checked:bg-accent peer-checked:border-accent transition-all"></div>
              <div class="absolute left-0.5 top-0.5 w-4 h-4 bg-gray-500 rounded-full peer-checked:translate-x-4 peer-checked:bg-white transition-all"></div>
            </div>
            <span class="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">置顶文章</span>
          </label>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { marked } from 'marked'
import hljs from 'highlight.js'
import { useBlogStore } from '../../stores/blog'

const route = useRoute()
const router = useRouter()
const blogStore = useBlogStore()
const editorRef = ref(null)
const saving = ref(false)
const showPreview = ref(false)
const renderedPreview = ref('')
const isEditing = computed(() => !!route.params.id)

const editorButtons = [
  { icon: 'B', prefix: '**', suffix: '**', title: '加粗' },
  { icon: 'I', prefix: '*', suffix: '*', title: '斜体' },
  { icon: '<>', prefix: '`', suffix: '`', title: '代码' },
  { icon: '#', prefix: '# ', suffix: '', title: '标题' },
  { icon: '•', prefix: '- ', suffix: '', title: '列表' },
  { icon: '>', prefix: '> ', suffix: '', title: '引用' },
]

const form = reactive({ title: '', slug: '', summary: '', content: '', category_id: '', featured_image: '', is_pinned: false, is_published: false })
const selectedTags = ref([])
const availableTags = computed(() => blogStore.tags.filter(t => !selectedTags.value.find(s => s.id === t.id)))

marked.setOptions({
  highlight: (code, lang) => {
    if (lang && hljs.getLanguage(lang)) try { return hljs.highlight(code, { language: lang }).value } catch {}
    return hljs.highlightAuto(code).value
  },
  breaks: true, gfm: true
})

function generateSlug() { if (!isEditing.value && form.title) form.slug = form.title.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-').replace(/(^-|-$)/g, '') }
function updatePreview() { if (showPreview.value) renderedPreview.value = marked(form.content) }
function insertMarkdown(prefix, suffix) {
  const ta = editorRef.value, s = ta.selectionStart, e = ta.selectionEnd, sel = form.content.substring(s, e)
  form.content = form.content.substring(0, s) + prefix + sel + suffix + form.content.substring(e)
  setTimeout(() => { ta.focus(); ta.setSelectionRange(s + prefix.length, s + prefix.length + sel.length) }, 0)
}
function addTag(event) { const id = event.target.value; if (!id) return; const tag = blogStore.tags.find(t => t.id === parseInt(id)); if (tag && !selectedTags.value.find(t => t.id === tag.id)) selectedTags.value.push(tag); event.target.value = '' }
function removeTag(tag) { selectedTags.value = selectedTags.value.filter(t => t.id !== tag.id) }
function handleImageUpload(event) { const file = event.target.files[0]; if (!file) return; const reader = new FileReader(); reader.onload = e => form.featured_image = e.target.result; reader.readAsDataURL(file) }

async function saveDraft() { form.is_published = false; await save() }
async function publish() { form.is_published = true; await save() }
async function save() {
  if (!form.title) { alert('请输入文章标题'); return }
  saving.value = true
  try {
    const result = isEditing.value ? await blogStore.updatePost(route.params.id, { ...form, tags: selectedTags.value.map(t => t.id) }) : await blogStore.createPost({ ...form, tags: selectedTags.value.map(t => t.id) })
    if (result.success) { alert(isEditing.value ? '更新成功' : '发布成功'); router.push('/admin/posts') }
    else alert(result.message || '保存失败')
  } catch { alert('保存失败，请重试') } finally { saving.value = false }
}

async function loadPost() {
  if (!isEditing.value) return
  try {
    const post = await blogStore.fetchPost(route.params.id)
    if (post) { Object.assign(form, post); selectedTags.value = post.tags || [] }
  } catch { alert('文章不存在'); router.push('/admin/posts') }
}

watch(showPreview, val => { if (val) renderedPreview.value = marked(form.content) })
onMounted(() => Promise.all([blogStore.fetchCategories(), blogStore.fetchTags(), loadPost()]))
</script>
