# 个人博客前端

一个基于 Vue 3 + Vite + Tailwind CSS 的个人博客前端项目。

## 技术栈

- **框架**: Vue 3 (Composition API)
- **构建工具**: Vite
- **CSS框架**: Tailwind CSS 3
- **路由**: Vue Router 4
- **状态管理**: Pinia
- **HTTP客户端**: Axios
- **动画**: GSAP
- **Markdown渲染**: Marked + highlight.js

## 项目结构

```
frontend/
├── src/
│   ├── api/              # API封装
│   ├── assets/           # 静态资源
│   ├── components/       # 通用组件
│   │   └── layout/       # 布局组件
│   ├── composables/      # 组合式函数
│   ├── router/           # 路由配置
│   ├── stores/           # Pinia状态管理
│   ├── utils/            # 工具函数
│   └── views/            # 页面视图
│       └── admin/        # 后台管理页面
├── .env.development      # 开发环境变量
├── .env.production       # 生产环境变量
├── index.html            # 入口HTML
├── package.json          # 项目依赖
├── postcss.config.js     # PostCSS配置
├── tailwind.config.js    # Tailwind CSS配置
└── vite.config.js        # Vite配置
```

## 开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 环境变量

- `VITE_API_BASE_URL`: API基础路径（默认: `/api`）
- `VITE_APP_TITLE`: 网站标题
- `VITE_APP_DESCRIPTION`: 网站描述

## 功能特性

- ✅ 响应式设计（支持移动端）
- ✅ Markdown文章编辑器（支持实时预览）
- ✅ 文章分类和标签
- ✅ 文章归档页面
- ✅ 后台管理界面
- ✅ 用户认证（JWT）
- ✅ 页面过渡动画
- ✅ 代码高亮显示
- ✅ 社交分享功能
- ✅ 深色模式支持（开发中）

## 页面说明

### 前台页面
- **首页**: 展示最新文章列表、分类、标签云
- **文章详情**: Markdown渲染、代码高亮、分享功能
- **归档页**: 按年月分组展示文章
- **关于页**: 个人介绍和联系方式

### 后台页面
- **仪表盘**: 统计数据概览
- **文章管理**: 文章列表、搜索筛选
- **文章编辑**: Markdown编辑器、分类标签设置

## 部署

### 开发环境
```bash
npm run dev
```
访问 http://localhost:3000

### 生产环境
```bash
npm run build
```
构建产物将生成在 `dist/` 目录，可部署到任何静态文件服务器。

## 后端API

本项目需要配合 Flask 后端使用，API文档请参考后端项目。

## 许可证

MIT
