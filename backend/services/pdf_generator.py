import os

from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer
)

from reportlab.lib.styles import getSampleStyleSheet

def generate_pdf(report):

    os.makedirs("reports", exist_ok=True)

    filename = f"reports/{report['app_name']}.pdf"

    doc = SimpleDocTemplate(filename)

    styles = getSampleStyleSheet()

    content = []

    content.append(
        Paragraph(
            "FraudShield AI Investigation Report",
            styles["Title"]
        )
    )

    content.append(Spacer(1,12))

    content.append(
        Paragraph(
            f"App Name: {report['app_name']}",
            styles["BodyText"]
        )
    )

    content.append(
        Paragraph(
            f"Package: {report['package_name']}",
            styles["BodyText"]
        )
    )

    content.append(
        Paragraph(
            f"Risk Score: {report['risk_score']}",
            styles["BodyText"]
        )
    )

    content.append(
        Paragraph(
            f"Risk Level: {report['risk_level']}",
            styles["BodyText"]
        )
    )

    content.append(Spacer(1,12))

    content.append(
        Paragraph(
            report["threat_analysis"],
            styles["BodyText"]
        )
    )

    doc.build(content)

    return filename