import api from './index'

// 认证API
export const authApi = {
  // 登录
  login(username, password) {
    return api.post('/auth/login', { username, password })
  },
  
  // 刷新token
  refresh() {
    return api.post('/auth/refresh')
  },
  
  // 获取当前用户信息
  getMe() {
    return api.get('/auth/me')
  },
  
  // 修改密码
  changePassword(oldPassword, newPassword) {
    return api.post('/auth/change-password', { old_password: oldPassword, new_password: newPassword })
  }
}

// 文章API
export const postsApi = {
  // 获取文章列表
  getList(params = {}) {
    return api.get('/posts', { params })
  },
  
  // 获取文章详情
  getBySlug(slug) {
    return api.get(`/posts/${slug}`)
  },
  
  // 创建文章
  create(data) {
    return api.post('/posts', data)
  },
  
  // 更新文章
  update(id, data) {
    return api.put(`/posts/${id}`, data)
  },
  
  // 删除文章
  delete(id) {
    return api.delete(`/posts/${id}`)
  },
  
  // 获取归档
  getArchives() {
    return api.get('/posts/archives')
  }
}

// 分类API
export const categoriesApi = {
  // 获取所有分类
  getAll() {
    return api.get('/categories')
  },
  
  // 创建分类
  create(data) {
    return api.post('/categories', data)
  },
  
  // 更新分类
  update(id, data) {
    return api.put(`/categories/${id}`, data)
  },
  
  // 删除分类
  delete(id) {
    return api.delete(`/categories/${id}`)
  }
}

// 标签API
export const tagsApi = {
  // 获取所有标签
  getAll() {
    return api.get('/tags')
  },
  
  // 创建标签
  create(data) {
    return api.post('/tags', data)
  },
  
  // 删除标签
  delete(id) {
    return api.delete(`/tags/${id}`)
  }
}

// 上传API
export const uploadApi = {
  // 上传图片
  upload(file) {
    const formData = new FormData()
    formData.append('file', file)
    return api.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  }
}

// 统计API
export const statsApi = {
  // 获取统计数据
  get() {
    return api.get('/stats')
  }
}
