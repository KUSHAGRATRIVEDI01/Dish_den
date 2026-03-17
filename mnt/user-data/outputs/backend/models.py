from datetime import datetime
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash

db = SQLAlchemy()


# ── USER ──────────────────────────────────────────────────────────────────
class User(db.Model):
    __tablename__ = "users"

    id            = db.Column(db.Integer, primary_key=True)
    name          = db.Column(db.String(120), nullable=False)
    email         = db.Column(db.String(200), unique=True, nullable=False)
    password_hash = db.Column(db.String(256), nullable=False)
    city          = db.Column(db.String(100), nullable=True)
    cuisines      = db.Column(db.String(500), nullable=True)   # comma-separated
    created_at    = db.Column(db.DateTime, default=datetime.utcnow)

    # relationships
    ratings  = db.relationship("Rating",  backref="user", lazy=True, cascade="all, delete-orphan")
    comments = db.relationship("Comment", backref="user", lazy=True, cascade="all, delete-orphan")

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

    def to_dict(self):
        return {
            "id":         self.id,
            "name":       self.name,
            "email":      self.email,
            "city":       self.city,
            "cuisines":   self.cuisines.split(",") if self.cuisines else [],
            "created_at": self.created_at.isoformat(),
        }


# ── RESTAURANT ────────────────────────────────────────────────────────────
class Restaurant(db.Model):
    __tablename__ = "restaurants"

    id           = db.Column(db.Integer, primary_key=True)
    name         = db.Column(db.String(200), nullable=False)
    cuisine      = db.Column(db.String(100), nullable=False)
    location     = db.Column(db.String(300), nullable=False)
    price_range  = db.Column(db.String(10),  nullable=False, default="₹₹")
    image_emoji  = db.Column(db.String(10),  nullable=True,  default="🍽️")
    open_now     = db.Column(db.Boolean,     default=True)
    tags         = db.Column(db.String(500), nullable=True)   # comma-separated
    created_at   = db.Column(db.DateTime,    default=datetime.utcnow)

    # relationships
    dishes = db.relationship("Dish", backref="restaurant", lazy=True, cascade="all, delete-orphan")

    @property
    def avg_rating(self):
        all_ratings = []
        for dish in self.dishes:
            all_ratings.extend([r.dish_rating for r in dish.ratings])
        return round(sum(all_ratings) / len(all_ratings), 1) if all_ratings else 0.0

    @property
    def total_reviews(self):
        return sum(len(dish.comments) for dish in self.dishes)

    def to_dict(self):
        return {
            "id":           self.id,
            "name":         self.name,
            "cuisine":      self.cuisine,
            "location":     self.location,
            "price_range":  self.price_range,
            "image_emoji":  self.image_emoji,
            "open_now":     self.open_now,
            "tags":         self.tags.split(",") if self.tags else [],
            "avg_rating":   self.avg_rating,
            "total_reviews":self.total_reviews,
            "dishes":       [d.to_dict() for d in self.dishes],
        }


# ── DISH ──────────────────────────────────────────────────────────────────
class Dish(db.Model):
    __tablename__ = "dishes"

    id            = db.Column(db.Integer, primary_key=True)
    restaurant_id = db.Column(db.Integer, db.ForeignKey("restaurants.id"), nullable=False)
    name          = db.Column(db.String(200), nullable=False)
    price         = db.Column(db.Float, nullable=False)
    emoji         = db.Column(db.String(10),  nullable=True, default="🍽️")
    created_at    = db.Column(db.DateTime,    default=datetime.utcnow)

    # relationships
    ratings  = db.relationship("Rating",  backref="dish", lazy=True, cascade="all, delete-orphan")
    comments = db.relationship("Comment", backref="dish", lazy=True, cascade="all, delete-orphan")

    @property
    def avg_dish_rating(self):
        vals = [r.dish_rating for r in self.ratings]
        return round(sum(vals) / len(vals), 1) if vals else 0.0

    @property
    def avg_staff_rating(self):
        vals = [r.staff_rating for r in self.ratings]
        return round(sum(vals) / len(vals), 1) if vals else 0.0

    @property
    def avg_hygiene_rating(self):
        vals = [r.hygiene_rating for r in self.ratings]
        return round(sum(vals) / len(vals), 1) if vals else 0.0

    def to_dict(self):
        return {
            "id":              self.id,
            "restaurant_id":   self.restaurant_id,
            "name":            self.name,
            "price":           self.price,
            "emoji":           self.emoji,
            "dish_rating":     self.avg_dish_rating,
            "staff_rating":    self.avg_staff_rating,
            "hygiene_rating":  self.avg_hygiene_rating,
            "total_ratings":   len(self.ratings),
            "comments":        [c.to_dict() for c in self.comments],
        }


# ── RATING ────────────────────────────────────────────────────────────────
class Rating(db.Model):
    __tablename__ = "ratings"

    id             = db.Column(db.Integer, primary_key=True)
    dish_id        = db.Column(db.Integer, db.ForeignKey("dishes.id"),   nullable=False)
    user_id        = db.Column(db.Integer, db.ForeignKey("users.id"),    nullable=False)
    dish_rating    = db.Column(db.Float,   nullable=False)   # 1-5
    staff_rating   = db.Column(db.Float,   nullable=False)   # 1-5
    hygiene_rating = db.Column(db.Float,   nullable=False)   # 1-5
    created_at     = db.Column(db.DateTime, default=datetime.utcnow)

    # one rating per user per dish
    __table_args__ = (db.UniqueConstraint("dish_id", "user_id", name="unique_user_dish_rating"),)

    def to_dict(self):
        return {
            "id":              self.id,
            "dish_id":         self.dish_id,
            "user_id":         self.user_id,
            "dish_rating":     self.dish_rating,
            "staff_rating":    self.staff_rating,
            "hygiene_rating":  self.hygiene_rating,
            "created_at":      self.created_at.isoformat(),
        }


# ── COMMENT ───────────────────────────────────────────────────────────────
class Comment(db.Model):
    __tablename__ = "comments"

    id         = db.Column(db.Integer, primary_key=True)
    dish_id    = db.Column(db.Integer, db.ForeignKey("dishes.id"),  nullable=False)
    user_id    = db.Column(db.Integer, db.ForeignKey("users.id"),   nullable=False)
    text       = db.Column(db.Text,    nullable=False)
    likes      = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        user = User.query.get(self.user_id)
        initials = "".join([n[0].upper() for n in user.name.split()[:2]]) if user else "??"
        return {
            "id":         self.id,
            "dish_id":    self.dish_id,
            "user_id":    self.user_id,
            "user":       user.name if user else "Unknown",
            "avatar":     initials,
            "text":       self.text,
            "likes":      self.likes,
            "created_at": self.created_at.isoformat(),
            "time":       self._time_ago(),
        }

    def _time_ago(self):
        diff = datetime.utcnow() - self.created_at
        s = diff.total_seconds()
        if s < 60:       return "Just now"
        if s < 3600:     return f"{int(s//60)}m ago"
        if s < 86400:    return f"{int(s//3600)}h ago"
        return f"{int(s//86400)}d ago"
