import google.generativeai as genai

model = genai.GenerativeModel("gemini-2.5-flash")

def classify_threat(permissions, risk_score, activities):

    prompt = f"""
You are an expert Android malware analyst.

Analyze the APK details below:

Permissions:
{permissions}

Risk Score:
{risk_score}

Activities:
{activities}

Classify this APK.

Return ONLY in this format:

Threat Type:
Confidence:
Reason:
Potential Impact:
"""

    response = model.generate_content(prompt)

    return response.text