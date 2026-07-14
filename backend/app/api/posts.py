from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.models.post import Post
from app.models.user import User
from app import db
import markdown

posts_bp = Blueprint('posts', __name__)

@posts_bp.route('/', methods=['GET'])
def get_posts():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    category = request.args.get('category')
    tag = request.args.get('tag')
    
    query = Post.query.filter_by(is_published=True)
    
    if category:
        query = query.join(Post.category).filter_by(slug=category)
    if tag:
        query = query.join(Post.tags).filter_by(slug=tag)
    
    pagination = query.order_by(Post.is_pinned.desc(), Post.created_at.desc()).paginate(
        page=page, per_page=per_page, error_out=False
    )
    
    return jsonify({
        'posts': [post.to_dict() for post in pagination.items],
        'pagination': {
            'page': page,
            'per_page': per_page,
            'total': pagination.total,
            'pages': pagination.pages
        }
    })

@posts_bp.route('/<slug>', methods=['GET'])
def get_post(slug):
    post = Post.query.filter_by(slug=slug, is_published=True).first_or_404()
    post.view_count += 1
    db.session.commit()
    return jsonify({'post': post.to_dict(include_content=True)})

@posts_bp.route('/', methods=['POST'])
@jwt_required()
def create_post():
    user_id = get_jwt_identity()
    data = request.get_json()
    
    post = Post(
        title=data['title'],
        slug=Post.generate_slug(data['title']),
        content=data.get('content', ''),
        content_html=markdown.markdown(data.get('content', ''), extensions=['fenced_code', 'tables']),
        summary=data.get('summary', ''),
        featured_image=data.get('featured_image', ''),
        is_published=data.get('is_published', False),
        is_pinned=data.get('is_pinned', False),
        author_id=user_id,
        category_id=data.get('category_id')
    )
    
    db.session.add(post)
    db.session.commit()
    
    return jsonify({'post': post.to_dict()}), 201

@posts_bp.route('/<int:id>', methods=['PUT'])
@jwt_required()
def update_post(id):
    post = Post.query.get_or_404(id)
    data = request.get_json()
    
    post.title = data.get('title', post.title)
    post.content = data.get('content', post.content)
    post.content_html = markdown.markdown(post.content, extensions=['fenced_code', 'tables'])
    post.summary = data.get('summary', post.summary)
    post.featured_image = data.get('featured_image', post.featured_image)
    post.is_published = data.get('is_published', post.is_published)
    post.is_pinned = data.get('is_pinned', post.is_pinned)
    post.category_id = data.get('category_id', post.category_id)
    
    db.session.commit()
    return jsonify({'post': post.to_dict()})

@posts_bp.route('/<int:id>', methods=['DELETE'])
@jwt_required()
def delete_post(id):
    post = Post.query.get_or_404(id)
    db.session.delete(post)
    db.session.commit()
    return jsonify({'message': '删除成功'})

@posts_bp.route('/archives', methods=['GET'])
def get_archives():
    posts = Post.query.filter_by(is_published=True).order_by(Post.created_at.desc()).all()
    
    archives = {}
    for post in posts:
        year = post.created_at.year
        month = post.created_at.month
        if year not in archives:
            archives[year] = {}
        if month not in archives[year]:
            archives[year][month] = []
        archives[year][month].append(post.to_dict())
    
    result = []
    for year in sorted(archives.keys(), reverse=True):
        year_data = {'year': year, 'posts': []}
        for month in sorted(archives[year].keys(), reverse=True):
            year_data['posts'].extend(archives[year][month])
        result.append(year_data)
    
    return jsonify({'archives': result})
