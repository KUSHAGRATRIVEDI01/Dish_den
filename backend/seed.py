from app import create_app
from models import db, Restaurant, Dish, User, Comment, Rating

SAMPLE_RESTAURANTS = [
    {
        "name": "Punjabi Kitchen", "cuisine": "North Indian",
        "location": "Connaught Place, Delhi", "price_range": "₹₹",
        "emoji": "🍛", "open_now": True, "tags": "Best Butter Chicken,Family Friendly",
        "dishes": [
            {"name": "Butter Chicken",  "price": 340, "emoji": "🍛"},
            {"name": "Dal Makhani",     "price": 220, "emoji": "🫕"},
            {"name": "Garlic Naan",     "price": 60,  "emoji": "🫓"},
        ],
    },
    {
        "name": "Tokyo Noodle House", "cuisine": "Japanese",
        "location": "Hauz Khas, Delhi", "price_range": "₹₹₹",
        "emoji": "🍜", "open_now": True, "tags": "Authentic Ramen,Cosy Vibe",
        "dishes": [
            {"name": "Spicy Tonkotsu Ramen", "price": 480, "emoji": "🍜"},
            {"name": "Chicken Gyoza",        "price": 280, "emoji": "🥟"},
        ],
    },
    {
        "name": "Bombay Street Co.", "cuisine": "Street Food",
        "location": "Lajpat Nagar, Delhi", "price_range": "₹",
        "emoji": "🌮", "open_now": False, "tags": "Street Style,Late Night",
        "dishes": [
            {"name": "Vada Pav",  "price": 40,  "emoji": "🍔"},
            {"name": "Pav Bhaji", "price": 120, "emoji": "🍲"},
            {"name": "Sev Puri",  "price": 80,  "emoji": "🥘"},
        ],
    },
    {
        "name": "Bella Italia", "cuisine": "Italian",
        "location": "Khan Market, Delhi", "price_range": "₹₹₹₹",
        "emoji": "🍝", "open_now": True, "tags": "Wood-fired Pizza,Date Night",
        "dishes": [
            {"name": "Margherita Pizza", "price": 520, "emoji": "🍕"},
            {"name": "Truffle Pasta",    "price": 680, "emoji": "🍝"},
        ],
    },
    {
        "name": "Spice Garden", "cuisine": "South Indian",
        "location": "Malviya Nagar, Delhi", "price_range": "₹",
        "emoji": "🥘", "open_now": True, "tags": "Authentic Dosas,Breakfast",
        "dishes": [
            {"name": "Masala Dosa",   "price": 140, "emoji": "🫓"},
            {"name": "Filter Coffee", "price": 60,  "emoji": "☕"},
        ],
    },
    {
        "name": "Dragon Palace", "cuisine": "Chinese",
        "location": "Rajouri Garden, Delhi", "price_range": "₹₹",
        "emoji": "🥡", "open_now": True, "tags": "Indo-Chinese,Quick Bites",
        "dishes": [
            {"name": "Kung Pao Chicken", "price": 320, "emoji": "🍗"},
            {"name": "Hakka Noodles",    "price": 220, "emoji": "🍜"},
        ],
    },
]

SAMPLE_USERS = [
    {"name": "Priya Sharma",  "email": "priya@example.com",  "password": "password123", "city": "Delhi"},
    {"name": "Rahul Mehta",   "email": "rahul@example.com",  "password": "password123", "city": "Delhi"},
    {"name": "Ananya Kapoor", "email": "ananya@example.com", "password": "password123", "city": "Mumbai"},
]

