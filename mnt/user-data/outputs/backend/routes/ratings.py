from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from sqlalchemy.exc import IntegrityError
from models import db, Rating, Dish

ratings_bp = Blueprint("ratings", __name__, url_prefix="/api/ratings")


# ── SUBMIT / UPDATE RATING ────────────────────────────────────────────────
@ratings_bp.route("/", methods=["POST"])
@jwt_required()
def submit_rating():
    user_id = int(get_jwt_identity())
    data    = request.get_json()

    dish_id        = data.get("dish_id")
    dish_rating    = data.get("dish_rating")
    staff_rating   = data.get("staff_rating")
    hygiene_rating = data.get("hygiene_rating")

    # validation
    if not dish_id:
        return jsonify({"error": "dish_id is required."}), 400

    for field, val in [("dish_rating", dish_rating), ("staff_rating", staff_rating), ("hygiene_rating", hygiene_rating)]:
        if val is None:
            return jsonify({"error": f"'{field}' is required."}), 400
        if not (1 <= float(val) <= 5):
            return jsonify({"error": f"'{field}' must be between 1 and 5."}), 400

    dish = Dish.query.get(dish_id)
    if not dish:
        return jsonify({"error": "Dish not found."}), 404

    # check if user already rated this dish — if yes, update
    existing = Rating.query.filter_by(dish_id=dish_id, user_id=user_id).first()

    if existing:
        existing.dish_rating    = float(dish_rating)
        existing.staff_rating   = float(staff_rating)
        existing.hygiene_rating = float(hygiene_rating)
        db.session.commit()
        return jsonify({"message": "Rating updated!", "rating": existing.to_dict()}), 200

    rating = Rating(
        dish_id        = dish_id,
        user_id        = user_id,
        dish_rating    = float(dish_rating),
        staff_rating   = float(staff_rating),
        hygiene_rating = float(hygiene_rating),
    )

    try:
        db.session.add(rating)
        db.session.commit()
    except IntegrityError:
        db.session.rollback()
        return jsonify({"error": "You have already rated this dish."}), 409

    return jsonify({"message": "Rating submitted!", "rating": rating.to_dict()}), 201


# ── GET MY RATING FOR A DISH ──────────────────────────────────────────────
@ratings_bp.route("/dish/<int:dish_id>/my", methods=["GET"])
@jwt_required()
def my_rating(dish_id):
    user_id = int(get_jwt_identity())
    rating  = Rating.query.filter_by(dish_id=dish_id, user_id=user_id).first()

    if not rating:
        return jsonify({"rating": None}), 200

    return jsonify({"rating": rating.to_dict()}), 200


# ── GET ALL RATINGS FOR A DISH ────────────────────────────────────────────
@ratings_bp.route("/dish/<int:dish_id>", methods=["GET"])
def dish_ratings(dish_id):
    ratings = Rating.query.filter_by(dish_id=dish_id).all()
    if not ratings:
        return jsonify({"dish_rating": 0, "staff_rating": 0, "hygiene_rating": 0, "total": 0}), 200

    return jsonify({
        "dish_rating":    round(sum(r.dish_rating    for r in ratings) / len(ratings), 1),
        "staff_rating":   round(sum(r.staff_rating   for r in ratings) / len(ratings), 1),
        "hygiene_rating": round(sum(r.hygiene_rating for r in ratings) / len(ratings), 1),
        "total":          len(ratings),
    }), 200
