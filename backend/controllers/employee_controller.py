from flask import request, jsonify
from database.db import get_db_connection, dict_cursor
from models.employee_model import EMPLOYEE_FIELDS

def add_employee():
    data = request.get_json()

    values = [data.get(field) for field in EMPLOYEE_FIELDS]

    conn = get_db_connection()
    cur = dict_cursor(conn)

    columns = ", ".join(EMPLOYEE_FIELDS)
    placeholders = ", ".join(["%s"] * len(EMPLOYEE_FIELDS))

    query = f"""
        INSERT INTO employees ({columns})
        VALUES ({placeholders})
        RETURNING *
    """

    cur.execute(query, values)
    employee = cur.fetchone()
    conn.commit()

    cur.close()
    conn.close()

    return jsonify({
        "message": "Employee added successfully",
        "employee": employee
    }), 201


def get_employees():
    search = request.args.get("search", "")
    department = request.args.get("department", "")
    job_role = request.args.get("job_role", "")

    conn = get_db_connection()
    cur = dict_cursor(conn)

    query = "SELECT * FROM employees WHERE 1=1"
    values = []

    if search:
        query += """
        AND (
            CAST(employee_number AS TEXT) ILIKE %s
            OR gender ILIKE %s
            OR department ILIKE %s
            OR job_role ILIKE %s
        )
        """
        values.extend([f"%{search}%"] * 4)

    if department:
        query += " AND department ILIKE %s"
        values.append(f"%{department}%")

    if job_role:
        query += " AND job_role ILIKE %s"
        values.append(f"%{job_role}%")

    query += " ORDER BY id DESC"

    cur.execute(query, values)
    employees = cur.fetchall()

    cur.close()
    conn.close()

    return jsonify(employees), 200


def get_employee_by_id(employee_id):
    conn = get_db_connection()
    cur = dict_cursor(conn)

    cur.execute("SELECT * FROM employees WHERE id = %s", (employee_id,))
    employee = cur.fetchone()

    cur.close()
    conn.close()

    if not employee:
        return jsonify({"message": "Employee not found"}), 404

    return jsonify(employee), 200


def update_employee(employee_id):
    data = request.get_json()

    values = [data.get(field) for field in EMPLOYEE_FIELDS]
    set_clause = ", ".join([f"{field} = %s" for field in EMPLOYEE_FIELDS])
    values.append(employee_id)

    conn = get_db_connection()
    cur = dict_cursor(conn)

    query = f"""
        UPDATE employees
        SET {set_clause}
        WHERE id = %s
        RETURNING *
    """

    cur.execute(query, values)
    employee = cur.fetchone()
    conn.commit()

    cur.close()
    conn.close()

    if not employee:
        return jsonify({"message": "Employee not found"}), 404

    return jsonify({
        "message": "Employee updated successfully",
        "employee": employee
    }), 200


def delete_employee(employee_id):
    conn = get_db_connection()
    cur = dict_cursor(conn)

    cur.execute("DELETE FROM employees WHERE id = %s RETURNING *", (employee_id,))
    employee = cur.fetchone()
    conn.commit()

    cur.close()
    conn.close()

    if not employee:
        return jsonify({"message": "Employee not found"}), 404

    return jsonify({"message": "Employee deleted successfully"}), 200
def get_dataset_predictions():
    conn = get_db_connection()
    cur = dict_cursor(conn)

    cur.execute("""
        SELECT 
            id,
            employee_number,
            age,
            department,
            job_role,
            monthly_income,
            predicted_attrition,
            probability,
            risk_level,
            created_at
        FROM dataset_predictions
        ORDER BY employee_number ASC
    """)

    rows = cur.fetchall()

    cur.close()
    conn.close()

    return jsonify(rows), 200