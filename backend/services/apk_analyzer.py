from androguard.misc import AnalyzeAPK

def analyze_apk(apk_path):
    try:
        a, d, dx = AnalyzeAPK(apk_path)

        permissions = a.get_permissions()
        package_name = a.get_package()
        app_name = a.get_app_name()
        activities = a.get_activities()

        return {
            "status": "success",
            "app_name": app_name,
            "package_name": package_name,
            "permissions": permissions,
            "activities": activities
        }

    except Exception as e:
        return {
            "status": "error",
            "message": str(e)
        }