from flask import Blueprint
from controllers.employee_controller import (
    add_employee,
    get_employees,
    get_employee_by_id,
    update_employee,
    delete_employee,
    get_dataset_predictions
)

employee_bp = Blueprint("employee", __name__)

employee_bp.route("/", methods=["POST"])(add_employee)
employee_bp.route("/", methods=["GET"])(get_employees)

employee_bp.route("/dataset", methods=["GET"])(get_dataset_predictions)

employee_bp.route("/<int:employee_id>", methods=["GET"])(get_employee_by_id)
employee_bp.route("/<int:employee_id>", methods=["PUT"])(update_employee)
employee_bp.route("/<int:employee_id>", methods=["DELETE"])(delete_employee)