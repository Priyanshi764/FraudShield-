import os
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)

model = genai.GenerativeModel(
    "gemini-2.5-flash"
)

def generate_threat_report(
        permissions,
        risk_score,
        risk_level):

    prompt = f"""
You are a cybersecurity malware analyst.

Analyze the following APK findings.

Permissions:
{permissions}

Risk Score:
{risk_score}

Risk Level:
{risk_level}

Generate:

1. Executive Summary
2. Possible Threat Type
3. Why It Is Dangerous
4. Risk Assessment
5. Recommendations

Keep it professional.
"""

    response = model.generate_content(prompt)

    return response.text

def generate_attack_story(
        permissions,
        risk_score,
        risk_level):

    prompt = f"""
You are a cybersecurity investigator.

Permissions:
{permissions}

Risk Score:
{risk_score}

Risk Level:
{risk_level}

Create a realistic attack story.

Explain:

1. How user gets infected
2. What malware does
3. What data is stolen
4. How financial fraud happens

Write as a step-by-step narrative.
"""

    response = model.generate_content(prompt)

    return response.text

def generate_financial_impact(
        permissions,
        risk_score):

    prompt = f"""
You are a banking fraud analyst.

Permissions:
{permissions}

Risk Score:
{risk_score}

Estimate:

1. Customer Impact
2. Financial Loss Range
3. Severity
4. Affected Assets

Return in professional format.
"""

    response = model.generate_content(prompt)

    return response.text

def generate_response_plan(
        permissions,
        risk_score):

    prompt = f"""
You are a SOC incident responder.

Permissions:
{permissions}

Risk Score:
{risk_score}

Generate:

1. Immediate Actions
2. Customer Protection Measures
3. Bank Security Measures
4. Long-Term Recommendations

Return concise bullet points.
"""

    response = model.generate_content(prompt)

    return response.text