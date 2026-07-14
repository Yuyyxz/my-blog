# 博客部署指南

## 服务器信息
- IP: 8.163.83.166
- 用户名: root
- 密码: Liang060327
- 系统: Ubuntu 26.04 LTS

## 部署步骤

### 1. 连接服务器
```bash
ssh root@8.163.83.166
```

### 2. 上传项目文件
在本地执行：
```bash
scp -r C:\Users\YY\my-blog\backend root@8.163.83.166:/var/www/blog/
scp -r C:\Users\YY\my-blog\frontend\dist root@8.163.83.166:/var/www/blog/static
scp C:\Users\YY\my-blog\deploy.sh root@8.163.83.166:/tmp/
```

### 3. 执行部署脚本
在服务器上执行：
```bash
chmod +x /tmp/deploy.sh
/tmp/deploy.sh
```

### 4. 访问测试
- 首页: http://8.163.83.166
- 后台: http://8.163.83.166/admin
- 默认账号: admin / admin123

## 常用命令
```bash
# 查看服务状态
systemctl status blog

# 重启服务
systemctl restart blog

# 查看日志
journalctl -u blog -f

# 查看Nginx状态
systemctl status nginx
```
