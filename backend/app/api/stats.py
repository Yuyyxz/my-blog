from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required
from app.models.post import Post
from app.models.category import Category, Tag
from app.models.user import User

stats_bp = Blueprint('stats', __name__)

@stats_bp.route('/', methods=['GET'])
@jwt_required()
def get_stats():
    return jsonify({
        'posts': Post.query.count(),
        'published_posts': Post.query.filter_by(is_published=True).count(),
        'categories': Category.query.count(),
        'tags': Tag.query.count(),
        'users': User.query.count(),
        'total_views': sum([p.view_count for p in Post.query.all()])
    })
