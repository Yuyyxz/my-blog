# 博客项目结构

```
my-blog/
├── backend/                    # Flask后端
│   ├── app/
│   │   ├── __init__.py        # 应用工厂
│   │   ├── models/            # 数据模型
│   │   │   ├── user.py        # 用户模型
│   │   │   ├── post.py        # 文章模型
│   │   │   └── category.py    # 分类/标签模型
│   │   └── api/               # API接口
│   │       ├── auth.py        # 认证API
│   │       ├── posts.py       # 文章API
│   │       ├── categories.py  # 分类API
│   │       ├── upload.py      # 上传API
│   │       └── stats.py       # 统计API
│   ├── uploads/               # 上传文件目录
│   ├── requirements.txt       # Python依赖
│   ├── run.py                 # 启动脚本
│   └── gunicorn.conf.py       # Gunicorn配置
├── frontend/                   # Vue前端
│   ├── dist/                  # 构建产物
│   └── ...
├── deploy.sh                  # 部署脚本
├── DEPLOY.md                  # 部署文档
└── .env                       # 环境变量
```

## 技术栈
- 后端: Flask + SQLAlchemy + SQLite
- 前端: Vue3 + Vite + Tailwind CSS
- 部署: Nginx + Gunicorn

## 功能
- ✅ 文章CRUD（Markdown支持）
- ✅ 分类/标签管理
- ✅ 用户认证（JWT）
- ✅ 图片上传
- ✅ 后台管理
- ✅ 响应式设计
