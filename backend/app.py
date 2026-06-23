import os
from flask import Flask
from flask_cors import CORS
from routes.apk_routes import apk_bp
from routes.chat_routes import chat_bp
from routes.intelligence_routes import intel_bp
from db import client

# Initialize Flask app
app = Flask(__name__)

# Configure CORS - Allow only frontend origins in production
CORS(app, resources={
    r"/*": {
        "origins": ["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:3000"],
        "methods": ["GET", "POST", "OPTIONS"],
        "allow_headers": ["Content-Type"]
    }
})

# Register blueprints
app.register_blueprint(apk_bp, url_prefix="")
app.register_blueprint(chat_bp, url_prefix="")
app.register_blueprint(intel_bp, url_prefix="")

# Error handlers
@app.errorhandler(404)
def not_found(error):
    return {"error": "Endpoint not found"}, 404

@app.errorhandler(500)
def internal_error(error):
    return {"error": "Internal server error", "details": str(error)}, 500

@app.errorhandler(400)
def bad_request(error):
    return {"error": "Bad request"}, 400

@app.route("/", methods=["GET"])
def home():
    return {
        "message": "FraudShield AI Backend Running",
        "version": "1.0.0",
        "status": "healthy"
    }, 200

@app.route("/health", methods=["GET"])
def health_check():
    """Health check endpoint"""
    try:
        # Check MongoDB connection
        client.admin.command('ping')
        db_status = "connected"
    except Exception as e:
        db_status = f"error: {str(e)}"
    
    return {
        "status": "healthy",
        "database": db_status
    }, 200

if __name__ == "__main__":
    # Run in production-safe mode with proper configuration
    debug_mode = os.environ.get("FLASK_ENV") == "development"
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=debug_mode,
        use_reloader=debug_mode
    )