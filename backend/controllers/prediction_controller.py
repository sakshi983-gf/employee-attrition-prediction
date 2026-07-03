from flask import request, jsonify
from ml.predict import predict_attrition
from ml.bulk_predict import bulk_predict_dataset

def predict_employee_attrition():
    try:
        data = request.get_json()

        result = predict_attrition(data)

        return jsonify({
            "message": "Prediction successful",
            "result": result
        }), 200

    except Exception as e:
        return jsonify({
            "message": "Prediction failed",
            "error": str(e)
        }), 500
def bulk_predict():
    try:
        summary = bulk_predict_dataset()

        return jsonify({
            "message": "Bulk prediction completed successfully",
            "summary": summary
        }), 200

    except Exception as e:
        return jsonify({
            "message": "Bulk prediction failed",
            "error": str(e)
        }), 500