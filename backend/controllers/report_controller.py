from flask import jsonify, send_file
from database.db import get_db_connection, dict_cursor
from reportlab.lib.pagesizes import A4
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
)
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.lib import colors
import os
import csv

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REPORTS_DIR = os.path.join(BASE_DIR, "reports")
os.makedirs(REPORTS_DIR, exist_ok=True)


def get_report_summary():
    conn = get_db_connection()
    cur = dict_cursor(conn)

    cur.execute("SELECT COUNT(*) AS total FROM employees")
    total = cur.fetchone()["total"]

    cur.execute("SELECT COUNT(*) AS count FROM employees WHERE risk_level='High'")
    high = cur.fetchone()["count"]

    cur.execute("SELECT COUNT(*) AS count FROM employees WHERE risk_level='Medium'")
    medium = cur.fetchone()["count"]

    cur.execute("SELECT COUNT(*) AS count FROM employees WHERE risk_level='Low'")
    low = cur.fetchone()["count"]

    cur.execute("SELECT COUNT(*) AS count FROM employees WHERE prediction='Yes'")
    predicted_yes = cur.fetchone()["count"]

    attrition_rate = round((predicted_yes / total) * 100, 2) if total > 0 else 0

    cur.execute("""
        SELECT department, COUNT(*) AS count
        FROM employees
        GROUP BY department
        ORDER BY count DESC
    """)
    department_summary = cur.fetchall()

    cur.execute("""
        SELECT employee_number, age, department, job_role, monthly_income,
               prediction, prediction_probability, risk_level
        FROM employees
        WHERE risk_level='High'
        ORDER BY prediction_probability DESC NULLS LAST
        LIMIT 10
    """)
    high_risk_employees = cur.fetchall()

    cur.close()
    conn.close()

    return jsonify({
        "total_employees": total,
        "high_risk": high,
        "medium_risk": medium,
        "low_risk": low,
        "predicted_yes": predicted_yes,
        "attrition_rate": attrition_rate,
        "department_summary": department_summary,
        "high_risk_employees": high_risk_employees
    }), 200


def download_csv_report():
    conn = get_db_connection()
    cur = dict_cursor(conn)

    cur.execute("""
        SELECT employee_number, age, department, job_role, monthly_income,
               prediction, prediction_probability, risk_level
        FROM employees
        ORDER BY employee_number ASC
    """)

    employees = cur.fetchall()

    cur.close()
    conn.close()

    file_path = os.path.join(REPORTS_DIR, "employee_attrition_report.csv")

    with open(file_path, "w", newline="", encoding="utf-8") as file:
        writer = csv.writer(file)

        writer.writerow([
            "Employee Number",
            "Age",
            "Department",
            "Job Role",
            "Monthly Income",
            "Prediction",
            "Probability",
            "Risk Level"
        ])

        for emp in employees:
            writer.writerow([
                emp["employee_number"],
                emp["age"],
                emp["department"],
                emp["job_role"],
                emp["monthly_income"],
                emp["prediction"],
                emp["prediction_probability"],
                emp["risk_level"]
            ])

    return send_file(file_path, as_attachment=True)


def download_pdf_report():
    conn = get_db_connection()
    cur = dict_cursor(conn)

    cur.execute("SELECT COUNT(*) AS total FROM employees")
    total = cur.fetchone()["total"]

    cur.execute("SELECT COUNT(*) AS count FROM employees WHERE risk_level='High'")
    high = cur.fetchone()["count"]

    cur.execute("SELECT COUNT(*) AS count FROM employees WHERE risk_level='Medium'")
    medium = cur.fetchone()["count"]

    cur.execute("SELECT COUNT(*) AS count FROM employees WHERE risk_level='Low'")
    low = cur.fetchone()["count"]

    cur.execute("SELECT COUNT(*) AS count FROM employees WHERE prediction='Yes'")
    predicted_yes = cur.fetchone()["count"]

    attrition_rate = round((predicted_yes / total) * 100, 2) if total > 0 else 0

    cur.execute("""
        SELECT department, COUNT(*) AS count
        FROM employees
        GROUP BY department
        ORDER BY count DESC
    """)
    department_summary = cur.fetchall()

    cur.execute("""
        SELECT employee_number, age, department, job_role,
               prediction_probability, risk_level
        FROM employees
        WHERE risk_level='High'
        ORDER BY prediction_probability DESC NULLS LAST
        LIMIT 10
    """)
    high_risk_employees = cur.fetchall()

    cur.close()
    conn.close()

    file_path = os.path.join(REPORTS_DIR, "employee_attrition_report.pdf")

    doc = SimpleDocTemplate(file_path, pagesize=A4)
    styles = getSampleStyleSheet()
    elements = []

    title = Paragraph("Employee Attrition Prediction Report", styles["Title"])
    elements.append(title)
    elements.append(Spacer(1, 16))

    elements.append(Paragraph("Executive Summary", styles["Heading2"]))
    elements.append(Paragraph(
        "This report summarizes employee attrition risk based on machine learning predictions and HR analytics.",
        styles["BodyText"]
    ))
    elements.append(Spacer(1, 12))

    summary_data = [
        ["Metric", "Value"],
        ["Total Employees", total],
        ["High Risk Employees", high],
        ["Medium Risk Employees", medium],
        ["Low Risk Employees", low],
        ["Predicted Attrition Count", predicted_yes],
        ["Overall Attrition Rate", f"{attrition_rate}%"],
    ]

    summary_table = Table(summary_data)
    summary_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#0f172a")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.grey),
        ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
        ("PADDING", (0, 0), (-1, -1), 8),
    ]))
    elements.append(summary_table)
    elements.append(Spacer(1, 18))

    elements.append(Paragraph("Department-wise Employee Distribution", styles["Heading2"]))
    dept_data = [["Department", "Employees"]]
    for row in department_summary:
        dept_data.append([row["department"], row["count"]])

    dept_table = Table(dept_data)
    dept_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#2563eb")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.grey),
        ("PADDING", (0, 0), (-1, -1), 8),
    ]))
    elements.append(dept_table)
    elements.append(Spacer(1, 18))

    elements.append(Paragraph("Top High-Risk Employees", styles["Heading2"]))
    high_data = [["Emp No", "Age", "Department", "Job Role", "Probability", "Risk"]]

    for emp in high_risk_employees:
        high_data.append([
            emp["employee_number"],
            emp["age"],
            emp["department"],
            emp["job_role"],
            f'{emp["prediction_probability"]}%',
            emp["risk_level"]
        ])

    high_table = Table(high_data, repeatRows=1)
    high_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#dc2626")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.grey),
        ("PADDING", (0, 0), (-1, -1), 6),
        ("FONTSIZE", (0, 0), (-1, -1), 8),
    ]))
    elements.append(high_table)
    elements.append(Spacer(1, 18))

    elements.append(Paragraph("Recommendations", styles["Heading2"]))
    elements.append(Paragraph(
        "Focus retention efforts on high-risk employees. Review workload, compensation, job satisfaction, and career growth opportunities. Departments with higher attrition risk should receive targeted HR interventions.",
        styles["BodyText"]
    ))

    doc.build(elements)

    return send_file(file_path, as_attachment=True)