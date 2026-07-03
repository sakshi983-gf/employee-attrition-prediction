from flask import Flask, jsonify
from flask_cors import CORS

from database.db import get_db_connection
from routes.auth_routes import auth_bp
from routes.employee_routes import employee_bp
from routes.ml_routes import ml_bp
from routes.prediction_routes import prediction_bp
from routes.report_routes import report_bp

app = Flask(__name__)
CORS(app)

app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(employee_bp, url_prefix="/api/employees")
app.register_blueprint(ml_bp, url_prefix="/api/ml")
app.register_blueprint(prediction_bp, url_prefix="/api/prediction")
app.register_blueprint(report_bp, url_prefix="/api/reports")

@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Employee Attrition Prediction API is running"
    }), 200

@app.route("/api/test-db", methods=["GET"])
def test_db():
    conn = get_db_connection()

    if conn is None:
        return jsonify({
            "status": "error",
            "message": "Database connection failed"
        }), 500

    conn.close()

    return jsonify({
        "status": "success",
        "message": "Database connected successfully"
    }), 200

if __name__ == "__main__":
    app.run(debug=True)