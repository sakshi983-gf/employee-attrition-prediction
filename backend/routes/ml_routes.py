from flask import Blueprint
from controllers.ml_controller import train_model, get_metrics

ml_bp = Blueprint("ml", __name__)

ml_bp.route("/train", methods=["POST"])(train_model)
ml_bp.route("/metrics", methods=["GET"])(get_metrics)