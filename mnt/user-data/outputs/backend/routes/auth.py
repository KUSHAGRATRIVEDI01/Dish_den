from flask import Blueprint, request, jsonify
from flask_jwt_extended import (
    create_access_token, jwt_required, get_jwt_identity
)
from models import db, User

auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")


# ── REGISTER ──────────────────────────────────────────────────────────────
@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json()

    # validate required fields
    for field in ("name", "email", "password"):
        if not data.get(field, "").strip():
            return jsonify({"error": f"'{field}' is required."}), 400

    if len(data["password"]) < 6:
        return jsonify({"error": "Password must be at least 6 characters."}), 400

    if User.query.filter_by(email=data["email"].lower()).first():
        return jsonify({"error": "An account with this email already exists."}), 409

    user = User(
        name     = data["name"].strip(),
        email    = data["email"].lower().strip(),
        city     = data.get("city", "").strip(),
        cuisines = ",".join(data.get("cuisines", [])),
    )
    user.set_password(data["password"])

    db.session.add(user)
    db.session.commit()

    token = create_access_token(identity=str(user.id))
    return jsonify({"message": "Account created successfully!", "token": token, "user": user.to_dict()}), 201


# ── LOGIN ─────────────────────────────────────────────────────────────────
@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()

    email    = data.get("email", "").lower().strip()
    password = data.get("password", "")

    if not email or not password:
        return jsonify({"error": "Email and password are required."}), 400

    user = User.query.filter_by(email=email).first()

    if not user or not user.check_password(password):
        return jsonify({"error": "Invalid email or password."}), 401

    token = create_access_token(identity=str(user.id))
    return jsonify({"message": "Logged in successfully!", "token": token, "user": user.to_dict()}), 200


# ── GET PROFILE ───────────────────────────────────────────────────────────
@auth_bp.route("/profile", methods=["GET"])
@jwt_required()
def profile():
    user_id = int(get_jwt_identity())
    user = User.query.get_or_404(user_id)
    return jsonify({"user": user.to_dict()}), 200


# ── UPDATE PROFILE ────────────────────────────────────────────────────────
@auth_bp.route("/profile", methods=["PUT"])
@jwt_required()
def update_profile():
    user_id = int(get_jwt_identity())
    user    = User.query.get_or_404(user_id)
    data    = request.get_json()

    if "name" in data and data["name"].strip():
        user.name = data["name"].strip()
    if "city" in data:
        user.city = data["city"].strip()
    if "cuisines" in data:
        user.cuisines = ",".join(data["cuisines"])

    db.session.commit()
    return jsonify({"message": "Profile updated.", "user": user.to_dict()}), 200
