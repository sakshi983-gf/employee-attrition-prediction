import os
import joblib
import pandas as pd

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_DIR = os.path.join(BASE_DIR, "ml", "saved_model")

model = joblib.load(os.path.join(MODEL_DIR, "attrition_model.pkl"))
encoders = joblib.load(os.path.join(MODEL_DIR, "encoders.pkl"))
scaler = joblib.load(os.path.join(MODEL_DIR, "scaler.pkl"))
feature_columns = joblib.load(os.path.join(MODEL_DIR, "feature_columns.pkl"))


def get_risk_level(probability):
    if probability >= 70:
        return "High"
    if probability >= 40:
        return "Medium"
    return "Low"


def get_confidence(probability):
    if probability >= 80 or probability <= 20:
        return "High"
    if probability >= 60 or probability <= 40:
        return "Medium"
    return "Low"


def get_recommendations(reasons):
    recommendations = []

    if "Employee works overtime" in reasons:
        recommendations.append("Review workload and reduce unnecessary overtime")

    if "Low job satisfaction" in reasons:
        recommendations.append("Schedule a one-on-one discussion with the employee")

    if "Low environment satisfaction" in reasons:
        recommendations.append("Improve team support and workplace environment")

    if "Monthly income is relatively low" in reasons:
        recommendations.append("Review compensation and salary growth opportunities")

    if "Employee is new to the company" in reasons:
        recommendations.append("Provide onboarding support and mentoring")

    if not recommendations:
        recommendations.append("Continue monitoring employee engagement indicators")

    return recommendations


def predict_attrition(input_data):
    df = pd.DataFrame([input_data])

    for col in feature_columns:
        if col not in df.columns:
            df[col] = 0

    df = df[feature_columns]

    for col, encoder in encoders.items():
        if col in df.columns:
            value = df[col].iloc[0]

            if value in encoder.classes_:
                df[col] = encoder.transform(df[col])
            else:
                df[col] = 0

    df_scaled = scaler.transform(df)

    prediction_num = model.predict(df_scaled)[0]
    probability = model.predict_proba(df_scaled)[0][1] * 100

    prediction = "Yes" if prediction_num == 1 else "No"

    reasons = []

    if input_data.get("OverTime") == "Yes":
        reasons.append("Employee works overtime")

    if int(input_data.get("MonthlyIncome", 0)) < 4000:
        reasons.append("Monthly income is relatively low")

    if int(input_data.get("JobSatisfaction", 3)) <= 2:
        reasons.append("Low job satisfaction")

    if int(input_data.get("EnvironmentSatisfaction", 3)) <= 2:
        reasons.append("Low environment satisfaction")

    if int(input_data.get("YearsAtCompany", 5)) < 2:
        reasons.append("Employee is new to the company")

    if not reasons:
        reasons.append("Prediction is based on combined HR features")

    probability = round(float(probability), 2)

    return {
        "prediction": prediction,
        "probability": probability,
        "risk_level": get_risk_level(probability),
        "confidence": get_confidence(probability),
        "top_reasons": reasons,
        "recommendations": get_recommendations(reasons)
    }