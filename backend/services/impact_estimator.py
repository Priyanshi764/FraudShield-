def estimate_impact(permissions):

    score = 0

    permissions = str(permissions)

    if "READ_SMS" in permissions:
        score += 40

    if "READ_CONTACTS" in permissions:
        score += 20

    if "INTERNET" in permissions:
        score += 30

    if score >= 80:
        return {
            "level":"Critical",
            "loss":"₹5,00,000+"
        }

    elif score >= 50:
        return {
            "level":"High",
            "loss":"₹1,00,000+"
        }

    return {
        "level":"Low",
        "loss":"₹10,000+"
    }