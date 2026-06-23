from flask import Blueprint, request

from services.attack_story import generate_attack_story
from services.impact_estimator import estimate_impact
from services.response_advisor import generate_response
from services.compliance_checker import check_compliance

intel_bp = Blueprint(
    "intel",
    __name__
)

@intel_bp.route(
    "/intelligence",
    methods=["POST"]
)
def intelligence():

    report = request.json

    story = generate_attack_story(report)

    impact = estimate_impact(
        report["permissions"]
    )

    response_plan = generate_response(
        report["risk_score"]
    )

    compliance = check_compliance(
        report["permissions"]
    )

    return {
        "attack_story": story,
        "impact": impact,
        "response_plan": response_plan,
        "compliance": compliance
    }