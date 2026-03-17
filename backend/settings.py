import os
from datetime import timedelta

BASE_DIR = os.path.abspath(os.path.dirname(__file__))

class Config:
    SECRET_KEY = "dishden-secret-key"
    JWT_SECRET_KEY = "dishden-jwt-secret"
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(hours=24)

    SQLALCHEMY_DATABASE_URI = f"sqlite:///{os.path.join(BASE_DIR, 'dishden.db')}"
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    CORS_ORIGINS = ["http://localhost:3000", "http://127.0.0.1:3000"]