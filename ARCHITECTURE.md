# 个人博客架构设计（Vue3 + Flask API）

## 一、项目概览

**项目名称**：My Personal Blog  
**项目类型**：前后端分离动态博客  
**核心目标**：个人展示平台，设计师作品集风格，交互精致、动效丰富  
**部署目标**：阿里云服务器 + 独立域名  

---

## 二、技术栈选型

### 后端（API服务）
| 组件 | 技术 | 选择理由 |
|------|------|----------|
| Web框架 | **Flask 3.x** | 轻量灵活，专注API开发 |
| 数据库 | **SQLite** | 个人博客流量小，无需复杂数据库 |
| ORM | **SQLAlchemy** | Flask生态成熟，模型定义简洁 |
| 用户认证 | **Flask-JWT-Extended** | JWT token认证，适合前后端分离 |
| 序列化 | **Marshmallow** | 对象序列化为JSON，性能好 |
| API文档 | **Flasgger** | Swagger UI自动生成API文档 |

### 前端（SPA应用）
| 组件 | 技术 | 选择理由 |
|------|------|----------|
| 框架 | **Vue 3** | Composition API更灵活，生态成熟 |
| 构建工具 | **Vite** | 开发热更新极快，构建产物小 |
| UI组件库 | **Naive UI** | 中文文档好，设计师风格组件丰富 |
| CSS框架 | **Tailwind CSS** | 快速实现精致设计，高度可定制 |
| 动画库 | **GSAP** | 专业级动画，滚动触发动画 |
| 路由 | **Vue Router 4** | 官方路由，支持过渡动画 |
| HTTP客户端 | **Axios** | 拦截器机制，请求/响应处理方便 |
| 状态管理 | **Pinia** | Vue3官方推荐，轻量级 |
| 图标 | **Lucide Icons** | 设计师风格图标库 |

### 开发与部署
| 组件 | 技术 | 选择理由 |
|------|------|----------|
| 开发环境 | **Python 3.12** | 用户现有环境 |
| 包管理 | **pip + venv** | Python标准流程 |
| 前端包管理 | **pnpm** | 比npm更快，磁盘占用小 |
| 版本控制 | **Git + GitHub** | 代码托管 |
| 生产服务器 | **Gunicorn** | Python WSGI服务器 |
| 反向代理 | **Nginx** | 静态资源服务、API代理、SSL |
| 云服务 | **阿里云ECS** | 国内访问快，学生优惠 |

---

## 三、项目目录结构

