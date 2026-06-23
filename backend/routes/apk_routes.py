from flask import Blueprint, request
from services.threat_classifier import classify_threat
import os

from services.apk_analyzer import analyze_apk
from services.risk_engine import calculate_risk
from services.report_service import save_report
from db import reports
from flask import send_file
from services.pdf_generator import generate_pdf
from services.mitre_mapper import map_mitre

apk_bp = Blueprint("apk", __name__)

UPLOAD_FOLDER = "uploads"

os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@apk_bp.route("/upload", methods=["POST"])
def upload_apk():

    if "apk" not in request.files:
        return {"error": "No file uploaded"}, 400

    file = request.files["apk"]
    
    # Validate file type
    if not file.filename.endswith('.apk'):
        return {"error": "Only APK files are allowed"}, 400
    
    # Check file size (max 500MB)
    file.seek(0, 2)
    file_size = file.tell()
    file.seek(0)
    if file_size > 500 * 1024 * 1024:
        return {"error": "File size exceeds 500MB limit"}, 400

    path = os.path.join(UPLOAD_FOLDER, file.filename)

    file.save(path)

    analysis = analyze_apk(path)

    if analysis["status"] == "error":
        return analysis, 500

    risk = calculate_risk(
        analysis["permissions"]
    )
    threat = classify_threat(
        analysis["permissions"],
        risk["score"],
        analysis["activities"]
    )
    mitre_techniques = map_mitre(analysis["permissions"])
    report_data = {
        "app_name": analysis["app_name"],
        "package_name": analysis["package_name"],
        "risk_score": risk["score"],
        "risk_level": risk["level"],
        "threat_analysis": threat,
        "permissions": analysis["permissions"],
        "activities": analysis["activities"],
        "mitre_techniques": mitre_techniques
    }

    report_id = save_report(report_data)

    return {
        "app_name": analysis["app_name"],
        "package_name": analysis["package_name"],
        "permissions": analysis["permissions"],
        "activities": analysis["activities"],
        "risk_score": risk["score"],
        "risk_level": risk["level"],
        "risk_reasons": risk["reasons"],
        "threat_analysis": threat,
        "report_id": report_id,
        "mitre_techniques": mitre_techniques
    }
def get_reports():

    data = []

    for report in reports.find():

        report["_id"] = str(report["_id"])

        data.append(report)

    return data

@apk_bp.route("/reports", methods=["GET"])
def fetch_reports():
    """Fetch all APK analysis reports from database"""
    data = []
    for report in reports.find():
        report["_id"] = str(report["_id"])
        data.append(report)
    return {"reports": data}, 200

@apk_bp.route("/generate-pdf", methods=["POST"])
def generate_report():

    data = request.json

    pdf_file = generate_pdf(data)

    return send_file(
        pdf_file,
        as_attachment=True
    )