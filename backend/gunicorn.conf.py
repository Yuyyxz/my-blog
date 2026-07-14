import multiprocessing

# Gunicorn配置
bind = 'unix:blog.sock'
workers = multiprocessing.cpu_count() * 2 + 1
worker_class = 'sync'
timeout = 120
keepalive = 5
errorlog = '/var/log/blog/gunicorn.error.log'
accesslog = '/var/log/blog/gunicorn.access.log'