```
my-blog/
├── backend/                      # Flask API后端
│   ├── app/
│   │   ├── __init__.py           # Flask应用工厂
│   │   ├── config.py             # 配置文件
│   │   ├── models/               # 数据模型
│   │   │   ├── __init__.py
│   │   │   ├── user.py
│   │   │   ├── post.py
│   │   │   ├── category.py
│   │   │   └── tag.py
│   │   ├── api/                  # API蓝图
│   │   │   ├── __init__.py
│   │   │   ├── auth.py           # 认证API（登录、token刷新）
│   │   │   ├── posts.py          # 文章API（CRUD）
│   │   │   ├── categories.py     # 分类API
│   │   │   ├── tags.py           # 标签API
│   │   │   ├── upload.py         # 文件上传API
│   │   │   └── stats.py          # 统计API（仪表盘数据）
│   │   ├── schemas/              # Marshmallow序列化
│   │   │   ├── __init__.py
│   │   │   ├── user.py
│   │   │   ├── post.py
│   │   │   └── category.py
│   │   └── utils/                # 工具函数
│   │       ├── __init__.py
│   │       ├── markdown.py       # Markdown渲染
│   │       └── helpers.py
│   ├── instance/                 # 实例配置
│   │   ├── blog.db
│   │   └── secret_key.txt
│   ├── migrations/               # 数据库迁移
│   ├── requirements.txt
│   ├── run.py                    # 启动脚本
│   └── gunicorn.conf.py
│
├── frontend/                     # Vue3前端
│   ├── src/
│   │   ├── main.js               # 入口文件
│   │   ├── App.vue               # 根组件
│   │   ├── router/               # 路由配置
│   │   │   └── index.js
│   │   ├── stores/               # Pinia状态管理
│   │   │   ├── auth.js           # 用户认证状态
│   │   │   └── blog.js           # 博客数据状态
│   │   ├── api/                  # API封装
│   │   │   ├── index.js          # Axios实例配置
│   │   │   ├── auth.js           # 认证API
│   │   │   ├── posts.js          # 文章API
│   │   │   └── categories.js     # 分类API
│   │   ├── views/                # 页面视图
│   │   │   ├── Home.vue          # 首页
│   │   │   ├── PostDetail.vue    # 文章详情
│   │   │   ├── Archives.vue      # 归档页
│   │   │   ├── About.vue         # 关于页
│   │   │   ├── Login.vue         # 登录页
│   │   │   └── admin/            # 后台管理
│   │   │       ├── Dashboard.vue # 仪表盘
│   │   │       ├── PostEdit.vue  # 文章编辑
│   │   │       └── PostList.vue  # 文章列表
│   │   ├── components/           # 通用组件
│   │   │   ├── layout/           # 布局组件
│   │   │   │   ├── Navbar.vue    # 导航栏
│   │   │   │   ├── Footer.vue    # 页脚
│   │   │   │   └── Sidebar.vue   # 侧边栏
│   │   │   ├── blog/             # 博客组件
│   │   │   │   ├── PostCard.vue  # 文章卡片
│   │   │   │   ├── PostList.vue  # 文章列表
│   │   │   │   ├── TagCloud.vue  # 标签云
│   │   │   │   └── CategoryList.vue
│   │   │   ├── editor/           # 编辑器组件
│   │   │   │   ├── MarkdownEditor.vue
│   │   │   │   └── ImageUploader.vue
│   │   │   └── common/           # 通用UI组件
│   │   │       ├── AnimatedCard.vue
│   │   │       ├── ScrollReveal.vue
│   │   │       └── PageTransition.vue
│   │   ├── composables/          # Vue3组合式函数
│   │   │   ├── useScrollAnimation.js
│   │   │   ├── useMarkdown.js
│   │   │   └── usePagination.js
│   │   ├── assets/               # 静态资源
│   │   │   ├── styles/
│   │   │   │   ├── main.css      # 全局样式
│   │   │   │   ├── variables.css # CSS变量
│   │   │   │   └── animations.css # 动画样式
│   │   │   ├── fonts/
│   │   │   └── images/
│   │   └── utils/                # 工具函数
│   │       ├── markdown.js       # Markdown处理
│   │       └── date.js           # 日期格式化
│   ├── public/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── nginx.conf                    # Nginx配置示例
└── deploy.sh                     # 部署脚本
```

---

## 四、Flask API设计

### 认证API
```
POST   /api/auth/login          # 登录，返回JWT token
POST   /api/auth/refresh        # 刷新token
GET    /api/auth/me              # 获取当前用户信息
```

### 文章API
```
GET    /api/posts                # 获取文章列表（分页、筛选）
GET    /api/posts/<slug>         # 获取文章详情
POST   /api/posts                # 创建文章（需认证）
PUT    /api/posts/<id>           # 更新文章（需认证）
DELETE /api/posts/<id>           # 删除文章（需认证）
GET    /api/posts/archives       # 归档列表（按年月分组）
```

### 分类API
```
GET    /api/categories           # 获取所有分类
POST   /api/categories           # 创建分类（需认证）
PUT    /api/categories/<id>      # 更新分类（需认证）
DELETE /api/categories/<id>      # 删除分类（需认证）
```

### 标签API
```
GET    /api/tags                 # 获取所有标签
POST   /api/tags                 # 创建标签（需认证）
DELETE /api/tags/<id>            # 删除标签（需认证）
```

