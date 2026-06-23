def map_mitre(permissions):

    techniques = []

    permissions_str = str(permissions)

    if "READ_SMS" in permissions_str:
        techniques.append({
            "id": "T1412",
            "name": "Capture SMS Messages"
        })

    if "READ_CONTACTS" in permissions_str:
        techniques.append({
            "id": "T1636",
            "name": "Access Contact List"
        })

    if "INTERNET" in permissions_str:
        techniques.append({
            "id": "T1437",
            "name": "Data Exfiltration"
        })

    return techniques