SAMPLE_COMMENTS = [
    {"dish_name": "Butter Chicken",       "user_email": "priya@example.com",  "text": "Absolutely divine! The gravy is rich and creamy. Must try!"},
    {"dish_name": "Butter Chicken",       "user_email": "rahul@example.com",  "text": "Best butter chicken in CP. Worth every rupee!"},
    {"dish_name": "Dal Makhani",          "user_email": "ananya@example.com", "text": "Slow cooked perfection. The dal is so buttery!"},
    {"dish_name": "Spicy Tonkotsu Ramen", "user_email": "rahul@example.com",  "text": "Life-changing ramen. The broth is insanely good!"},
    {"dish_name": "Chicken Gyoza",        "user_email": "ananya@example.com", "text": "Crispy outside, juicy inside. Perfect dumplings!"},
    {"dish_name": "Vada Pav",             "user_email": "priya@example.com",  "text": "Authentic Mumbai taste in Delhi! Unbelievable."},
    {"dish_name": "Masala Dosa",          "user_email": "rahul@example.com",  "text": "Crispy on the outside, perfectly spiced. Best dosa in Delhi!"},
    {"dish_name": "Masala Dosa",          "user_email": "ananya@example.com", "text": "The coconut chutney is fresh and incredible."},
    {"dish_name": "Margherita Pizza",     "user_email": "priya@example.com",  "text": "Thin crust, fresh mozzarella. Closest to Italy I've been!"},
    {"dish_name": "Sev Puri",             "user_email": "rahul@example.com",  "text": "The tangy chutney makes it absolutely amazing."},
]

SAMPLE_RATINGS = [
    {"dish_name": "Butter Chicken",       "user_email": "priya@example.com",  "dish": 5.0, "staff": 4.5, "hygiene": 5.0},
    {"dish_name": "Butter Chicken",       "user_email": "rahul@example.com",  "dish": 4.5, "staff": 4.5, "hygiene": 4.5},
    {"dish_name": "Spicy Tonkotsu Ramen", "user_email": "rahul@example.com",  "dish": 5.0, "staff": 4.0, "hygiene": 4.5},
    {"dish_name": "Masala Dosa",          "user_email": "priya@example.com",  "dish": 5.0, "staff": 5.0, "hygiene": 5.0},
    {"dish_name": "Masala Dosa",          "user_email": "rahul@example.com",  "dish": 5.0, "staff": 4.5, "hygiene": 4.5},
    {"dish_name": "Vada Pav",             "user_email": "ananya@example.com", "dish": 5.0, "staff": 4.0, "hygiene": 4.0},
]


def seed():
    app = create_app()
    with app.app_context():
        db.drop_all()
        db.create_all()
        print("✓ Tables created")

        users = {}
        for u in SAMPLE_USERS:
            user = User(name=u["name"], email=u["email"], city=u["city"])
            user.set_password(u["password"])
            db.session.add(user)
            users[u["email"]] = user
        db.session.commit()
        print(f"✓ {len(users)} users seeded")

        dishes_map = {}
        for r_data in SAMPLE_RESTAURANTS:
            r = Restaurant(
                name        = r_data["name"],
                cuisine     = r_data["cuisine"],
                location    = r_data["location"],
                price_range = r_data["price_range"],
                image_emoji = r_data["emoji"],
                open_now    = r_data["open_now"],
                tags        = r_data["tags"],
            )
            db.session.add(r)
            db.session.flush()
            for d_data in r_data["dishes"]:
                d = Dish(
                    restaurant_id = r.id,
                    name          = d_data["name"],
                    price         = d_data["price"],
                    emoji         = d_data["emoji"],
                )
                db.session.add(d)
                db.session.flush()
                dishes_map[d_data["name"]] = d
        db.session.commit()
        print(f"✓ {len(SAMPLE_RESTAURANTS)} restaurants & {len(dishes_map)} dishes seeded")

        for c_data in SAMPLE_COMMENTS:
            dish = dishes_map.get(c_data["dish_name"])
            user = users.get(c_data["user_email"])
            if dish and user:
                db.session.add(Comment(user_id=user.id, dish_id=dish.id, text=c_data["text"], likes=0))
        db.session.commit()
        print(f"✓ {len(SAMPLE_COMMENTS)} comments seeded")

        for r_data in SAMPLE_RATINGS:
            dish = dishes_map.get(r_data["dish_name"])
            user = users.get(r_data["user_email"])
            if dish and user:
                db.session.add(Rating(
                    user_id        = user.id,
                    dish_id        = dish.id,
                    dish_rating    = r_data["dish"],
                    staff_rating   = r_data["staff"],
                    hygiene_rating = r_data["hygiene"],
                ))
        db.session.commit()
        print(f"✓ {len(SAMPLE_RATINGS)} ratings seeded")

        print("\n🍽️  DishDen database seeded successfully!")
        print("   Test logins:")
        for u in SAMPLE_USERS:
            print(f"   {u['email']}  /  {u['password']}")


if __name__ == "__main__":
    seed()