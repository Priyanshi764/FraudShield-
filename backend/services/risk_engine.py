def calculate_risk(permissions):

    score = 0

    risky_permissions = {
        "READ_SMS": 25,
        "RECEIVE_SMS": 20,
        "SEND_SMS": 20,
        "READ_CONTACTS": 15,
        "READ_PHONE_STATE": 10,
        "ACCESS_FINE_LOCATION": 10,
        "SYSTEM_ALERT_WINDOW": 25
    }

    reasons = []

    for permission in permissions:

        for risky, value in risky_permissions.items():

            if risky in permission:
                score += value
                reasons.append(permission)

    score = min(score, 100)

    if score >= 80:
        level = "Critical"
    elif score >= 60:
        level = "High"
    elif score >= 30:
        level = "Medium"
    else:
        level = "Low"

    return {
        "score": score,
        "level": level,
        "reasons": reasons
    }