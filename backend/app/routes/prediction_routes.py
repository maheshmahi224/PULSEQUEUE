"""
backend/app/routes/prediction_routes.py
─────────────────────────────────────────
Standalone prediction endpoint — useful for testing the ML + RAG pipeline
without creating a full patient record.
"""

from fastapi import APIRouter
from app.models.patient_model import SymptomSubmission
from app.models.report_model import PredictionResult
from app.services.prediction_service import run_prediction
from app.services.triage_service import assign_triage_priority
from app.services.rag_service import generate_reasoning

router = APIRouter()


@router.post("/predict", response_model=PredictionResult)
async def predict_only(payload: SymptomSubmission):
    """
    Run the full prediction pipeline (ML + triage + RAG) without persisting
    to the database. Useful for prototyping and frontend development.
    """
    prediction = await run_prediction(payload)
    triage = await assign_triage_priority(payload, prediction)
    reasoning = await generate_reasoning(payload, prediction)

    return PredictionResult(
        patient_id=payload.patient_id or "preview",
        priority=triage["priority"],
        risk_score=triage["risk_score"],
        diseases=prediction["diseases"],
        reasoning=reasoning,
        confidence=prediction["confidence"],
        queue_position=0,
        estimated_wait=0,
    )
