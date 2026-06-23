from flask import Blueprint, request
from services.ai_service import model

chat_bp = Blueprint("chat", __name__)

@chat_bp.route("/chat", methods=["POST"])
def chat():

    data = request.json

    report = data["report"]
    question = data["question"]

    prompt = f"""
You are a cybersecurity malware analyst.

APK Analysis Report:

{report}

User Question:
{question}

Answer clearly and professionally.
"""

    response = model.generate_content(prompt)

    return {
        "answer": response.text
    }