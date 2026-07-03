from flask import request, jsonify
from database.db import get_db_connection, dict_cursor
from utils.auth_utils import hash_password, check_password, generate_token

def register():
    data = request.get_json()

    name = data.get("name")
    email = data.get("email")
    password = data.get("password")

    if not name or not email or not password:
        return jsonify({"message": "All fields are required"}), 400

    conn = get_db_connection()
    cur = dict_cursor(conn)

    cur.execute("SELECT * FROM users WHERE email = %s", (email,))
    existing_user = cur.fetchone()

    if existing_user:
        cur.close()
        conn.close()
        return jsonify({"message": "Email already registered"}), 409

    hashed = hash_password(password)

    cur.execute(
        """
        INSERT INTO users (name, email, password, role)
        VALUES (%s, %s, %s, %s)
        RETURNING id, name, email, role
        """,
        (name, email, hashed, "admin")
    )

    user = cur.fetchone()
    conn.commit()

    cur.close()
    conn.close()

    return jsonify({
        "message": "Registration successful",
        "user": user
    }), 201

def login():
    data = request.get_json()

    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"message": "Email and password are required"}), 400

    conn = get_db_connection()
    cur = dict_cursor(conn)

    cur.execute("SELECT * FROM users WHERE email = %s", (email,))
    user = cur.fetchone()

    cur.close()
    conn.close()

    if not user:
        return jsonify({"message": "Invalid email or password"}), 401

    if not check_password(password, user["password"]):
        return jsonify({"message": "Invalid email or password"}), 401

    token = generate_token(user["id"], user["email"], user["role"])

    return jsonify({
        "message": "Login successful",
        "token": token,
        "user": {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"],
            "role": user["role"]
        }
    }), 200