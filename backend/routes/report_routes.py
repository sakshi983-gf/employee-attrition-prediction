from flask import Blueprint
from controllers.report_controller import (
    get_report_summary,
    download_csv_report,
    download_pdf_report
)

report_bp = Blueprint("report", __name__)

report_bp.route("/summary", methods=["GET"])(get_report_summary)
report_bp.route("/download-csv", methods=["GET"])(download_csv_report)
report_bp.route("/download-pdf", methods=["GET"])(download_pdf_report)