from db import reports

def save_report(data):

    result = reports.insert_one(data)

    return str(result.inserted_id)