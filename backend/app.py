from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager

from settings import Config 
from models import db

from routes.auth        import auth_bp
from routes.restaurants import restaurants_bp
from routes.ratings     import ratings_bp
from routes.comments    import comments_bp


def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    db.init_app(app)
    JWTManager(app)
    CORS(app, origins=Config.CORS_ORIGINS, supports_credentials=True)

    app.register_blueprint(auth_bp)
    app.register_blueprint(restaurants_bp)
    app.register_blueprint(ratings_bp)
    app.register_blueprint(comments_bp)

    with app.app_context():
        db.create_all()

    @app.route("/api/health")
    def health():
        return jsonify({"status": "ok", "app": "DishDen API"}), 200

    @app.errorhandler(404)
    def not_found(e):
        return jsonify({"error": "Resource not found."}), 404

    @app.errorhandler(405)
    def method_not_allowed(e):
        return jsonify({"error": "Method not allowed."}), 405

    @app.errorhandler(500)
    def server_error(e):
        return jsonify({"error": "Internal server error."}), 500

    return app


if __name__ == "__main__":
    app = create_app()
    app.run(debug=True, host="0.0.0.0", port=5000)