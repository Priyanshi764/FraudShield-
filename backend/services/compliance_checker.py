def check_compliance(permissions):

    violations = []

    permissions = str(permissions)

    if "READ_SMS" in permissions:

        violations.append(
            "OTP Security Risk"
        )

    if "READ_CONTACTS" in permissions:

        violations.append(
            "Customer Data Privacy Risk"
        )

    if "INTERNET" in permissions:

        violations.append(
            "Potential Data Exfiltration"
        )

    return violations