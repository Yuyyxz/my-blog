from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from app.models.category import Tag
from app import db

tags_bp = Blueprint('tags', __name__)

@tags_bp.route('/', methods=['GET'])
def get_tags():
    tags = Tag.query.all()
    return jsonify({'tags': [t.to_dict() for t in tags]})

@tags_bp.route('/', methods=['POST'])
@jwt_required()
def create_tag():
    data = request.get_json()
    tag = Tag(
        name=data['name'],
        slug=data.get('slug', data['name'].lower().replace(' ', '-'))
    )
    db.session.add(tag)
    db.session.commit()
    return jsonify({'tag': tag.to_dict()}), 201

@tags_bp.route('/<int:id>', methods=['DELETE'])
@jwt_required()
def delete_tag(id):
    tag = Tag.query.get_or_404(id)
    db.session.delete(tag)
    db.session.commit()
    return jsonify({'message': '删除成功'})
