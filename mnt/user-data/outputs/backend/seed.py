"""
Run this once to seed the database with sample restaurants, dishes and comments.
    python seed.py
"""
from app import create_app
from models import db, Restaurant, Dish, User, Rating, Comment

SAMPLE_DATA = [
    {
        "name": "Punjabi Kitchen", "cuisine": "North Indian",
        "location": "Connaught Place, Delhi", "price_range": "₹₹",
        "image_emoji": "🍛", "open_now": True,
        "tags": "Best Butter Chicken,Family Friendly",
        "dishes": [
            {"name": "Butter Chicken",  "price": 340, "emoji": "🍛"},
            {"name": "Dal Makhani",     "price": 220, "emoji": "🫕"},
            {"name": "Garlic Naan",     "price": 60,  "emoji": "🫓"},
        ],
    },
    {
        "name": "Tokyo Noodle House", "cuisine": "Japanese",
        "location": "Hauz Khas, Delhi", "price_range": "₹₹₹",
        "image_emoji": "🍜", "open_now": True,
        "tags": "Authentic Ramen,Cosy Vibe",
        "dishes": [
            {"name": "Spicy Tonkotsu Ramen", "price": 480, "emoji": "🍜"},
            {"name": "Chicken Gyoza",        "price": 280, "emoji": "🥟"},
        ],
    },
    {
        "name": "Bombay Street Co.", "cuisine": "Street Food",
        "location": "Lajpat Nagar, Delhi", "price_range": "₹",
        "image_emoji": "🌮", "open_now": False,
        "tags": "Street Style,Late Night",
        "dishes": [
            {"name": "Vada Pav",  "price": 40,  "emoji": "🍔"},
            {"name": "Pav Bhaji", "price": 120, "emoji": "🍲"},
            {"name": "Sev Puri",  "price": 80,  "emoji": "🥘"},
        ],
    },
    {
        "name": "Bella Italia", "cuisine": "Italian",
        "location": "Khan Market, Delhi", "price_range": "₹₹₹₹",
        "image_emoji": "🍝", "open_now": True,
        "tags": "Wood-fired Pizza,Date Night",
        "dishes": [
            {"name": "Margherita Pizza", "price": 520, "emoji": "🍕"},
            {"name": "Truffle Pasta",    "price": 680, "emoji": "🍝"},
        ],
    },
    {
        "name": "Spice Garden", "cuisine": "South Indian",
        "location": "Malviya Nagar, Delhi", "price_range": "₹",
        "image_emoji": "🥘", "open_now": True,
        "tags": "Authentic Dosas,Breakfast",
        "dishes": [
            {"name": "Masala Dosa",   "price": 140, "emoji": "🫓"},
            {"name": "Filter Coffee", "price": 60,  "emoji": "☕"},
        ],
    },
    {
        "name": "Dragon Palace", "cuisine": "Chinese",
        "location": "Rajouri Garden, Delhi", "price_range": "₹₹",
        "image_emoji": "🥡", "open_now": True,
        "tags": "Indo-Chinese,Quick Bites",
        "dishes": [
            {"name": "Kung Pao Chicken", "price": 320, "emoji": "🍗"},
            {"name": "Hakka Noodles",    "price": 220, "emoji": "🍜"},
        ],
    },
]

SAMPLE_RATINGS = [
    {"dish_rating": 4.8, "staff_rating": 4.6, "hygiene_rating": 4.9},
    {"dish_rating": 4.9, "staff_rating": 4.4, "hygiene_rating": 4.7},
    {"dish_rating": 4.8, "staff_rating": 4.3, "hygiene_rating": 4.2},
    {"dish_rating": 4.6, "staff_rating": 4.8, "hygiene_rating": 4.9},
    {"dish_rating": 4.9, "staff_rating": 4.7, "hygiene_rating": 4.8},
    {"dish_rating": 4.4, "staff_rating": 4.2, "hygiene_rating": 4.5},
]

SAMPLE_COMMENTS = [
    "Absolutely divine! The flavours are incredible. Highly recommend!",
    "Best dish I've had in Delhi. Will definitely be coming back!",
    "Amazing taste and great portion size. Worth every rupee.",
    "The staff was so friendly and the food came out quickly.",
    "Hygiene was top-notch. Clean kitchen, fresh ingredients.",
    "My go-to place now. The AI bot recommended this and it was spot on!",
]


def seed():
    app = create_app()
    with app.app_context():
        db.drop_all()
        db.create_all()

        # create a demo user
        demo_user = User(name="Demo User", email="demo@dishden.com", city="Delhi", cuisines="North Indian,South Indian")
        demo_user.set_password("demo1234")
        db.session.add(demo_user)
        db.session.flush()

        for i, r_data in enumerate(SAMPLE_DATA):
            restaurant = Restaurant(
                name        = r_data["name"],
                cuisine     = r_data["cuisine"],
                location    = r_data["location"],
                price_range = r_data["price_range"],
                image_emoji = r_data["image_emoji"],
                open_now    = r_data["open_now"],
                tags        = r_data["tags"],
            )
            db.session.add(restaurant)
            db.session.flush()

            sample_rating = SAMPLE_RATINGS[i % len(SAMPLE_RATINGS)]

            for j, d_data in enumerate(r_data["dishes"]):
                dish = Dish(
                    restaurant_id = restaurant.id,
                    name          = d_data["name"],
                    price         = d_data["price"],
                    emoji         = d_data["emoji"],
                )
                db.session.add(dish)
                db.session.flush()

                # add a sample rating from demo user
                rating = Rating(
                    dish_id        = dish.id,
                    user_id        = demo_user.id,
                    dish_rating    = sample_rating["dish_rating"],
                    staff_rating   = sample_rating["staff_rating"],
                    hygiene_rating = sample_rating["hygiene_rating"],
                )
                db.session.add(rating)

                # add a sample comment
                comment = Comment(
                    dish_id = dish.id,
                    user_id = demo_user.id,
                    text    = SAMPLE_COMMENTS[(i + j) % len(SAMPLE_COMMENTS)],
                    likes   = (i + j) * 3,
                )
                db.session.add(comment)

        db.session.commit()
        print("✅ Database seeded successfully!")
        print("   Demo account → email: demo@dishden.com  |  password: demo1234")


if __name__ == "__main__":
    seed()
