"""
backend/app/services/prediction_service.py
────────────────────────────────────────────
ML Disease Prediction Engine

Loads the trained scikit-learn model from disk and runs inference on
the symptom/vitals payload.  Falls back to a rule-based heuristic when
the model file is not present (development mode).
"""

import pickle
import asyncio
from pathlib import Path
from functools import lru_cache

from app.config import get_settings

settings = get_settings()


# ── Model loader ──────────────────────────────────────────────────────────────
@lru_cache(maxsize=1)
def _load_model():
    path = Path(settings.MODEL_PATH)
    if path.exists():
        with open(path, "rb") as f:
            return pickle.load(f)
    return None  # fallback: rule-based heuristic


# ── Feature extraction ────────────────────────────────────────────────────────
def _build_feature_vector(payload) -> list[float]:
    """
    Converts the SymptomSubmission into a flat numeric feature vector
    compatible with the sklearn model's expected input shape.
    """
    v = payload.vitals
    ef = payload.emergency_flags
    return [
        payload.age,
        payload.pain_level,
        v.bp_systolic, v.bp_diastolic,
        v.blood_sugar, v.temperature,
        v.pulse, v.oxygen_level,
        int(ef.chest_pain), int(ef.breathing_difficulty),
        int(ef.loss_of_consciousness), int(ef.sudden_weakness),
        int("Diabetes" in payload.medical_history),
        int("Hypertension" in payload.medical_history),
        int("Heart Disease" in payload.medical_history),
        int(payload.lifestyle.get("smoking", False)),
        int(payload.lifestyle.get("alcohol", False)),
        len(payload.symptoms),
    ]


# ── Heuristic fallback ────────────────────────────────────────────────────────
def _heuristic_predict(payload) -> dict:
    """
    Simple rule-based prediction used when the pkl model is unavailable.
    Returns the same dict shape as the real model branch.
    """
    from app.utils.symptom_parser import map_symptoms_to_diseases
    diseases = map_symptoms_to_diseases(payload.symptoms)
    return {
        "diseases": diseases,
        "confidence": 65.0,
    }


# ── Public interface ──────────────────────────────────────────────────────────
async def run_prediction(payload) -> dict:
    """
    Run disease prediction.

    Returns:
        {
            "diseases": [{"name": str, "probability": float}, ...],
            "confidence": float,
        }
    """
    model = _load_model()

    if model is not None:
        # Run blocking pickle inference in thread pool
        features = _build_feature_vector(payload)
        loop = asyncio.get_event_loop()
        result = await loop.run_in_executor(None, model.predict_proba, [features])
        classes = model.classes_
        probs = result[0]
        diseases = sorted(
            [{"name": cls, "probability": round(p * 100, 1)} for cls, p in zip(classes, probs)],
            key=lambda x: -x["probability"],
        )[:5]
        confidence = round(float(max(probs)) * 100, 1)
        return {"diseases": diseases, "confidence": confidence}

    # Fallback
    return _heuristic_predict(payload)
