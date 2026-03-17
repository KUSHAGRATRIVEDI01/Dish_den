from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required
from models import db, Restaurant, Dish

restaurants_bp = Blueprint("restaurants", __name__, url_prefix="/api/restaurants")


# ── GET ALL RESTAURANTS ───────────────────────────────────────────────────
@restaurants_bp.route("/", methods=["GET"])
def get_restaurants():
    cuisine  = request.args.get("cuisine", "").strip()
    search   = request.args.get("search",  "").strip().lower()
    sort_by  = request.args.get("sort",    "rating")   # "rating" | "reviews"
    open_now = request.args.get("open_now", "")

    query = Restaurant.query

    if cuisine:
        query = query.filter(Restaurant.cuisine.ilike(f"%{cuisine}%"))
    if open_now == "true":
        query = query.filter(Restaurant.open_now == True)

    restaurants = query.all()

    # search filter (name, cuisine, location, dish names)
    if search:
        restaurants = [
            r for r in restaurants
            if search in r.name.lower()
            or search in r.cuisine.lower()
            or search in r.location.lower()
            or any(search in d.name.lower() for d in r.dishes)
        ]

    # sorting
    if sort_by == "reviews":
        restaurants = sorted(restaurants, key=lambda r: r.total_reviews, reverse=True)
    else:
        restaurants = sorted(restaurants, key=lambda r: r.avg_rating, reverse=True)

    return jsonify({"restaurants": [r.to_dict() for r in restaurants]}), 200


# ── GET SINGLE RESTAURANT ─────────────────────────────────────────────────
@restaurants_bp.route("/<int:restaurant_id>", methods=["GET"])
def get_restaurant(restaurant_id):
    r = Restaurant.query.get_or_404(restaurant_id)
    return jsonify({"restaurant": r.to_dict()}), 200


# ── GET DISHES FOR A RESTAURANT ───────────────────────────────────────────
@restaurants_bp.route("/<int:restaurant_id>/dishes", methods=["GET"])
def get_dishes(restaurant_id):
    r = Restaurant.query.get_or_404(restaurant_id)
    return jsonify({"dishes": [d.to_dict() for d in r.dishes]}), 200


# ── GET SINGLE DISH ───────────────────────────────────────────────────────
@restaurants_bp.route("/<int:restaurant_id>/dishes/<int:dish_id>", methods=["GET"])
def get_dish(restaurant_id, dish_id):
    dish = Dish.query.filter_by(id=dish_id, restaurant_id=restaurant_id).first_or_404()
    return jsonify({"dish": dish.to_dict()}), 200
