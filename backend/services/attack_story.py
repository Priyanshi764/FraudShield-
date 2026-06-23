from services.ai_service import model

def generate_attack_story(report):

    prompt = f"""
You are a banking malware analyst.

Create an attack story based on:

{report}

Explain:

1. How customer gets infected
2. What malware does
3. What data is stolen
4. How fraud occurs

Write professionally.
"""

    response = model.generate_content(prompt)

    return response.text