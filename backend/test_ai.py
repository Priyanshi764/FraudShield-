from services.ai_service import generate_threat_report

report = generate_threat_report(
    permissions=[
        "READ_SMS",
        "INTERNET",
        "READ_CONTACTS"
    ],
    risk_score=85,
    risk_level="Critical"
)

print(report)