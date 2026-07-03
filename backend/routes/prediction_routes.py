from flask import Blueprint
from controllers.prediction_controller import predict_employee_attrition, bulk_predict

prediction_bp = Blueprint("prediction", __name__)

prediction_bp.route("/predict", methods=["POST"])(predict_employee_attrition)
prediction_bp.route("/bulk-predict", methods=["POST"])(bulk_predict)