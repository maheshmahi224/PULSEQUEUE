"""
backend/app/models/report_model.py
────────────────────────────────────
Pydantic models for symptom reports and AI prediction responses.
"""

from pydantic import BaseModel, Field


class DiseaseResult(BaseModel):
    name: str
    probability: float = Field(..., ge=0, le=100)


class PredictionResult(BaseModel):
    """
    Response returned by POST /submit-symptoms.
    Contains ML disease prediction + triage priority + RAG-generated reasoning.
    """
    patient_id: str
    priority: str                        # "HIGH" | "MEDIUM" | "LOW"
    risk_score: float = Field(..., ge=0, le=100)
    diseases: list[DiseaseResult]
    reasoning: list[str]                 # RAG-generated clinical rationale
    confidence: float = Field(..., ge=0, le=100)
    queue_position: int
    estimated_wait: int                  # minutes
