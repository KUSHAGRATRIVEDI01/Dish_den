from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models import db, Comment, Dish

comments_bp = Blueprint("comments", __name__, url_prefix="/api/comments")


# ── GET ALL COMMENTS FOR A DISH ───────────────────────────────────────────
@comments_bp.route("/dish/<int:dish_id>", methods=["GET"])
def get_comments(dish_id):
    Dish.query.get_or_404(dish_id)
    comments = Comment.query.filter_by(dish_id=dish_id).order_by(Comment.created_at.desc()).all()
    return jsonify({"comments": [c.to_dict() for c in comments]}), 200


# ── POST A COMMENT ────────────────────────────────────────────────────────
@comments_bp.route("/", methods=["POST"])
@jwt_required()
def post_comment():
    user_id = int(get_jwt_identity())
    data    = request.get_json()

    dish_id = data.get("dish_id")
    text    = data.get("text", "").strip()

    if not dish_id:
        return jsonify({"error": "dish_id is required."}), 400
    if not text:
        return jsonify({"error": "Comment text cannot be empty."}), 400
    if len(text) > 1000:
        return jsonify({"error": "Comment must be under 1000 characters."}), 400

    Dish.query.get_or_404(dish_id)

    comment = Comment(dish_id=dish_id, user_id=user_id, text=text)
    db.session.add(comment)
    db.session.commit()

    return jsonify({"message": "Comment posted!", "comment": comment.to_dict()}), 201


# ── LIKE A COMMENT ────────────────────────────────────────────────────────
@comments_bp.route("/<int:comment_id>/like", methods=["POST"])
@jwt_required()
def like_comment(comment_id):
    comment = Comment.query.get_or_404(comment_id)
    comment.likes += 1
    db.session.commit()
    return jsonify({"message": "Liked!", "likes": comment.likes}), 200


# ── DELETE A COMMENT (own only) ───────────────────────────────────────────
@comments_bp.route("/<int:comment_id>", methods=["DELETE"])
@jwt_required()
def delete_comment(comment_id):
    user_id = int(get_jwt_identity())
    comment = Comment.query.get_or_404(comment_id)

    if comment.user_id != user_id:
        return jsonify({"error": "You can only delete your own comments."}), 403

    db.session.delete(comment)
    db.session.commit()
    return jsonify({"message": "Comment deleted."}), 200
