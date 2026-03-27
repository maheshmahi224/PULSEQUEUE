"""
backend/app/utils/risk_calculator.py
──────────────────────────────────────
Risk Score Calculator

Produces a 0–100 composite risk score from vitals, emergency flags,
medical history, and ML confidence.  Used by triage_service.py.
"""


def calculate_risk_score(
    vitals,
    pain_level: int,
    emergency_flags,
    medical_history: list[str],
    prediction_confidence: float,
) -> float:
    """
    Weighted composite risk score (0–100).

    Weights (approximate):
        Emergency flags   : 40 pts max
        Vitals            : 30 pts max
        Pain / duration   : 15 pts max
        Medical history   : 10 pts max
        ML confidence     :  5 pts max
    """
    score = 0.0

    # ── Emergency flags (0–40) ────────────────────────────────────────────────
    if emergency_flags.chest_pain:          score += 15
    if emergency_flags.breathing_difficulty: score += 12
    if emergency_flags.loss_of_consciousness: score += 10
    if emergency_flags.sudden_weakness:      score += 8

    # ── Vitals (0–30) ─────────────────────────────────────────────────────────
    if vitals.bp_systolic > 180 or vitals.bp_systolic < 80:  score += 10
    elif vitals.bp_systolic > 160:                            score += 6
    elif vitals.bp_systolic > 140:                            score += 3

    if vitals.oxygen_level < 90:  score += 10
    elif vitals.oxygen_level < 94: score += 6
    elif vitals.oxygen_level < 97: score += 2

    if vitals.pulse > 130 or vitals.pulse < 50:  score += 6
    elif vitals.pulse > 100 or vitals.pulse < 60: score += 3

    if vitals.temperature > 103:    score += 4
    elif vitals.temperature > 101:  score += 2

    # ── Pain level (0–15) ─────────────────────────────────────────────────────
    score += min(pain_level * 1.5, 15)

    # ── Medical history (0–10) ────────────────────────────────────────────────
    HIGH_RISK_CONDITIONS = {"Heart Disease", "Diabetes", "Hypertension", "Kidney Disease"}
    matches = len(set(medical_history) & HIGH_RISK_CONDITIONS)
    score += min(matches * 3, 10)

    # ── ML confidence boost (0–5) ─────────────────────────────────────────────
    score += prediction_confidence * 0.05

    return min(round(score, 1), 100.0)
