"""
backend/app/services/triage_service.py
────────────────────────────────────────
Triage Engine

Converts raw ML output + patient vitals into a final priority classification
and numeric risk score.  The triage engine is the single source of truth for
priority assignment; the doctor can override it via /doctor/update-priority.
"""

from app.utils.risk_calculator import calculate_risk_score
from app.utils.priority_rules import apply_priority_rules


async def assign_triage_priority(payload, prediction: dict) -> dict:
    """
    Returns:
        {
            "priority": "HIGH" | "MEDIUM" | "LOW",
            "risk_score": float,          # 0–100
        }
    """
    # 1. Calculate numeric risk score
    risk_score = calculate_risk_score(
        vitals=payload.vitals,
        pain_level=payload.pain_level,
        emergency_flags=payload.emergency_flags,
        medical_history=payload.medical_history,
        prediction_confidence=prediction.get("confidence", 0),
    )

    # 2. Apply rule-based priority logic (incorporates risk score + top disease)
    top_disease = prediction["diseases"][0]["name"] if prediction["diseases"] else ""
    priority = apply_priority_rules(
        risk_score=risk_score,
        emergency_flags=payload.emergency_flags,
        top_disease=top_disease,
        vitals=payload.vitals,
    )

    return {"priority": priority, "risk_score": round(risk_score, 1)}
