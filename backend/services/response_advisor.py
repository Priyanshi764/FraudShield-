def generate_response(risk_score):

    if risk_score >= 80:

        return [
            "Block APK hash",
            "Alert customers",
            "Freeze suspicious transactions",
            "Reset sessions",
            "Escalate to SOC"
        ]

    elif risk_score >= 60:

        return [
            "Monitor activity",
            "Alert users",
            "Review logs"
        ]

    return [
        "Continue monitoring"
    ]