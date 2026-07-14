# 博客前端设计系统

## 设计风格

- **风格**：Tresmares-inspired Minimal（极简克制）
- **原则**：排版驱动、留白充裕、低对比玻璃质感、克制的动效
- **配色方案**：深色主题（Dark Mode）

---

## 配色

| Token | 色值 | 用途 |
|-------|------|------|
| primary | gold-500 (#C49035) | 主强调色、按钮、链接 |
| secondary | amber-500 | 渐变辅助、hover 增强 |
| background | gray-950 (#030712) | 页面底色 |
| card | gray-900/50 | 玻璃卡片底色 |
| text | gray-100 | 正文文字 |
| muted | gray-500 | 辅助文字 |

## 字体

| 用途 | 字体 |
|------|------|
| 正文 | Geist Sans |
| 标题/展示 | Playfair Display |
| 中文 | Noto Sans SC / Noto Serif SC |
| 代码 | Geist Mono / JetBrains Mono |

---

## 组件规范

### Glass Card（扁平风格）

已从双层边框改为扁平风格，对齐 Tresmares 审美。

- .glass-card: bg-gray-900/50 backdrop-blur-sm rounded-2xl border-white/[0.05]
- .glass-card:hover: border-white/[0.1]
- .glass-card-inner: 纯透传 rounded-2xl
- Login.vue / PostEdit.vue 中嵌套无需模板改动，CSS 已处理

### 按钮

- .btn-glass-primary — gold-500 实底、深色文字
- .btn-glass-secondary — white/[0.04] 玻璃底、灰白文字

### 输入框

- .input-glass / .textarea-glass / .select-glass — 12px 圆角、gold-500/40 聚焦边框

### 导航栏

- .navbar-glass — gray-950/60 + backdrop-blur-2xl
- 移动端汉堡菜单 + 动画横杆

---

## 动画

| 曲线 | 值 | 用途 |
|------|----|------|
| 主曲线 | cubic-bezier(0.16, 1, 0.3, 1) | 页面过渡、卡片 hover、scroll-reveal |
| 次曲线 | cubic-bezier(0.32, 0.72, 0, 1) | 备用（历史兼容） |

- scroll-reveal: IntersectionObserver 驱动, translateY(3rem) -> 0, 1s 主曲线
- 页面过渡: translateY(1rem) -> 0, 0.4s

---

## WebGL 焦散背景（CausticPool.vue）

- deepColor: 0.015, peakColor: 0.55
- 色调：暖金/琥珀（gold/amber palette）
- 已压暗约 40%，避免干扰阅读

---

## 移动端适配

- min-h-[100dvh] 修复 iOS 地址栏
- 触摸目标 min-height: 44px
- 断点：sm / md / lg

---

## 技术栈

- Vue 3.5 + Vite 8
- Tailwind CSS 3
- WebGL2 (GLSL 300 es)
- 无额外 UI 库依赖

---

## 已完成优化

- [x] Home.vue：移除旧动画、Hero 区大字、文章卡片简化
- [x] CausticPool.vue：shader 压暗 40%
- [x] Navbar.vue：玻璃导航、汉堡菜单、滚动检测
- [x] Login.vue / PostEdit.vue：emerald -> gold
- [x] glass-card：双层边框 -> 扁平风格
- [x] DESIGN.md：本文件已更新