### 其他API
```
POST   /api/upload               # 上传图片（需认证）
GET    /api/stats                # 获取统计数据（需认证）
POST   /api/markdown/preview     # Markdown实时预览
```

### API响应格式
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "posts": [...],
    "pagination": {
      "page": 1,
      "per_page": 10,
      "total": 50,
      "pages": 5
    }
  }
}
```

---

## 五、数据库模型设计

### 用户表 (User)
```python
class User(db.Model, UserMixin):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(128))
    is_admin = db.Column(db.Boolean, default=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
```

### 文章表 (Post)
```python
class Post(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    slug = db.Column(db.String(200), unique=True)
    content = db.Column(db.Text)                    # Markdown内容
    content_html = db.Column(db.Text)               # 渲染后HTML
    summary = db.Column(db.String(500))
    featured_image = db.Column(db.String(200))
    is_published = db.Column(db.Boolean, default=False)
    is_pinned = db.Column(db.Boolean, default=False)
    view_count = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    author_id = db.Column(db.Integer, db.ForeignKey('user.id'))
    category_id = db.Column(db.Integer, db.ForeignKey('category.id'))
    tags = db.relationship('Tag', secondary=post_tags, backref='posts')
```

### 分类表 (Category)
```python
class Category(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(50), unique=True, nullable=False)
    slug = db.Column(db.String(50), unique=True)
    description = db.Column(db.String(200))
    posts = db.relationship('Post', backref='category', lazy='dynamic')
```

### 标签表 (Tag)
```python
class Tag(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(50), unique=True, nullable=False)
    slug = db.Column(db.String(50), unique=True)

post_tags = db.Table('post_tags',
    db.Column('post_id', db.Integer, db.ForeignKey('post.id')),
    db.Column('tag_id', db.Integer, db.ForeignKey('tag.id'))
)
```

---

## 六、前端组件与动画设计

### 页面过渡动画
```javascript
// Vue Router过渡
<router-view v-slot="{ Component }">
  <transition name="page" mode="out-in">
    <component :is="Component" />
  </transition>
</router-view>

// CSS动画
.page-enter-active, .page-leave-active {
  transition: all 0.3s ease;
}
.page-enter-from {
  opacity: 0;
  transform: translateY(20px);
}
.page-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
```

### 滚动触发动画（GSAP）
```javascript
// composables/useScrollAnimation.js
import { onMounted } from 'vue'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function useScrollAnimation() {
  onMounted(() => {
    gsap.registerPlugin(ScrollTrigger)
    
    // 文章卡片入场动画
    gsap.utils.toArray('.post-card').forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        },
        opacity: 0,
        y: 50,
        duration: 0.6,
        delay: i * 0.1
      })
    })
  })
}
```

### 设计师风格组件示例
```vue
<!-- AnimatedCard.vue -->
<template>
  <div 
    class="group relative overflow-hidden rounded-2xl bg-white 
           shadow-lg transition-all duration-500 hover:shadow-2xl 
           hover:-translate-y-2"
    @mousemove="handleMouseMove"
    @mouseleave="handleMouseLeave"
  >
    <!-- 鼠标跟随光晕效果 -->
    <div 
      class="absolute inset-0 opacity-0 group-hover:opacity-100 
             transition-opacity duration-500"
      :style="gradientStyle"
    />
    
    <!-- 内容 -->
    <div class="relative z-10 p-6">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const mouseX = ref(0)
const mouseY = ref(0)

const gradientStyle = computed(() => ({
  background: `radial-gradient(600px circle at ${mouseX.value}px ${mouseY.value}px, 
    rgba(99, 102, 241, 0.1), transparent 40%)`
}))

const handleMouseMove = (e) => {
  const rect = e.target.getBoundingClientRect()
  mouseX.value = e.clientX - rect.left
  mouseY.value = e.clientY - rect.top
}

