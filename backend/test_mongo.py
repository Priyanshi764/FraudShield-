from db import reports

reports.insert_one({
    "test": "mongodb working"
})

print("Data inserted successfully")