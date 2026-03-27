"""
backend/app/models/queue_model.py
───────────────────────────────────
Pydantic models for queue state and responses.
"""

from datetime import datetime
from pydantic import BaseModel


class QueueEntry(BaseModel):
    patient_id: str
    name: str
    priority: str                  # "HIGH" | "MEDIUM" | "LOW"
    risk_score: float
    queue_position: int
    estimated_wait: int
    status: str
    doctor_override: bool = False
    symptoms: list[str] = []
    submitted_at: datetime | None = None


class QueueResponse(BaseModel):
    total: int
    high: int
    medium: int
    low: int
    entries: list[QueueEntry]
    last_updated: datetime


class AnalyticsResponse(BaseModel):
    total_patients: int
    high_risk: int
    medium_risk: int
    low_risk: int
    waiting: int
    emergency: int
    average_wait_minutes: float
    average_risk_score: float
    priority_distribution: dict[str, int]
    hourly_admissions: list[dict]      # [{hour: "8 AM", count: 5}, …]
