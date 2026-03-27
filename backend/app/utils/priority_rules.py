"""
backend/app/utils/priority_rules.py
─────────────────────────────────────
Priority Rules Engine

Translates a numeric risk score and clinical flags into a final triage
priority ("HIGH" | "MEDIUM" | "LOW").

The rules below encode WHO emergency triage guidelines adapted for
AI-assisted digital triage.
"""

# Diseases that always require HIGH priority regardless of vitals
ALWAYS_HIGH_DISEASES = {
    "Myocardial Infarction",
    "Pulmonary Embolism",
    "Subarachnoid Haemorrhage",
    "Sepsis",
    "Cauda Equina Syndrome",
    "Aortic Dissection",
}

# Diseases that map to MEDIUM when no emergency flag is present
MEDIUM_DISEASES = {
    "Appendicitis",
    "Lumbar Disc Herniation",
    "Spinal Stenosis",
    "Hypertensive Crisis",
    "TIA",
    "Renal Calculi",
}


def apply_priority_rules(
    risk_score: float,
    emergency_flags,
    top_disease: str,
    vitals,
) -> str:
    """
    Returns "HIGH", "MEDIUM", or "LOW".

    Hierarchy:
      1. Any immediately life-threatening emergency flag → HIGH
      2. Critical vitals threshold → HIGH
      3. High risk score (≥ 70) → HIGH
      4. Always-HIGH disease → HIGH
      5. Moderate risk score (40–70) or MEDIUM disease → MEDIUM
      6. Otherwise → LOW
    """
    # Rule 1: life-threatening flags
    if (
        emergency_flags.chest_pain
        or emergency_flags.loss_of_consciousness
        or emergency_flags.breathing_difficulty
    ):
        return "HIGH"

    # Rule 2: critical vitals
    if (
        vitals.oxygen_level < 90
        or vitals.bp_systolic > 190
        or vitals.bp_systolic < 70
        or vitals.pulse > 140
        or vitals.pulse < 40
        or vitals.temperature > 104
    ):
        return "HIGH"

    # Rule 3: risk score
    if risk_score >= 70:
        return "HIGH"

    # Rule 4: disease-specific always-HIGH
    if top_disease in ALWAYS_HIGH_DISEASES:
        return "HIGH"

    # Rule 5: moderate
    if risk_score >= 40 or top_disease in MEDIUM_DISEASES:
        return "MEDIUM"
    if emergency_flags.sudden_weakness:
        return "MEDIUM"

    return "LOW"