const handleMouseLeave = () => {
  mouseX.value = 0
  mouseY.value = 0
}
</script>
```

---

## 七、阿里云部署方案

### 服务器配置
| 配置项 | 推荐 | 说明 |
|--------|------|------|
| 实例规格 | ecs.t6-c1m1.large | 1核2G，够用且经济 |
| 操作系统 | Ubuntu 22.04 LTS | 稳定，社区支持好 |
| 系统盘 | 40GB SSD | 足够存放博客数据 |
| 带宽 | 1-3Mbps | 按需选择 |

### 部署架构
```
用户请求
    ↓
阿里云DNS解析
    ↓
Nginx (端口80/443)
    ├── /              → Vue打包静态文件（dist/）
    ├── /static        → 直接返回静态资源
    └── /api           → Gunicorn (Unix Socket)
                            ↓
                        Flask API
                            ↓
                        SQLite数据库
```

### Nginx配置
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    
    # Vue前端静态文件
    location / {
        root /path/to/my-blog/frontend/dist;
        try_files $uri $uri/ /index.html;  # SPA路由支持
    }
    
    # Flask API代理
    location /api {
        proxy_pass http://unix:/path/to/my-blog/backend/blog.sock;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
    
    # 上传文件访问
    location /uploads {
        alias /path/to/my-blog/backend/uploads;
        expires 30d;
    }
}
```

### 部署步骤
```bash
# 1. 构建Vue前端
cd frontend
pnpm install
pnpm build  # 生成dist/目录

# 2. 部署Flask后端
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
flask db upgrade

# 3. 启动Gunicorn
gunicorn -c gunicorn.conf.py run:app

# 4. 配置Nginx
sudo cp nginx.conf /etc/nginx/sites-available/blog
sudo ln -s /etc/nginx/sites-available/blog /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

## 八、开发计划

### 阶段一：后端API搭建（2-3天）
- [ ] Flask应用工厂模式
- [ ] SQLAlchemy模型定义
- [ ] JWT认证模块
- [ ] 文章CRUD API
- [ ] 分类/标签API
- [ ] 文件上传API

### 阶段二：前端基础搭建（2-3天）
- [ ] Vue3 + Vite项目初始化
- [ ] Tailwind CSS配置
- [ ] Vue Router配置
- [ ] Axios封装 + API调用
- [ ] 基础布局组件

### 阶段三：前端页面开发（3-5天）
- [ ] 首页（文章列表、动画效果）
- [ ] 文章详情页（Markdown渲染、代码高亮）
- [ ] 归档页、关于页
- [ ] 后台管理页面

### 阶段四：动画与交互（2-3天）
- [ ] GSAP滚动动画
- [ ] 页面过渡效果
- [ ] 鼠标跟随效果
- [ ] 响应式适配

### 阶段五：部署上线（1天）
- [ ] 阿里云服务器配置
- [ ] 域名解析、SSL证书
- [ ] Nginx + Gunicorn部署
- [ ] 自动备份脚本

---

## 九、扩展功能（可选）

| 功能 | 优先级 | 说明 |
|------|--------|------|
| 评论系统 | 高 | 集成Gitalk或Valine（基于GitHub） |
| 搜索功能 | 中 | SQLite FTS5全文搜索 |
| RSS订阅 | 中 | 生成RSS Feed |
| 深色模式 | 中 | Tailwind dark mode |
| 访问统计 | 低 | 百度统计或Google Analytics |
| 国际化 | 低 | vue-i18n中英文切换 |

---

## 十、总结

**技术栈**：
- 后端：Flask + SQLAlchemy + SQLite + JWT
- 前端：Vue3 + Vite + Tailwind + GSAP + Naive UI

**部署**：阿里云ECS + Nginx + Gunicorn  
**开发周期**：约2-3周（按每天2-3小时）  
**预算**：阿里云学生优惠约¥100/年 + 域名¥50/年  

**优势**：
- 前后端分离，UI完全自由控制
- Vue3生态成熟，组件丰富
- GSAP实现专业级动画效果
- 设计师风格，交互精致

**下一步**：确认方案后，开始搭建后端API骨架。
