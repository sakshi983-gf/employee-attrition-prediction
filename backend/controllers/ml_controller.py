import os
import json
from flask import jsonify
from ml.train_model import train_attrition_model

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
METRICS_PATH = os.path.join(BASE_DIR, "ml", "metrics", "model_metrics.json")

def train_model():
    try:
        metrics = train_attrition_model()
        return jsonify({
            "message": "Model trained successfully",
            "metrics": metrics
        }), 200
    except Exception as e:
        return jsonify({
            "message": "Model training failed",
            "error": str(e)
        }), 500


def get_metrics():
    try:
        if not os.path.exists(METRICS_PATH):
            return jsonify({
                "message": "No model metrics found. Train the model first."
            }), 404

        with open(METRICS_PATH, "r") as f:
            metrics = json.load(f)

        return jsonify(metrics), 200

    except Exception as e:
        return jsonify({
            "message": "Failed to load metrics",
            "error": str(e)
        }), 500