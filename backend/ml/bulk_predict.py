import os
import joblib
import pandas as pd

from database.db import get_db_connection, dict_cursor

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UPLOAD_PATH = os.path.join(BASE_DIR, "uploads", "WA_Fn-UseC_-HR-Employee-Attrition.csv")
MODEL_DIR = os.path.join(BASE_DIR, "ml", "saved_model")
REPORTS_DIR = os.path.join(BASE_DIR, "reports")

os.makedirs(REPORTS_DIR, exist_ok=True)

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


def bulk_predict_dataset():
    original_df = pd.read_csv(UPLOAD_PATH)
    model_df = original_df.copy()

    if "Attrition" not in model_df.columns:
        raise Exception("Dataset must contain Attrition column")

    drop_cols = ["EmployeeCount", "EmployeeNumber", "Over18", "StandardHours"]

    for col in drop_cols:
        if col in model_df.columns:
            model_df.drop(col, axis=1, inplace=True)

    model_df.drop("Attrition", axis=1, inplace=True)

    for col in feature_columns:
        if col not in model_df.columns:
            model_df[col] = 0

    model_df = model_df[feature_columns]

    for col, encoder in encoders.items():
        if col in model_df.columns:
            model_df[col] = model_df[col].apply(
                lambda x: x if x in encoder.classes_ else encoder.classes_[0]
            )
            model_df[col] = encoder.transform(model_df[col])

    model_scaled = scaler.transform(model_df)

    predictions = model.predict(model_scaled)
    probabilities = model.predict_proba(model_scaled)[:, 1] * 100

    result_df = original_df.copy()
    result_df["prediction"] = ["Yes" if p == 1 else "No" for p in predictions]
    result_df["prediction_probability"] = probabilities.round(2)
    result_df["risk_level"] = result_df["prediction_probability"].apply(get_risk_level)
    result_df["source"] = "IBM"

    output_path = os.path.join(REPORTS_DIR, "bulk_predictions.csv")
    result_df.to_csv(output_path, index=False)

    conn = get_db_connection()
    cur = dict_cursor(conn)

    for _, row in result_df.iterrows():
        cur.execute(
            """
            INSERT INTO employees (
                employee_number,
                age,
                gender,
                department,
                job_role,
                education_field,
                business_travel,
                marital_status,
                distance_from_home,
                education,
                environment_satisfaction,
                job_satisfaction,
                monthly_income,
                monthly_rate,
                num_companies_worked,
                overtime,
                percent_salary_hike,
                performance_rating,
                relationship_satisfaction,
                stock_option_level,
                total_working_years,
                training_times_last_year,
                work_life_balance,
                years_at_company,
                years_in_current_role,
                years_since_last_promotion,
                years_with_curr_manager,
                daily_rate,
                hourly_rate,
                job_involvement,
                job_level,
                actual_attrition,
                prediction,
                prediction_probability,
                risk_level,
                source
            )
            VALUES (
                %s, %s, %s, %s, %s, %s, %s, %s, %s, %s,
                %s, %s, %s, %s, %s, %s, %s, %s, %s, %s,
                %s, %s, %s, %s, %s, %s, %s, %s, %s, %s,
                %s, %s, %s, %s, %s, %s
            )
            ON CONFLICT (employee_number)
            DO UPDATE SET
                age = EXCLUDED.age,
                gender = EXCLUDED.gender,
                department = EXCLUDED.department,
                job_role = EXCLUDED.job_role,
                education_field = EXCLUDED.education_field,
                business_travel = EXCLUDED.business_travel,
                marital_status = EXCLUDED.marital_status,
                distance_from_home = EXCLUDED.distance_from_home,
                education = EXCLUDED.education,
                environment_satisfaction = EXCLUDED.environment_satisfaction,
                job_satisfaction = EXCLUDED.job_satisfaction,
                monthly_income = EXCLUDED.monthly_income,
                monthly_rate = EXCLUDED.monthly_rate,
                num_companies_worked = EXCLUDED.num_companies_worked,
                overtime = EXCLUDED.overtime,
                percent_salary_hike = EXCLUDED.percent_salary_hike,
                performance_rating = EXCLUDED.performance_rating,
                relationship_satisfaction = EXCLUDED.relationship_satisfaction,
                stock_option_level = EXCLUDED.stock_option_level,
                total_working_years = EXCLUDED.total_working_years,
                training_times_last_year = EXCLUDED.training_times_last_year,
                work_life_balance = EXCLUDED.work_life_balance,
                years_at_company = EXCLUDED.years_at_company,
                years_in_current_role = EXCLUDED.years_in_current_role,
                years_since_last_promotion = EXCLUDED.years_since_last_promotion,
                years_with_curr_manager = EXCLUDED.years_with_curr_manager,
                daily_rate = EXCLUDED.daily_rate,
                hourly_rate = EXCLUDED.hourly_rate,
                job_involvement = EXCLUDED.job_involvement,
                job_level = EXCLUDED.job_level,
                actual_attrition = EXCLUDED.actual_attrition,
                prediction = EXCLUDED.prediction,
                prediction_probability = EXCLUDED.prediction_probability,
                risk_level = EXCLUDED.risk_level,
                source = EXCLUDED.source
            """,
            (
                int(row["EmployeeNumber"]),
                int(row["Age"]),
                row["Gender"],
                row["Department"],
                row["JobRole"],
                row["EducationField"],
                row["BusinessTravel"],
                row["MaritalStatus"],
                int(row["DistanceFromHome"]),
                int(row["Education"]),
                int(row["EnvironmentSatisfaction"]),
                int(row["JobSatisfaction"]),
                int(row["MonthlyIncome"]),
                int(row["MonthlyRate"]),
                int(row["NumCompaniesWorked"]),
                row["OverTime"],
                int(row["PercentSalaryHike"]),
                int(row["PerformanceRating"]),
                int(row["RelationshipSatisfaction"]),
                int(row["StockOptionLevel"]),
                int(row["TotalWorkingYears"]),
                int(row["TrainingTimesLastYear"]),
                int(row["WorkLifeBalance"]),
                int(row["YearsAtCompany"]),
                int(row["YearsInCurrentRole"]),
                int(row["YearsSinceLastPromotion"]),
                int(row["YearsWithCurrManager"]),
                int(row["DailyRate"]),
                int(row["HourlyRate"]),
                int(row["JobInvolvement"]),
                int(row["JobLevel"]),
                row["Attrition"],
                row["prediction"],
                float(row["prediction_probability"]),
                row["risk_level"],
                row["source"]
            )
        )

    conn.commit()
    cur.close()
    conn.close()

    summary = {
        "total_employees": int(len(result_df)),
        "predicted_yes": int((result_df["prediction"] == "Yes").sum()),
        "predicted_no": int((result_df["prediction"] == "No").sum()),
        "high_risk": int((result_df["risk_level"] == "High").sum()),
        "medium_risk": int((result_df["risk_level"] == "Medium").sum()),
        "low_risk": int((result_df["risk_level"] == "Low").sum()),
        "output_file": output_path
    }

    return summary


if __name__ == "__main__":
    print(bulk_predict_dataset())