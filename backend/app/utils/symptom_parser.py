"""
backend/app/utils/symptom_parser.py
─────────────────────────────────────
Symptom → Disease Mapping (heuristic fallback)

Used by prediction_service.py when the ML model pkl is unavailable.
Provides a lightweight rule-based disease probability mapping.
"""

SYMPTOM_DISEASE_MAP: dict[str, list[tuple[str, float]]] = {
    "Chest Pain":          [("Myocardial Infarction", 55), ("Angina Pectoris", 25), ("Pulmonary Embolism", 12)],
    "Shortness of Breath": [("COPD Exacerbation", 40), ("Pulmonary Embolism", 30), ("Heart Failure", 20)],
    "Severe Headache":     [("Hypertensive Crisis", 45), ("Migraine", 35), ("Subarachnoid Haemorrhage", 15)],
    "Headache":            [("Migraine", 55), ("Tension Headache", 30), ("Hypertensive Headache", 10)],
    "Abdominal Pain":      [("Appendicitis", 35), ("Gastroenteritis", 30), ("Renal Colic", 20)],
    "Fever":               [("Bacterial Infection", 45), ("Viral Illness", 35), ("Sepsis", 15)],
    "Dizziness":           [("Vertigo", 40), ("Anaemia", 25), ("Hypotension", 20)],
    "Nausea":              [("Gastroenteritis", 50), ("Migraine", 20), ("Hepatitis", 15)],
    "Back Pain":           [("Lumbar Disc Herniation", 45), ("Spinal Stenosis", 25), ("Renal Calculi", 15)],
    "Numbness":            [("Peripheral Neuropathy", 40), ("TIA", 30), ("Multiple Sclerosis", 15)],
    "Sore Throat":         [("Viral Pharyngitis", 55), ("Strep Throat", 30), ("Tonsillitis", 10)],
    "Cough":               [("Upper Respiratory Infection", 50), ("Asthma", 25), ("Bronchitis", 15)],
    "Skin Rash":           [("Contact Dermatitis", 50), ("Allergic Reaction", 30), ("Eczema", 15)],
    "Fatigue":             [("Anaemia", 35), ("Hypothyroidism", 30), ("Depression", 20)],
    "Blurred Vision":      [("Hypertensive Retinopathy", 40), ("Diabetic Retinopathy", 30), ("Glaucoma", 20)],
}

DEFAULT = [("Undifferentiated Illness", 50), ("Viral Syndrome", 30), ("Dehydration", 15)]


def map_symptoms_to_diseases(symptoms: list[str]) -> list[dict]:
    """
    Aggregate disease candidates across all reported symptoms.
    Returns a list sorted by probability (descending).
    """
    tally: dict[str, float] = {}

    for symptom in symptoms:
        candidates = SYMPTOM_DISEASE_MAP.get(symptom, DEFAULT)
        for disease, prob in candidates:
            tally[disease] = tally.get(disease, 0) + prob

    if not tally:
        tally = {d: p for d, p in DEFAULT}

    # Normalise to top 5
    total = sum(tally.values())
    sorted_diseases = sorted(tally.items(), key=lambda x: -x[1])[:5]
    return [
        {"name": name, "probability": round(min(prob / total * 100, 99), 1)}
        for name, prob in sorted_diseases
    ]
