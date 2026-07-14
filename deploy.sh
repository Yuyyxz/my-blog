#!/bin/bash
# 博客一键部署脚本 - 适用于Ubuntu 26.04 LTS

set -e

# 配置
SERVER_IP="8.163.83.166"
BLOG_DIR="/var/www/blog"
LOG_DIR="/var/log/blog"

echo "🚀 开始部署博客..."

# 1. 更新系统
echo "📦 更新系统..."
apt update && apt upgrade -y

# 2. 安装必要软件
echo "📦 安装Python、Nginx..."
apt install -y python3 python3-pip python3-venv nginx git

# 3. 创建目录
echo "📁 创建目录..."
mkdir -p $BLOG_DIR
mkdir -p $LOG_DIR

# 4. 复制文件
echo "📋 复制文件..."
cp -r backend/* $BLOG_DIR/
cp -r frontend/dist $BLOG_DIR/static

# 5. 创建虚拟环境并安装依赖
echo "🐍 配置Python环境..."
cd $BLOG_DIR
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt

# 6. 配置Nginx
echo "🌐 配置Nginx..."
cat > /etc/nginx/sites-available/blog << 'EOF'
server {
    listen 80;
    server_name _;
    
    # 前端静态文件
    location / {
        root /var/www/blog/static;
        try_files $uri $uri/ /index.html;
    }
    
    # 后端API
    location /api {
        proxy_pass http://unix:/var/www/blog/blog.sock;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
    
    # 上传文件
    location /uploads {
        alias /var/www/blog/uploads;
        expires 30d;
    }
    
    # 静态资源缓存
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        root /var/www/blog/static;
        expires 30d;
    }
}
EOF

ln -sf /etc/nginx/sites-available/blog /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl restart nginx

# 7. 创建systemd服务
echo "⚙️ 创建系统服务..."
cat > /etc/systemd/system/blog.service << EOF
[Unit]
Description=Blog Flask Application
After=network.target

[Service]
User=root
WorkingDirectory=/var/www/blog
ExecStart=/var/www/blog/venv/bin/gunicorn -c gunicorn.conf.py run:app
Restart=always

[Install]
WantedBy=multi-user.target
EOF

systemctl daemon-reload
systemctl enable blog
systemctl start blog

# 8. 配置防火墙
echo "🔒 配置防火墙..."
ufw allow 22
ufw allow 80
ufw allow 443
ufw --force enable

echo "✅ 部署完成!"
echo "🌐 访问地址: http://$SERVER_IP"
echo "📝 后台地址: http://$SERVER_IP/admin"
echo "👤 默认账号: admin / admin123"
echo ""
echo "📋 常用命令:"
echo "  查看日志: journalctl -u blog -f"
echo "  重启服务: systemctl restart blog"
echo "  查看状态: systemctl status blog"
