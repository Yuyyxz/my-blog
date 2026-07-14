# my-blog 项目指南

## 项目概述
个人博客系统，Vue3 + Flask 前后端分离架构。

## 技术栈
- **前端**: Vue 3 + Vite + Tailwind CSS 3 + Vue Router 4 + Pinia
- **后端**: Flask 3 + SQLAlchemy + JWT + SQLite
- **设计**: Linear风格毛玻璃（Ethereal Glass），深色主题 #08090a

## 目录结构
```
my-blog/
├── frontend/          # Vue3 SPA
│   ├── src/
│   │   ├── views/     # 页面组件
│   │   ├── components/# 通用组件
│   │   ├── stores/    # Pinia状态管理
│   │   ├── api/       # Axios API封装
│   │   └── assets/    # 样式和静态资源
│   └── dist/          # 构建产物
├── backend/           # Flask API
│   ├── app/
│   │   ├── api/       # 路由蓝图
│   │   └── models/    # 数据模型
│   └── instance/      # SQLite数据库
└── ARCHITECTURE.md    # 架构文档
```

## 设计规范
- 背景: `#08090a`（近黑，非纯黑）
- 边框: `rgba(255,255,255,0.05~0.08)` 半透明
- 强调色: `#5e6ad2`（品牌紫蓝）
- 字体: Inter Variable（cv01, ss03）
- 字重: 400/510/590（510是签名）
- 字间距: 标题 `-0.03em` ~ `-0.04em`

## 组件层
- `glass-card` — 毛玻璃卡片
- `btn-primary` / `btn-ghost` — 按钮
- `input-glass` / `textarea-glass` / `select-glass` — 表单
- `navbar-glass` — 导航栏
- `scroll-reveal` — 滚动渐入

## 开发命令
```bash
# 前端开发
cd frontend && npm install --legacy-peer-deps && npm run dev

# 前端构建
cd frontend && npm run build

# 后端开发
cd backend && python3 -m venv venv && source venv/bin/activate
pip install -r requirements.txt && python run.py
```

## 部署
- 服务器: 阿里云 ECS 8.163.83.166
- 域名: yukkxi.me（备案中）
- Nginx + Gunicorn + SQLite
- 前端 dist/ 部署到 /var/www/blog/static/

## Git
- GitHub: https://github.com/Yuyyxz/my-blog
- 邮箱: 1776870952@qq.com
