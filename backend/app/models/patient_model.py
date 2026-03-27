"""
backend/app/models/patient_model.py
─────────────────────────────────────
Pydantic request / response models for patient-facing API endpoints.
"""

from datetime import datetime
from pydantic import BaseModel, Field


# ── Vitals ────────────────────────────────────────────────────────────────────
class Vitals(BaseModel):
    bp_systolic: int = Field(..., ge=50, le=260, description="Systolic blood pressure (mmHg)")
    bp_diastolic: int = Field(..., ge=30, le=160, description="Diastolic blood pressure (mmHg)")
    blood_sugar: float = Field(..., ge=40, le=600, description="Blood glucose (mg/dL)")
    temperature: float = Field(..., ge=95.0, le=108.0, description="Body temperature (°F)")
    pulse: int = Field(..., ge=30, le=250, description="Heart rate (bpm)")
    oxygen_level: int = Field(..., ge=70, le=100, description="SpO2 (%)")


# ── Emergency flags ───────────────────────────────────────────────────────────
class EmergencyFlags(BaseModel):
    chest_pain: bool = False
    breathing_difficulty: bool = False
    loss_of_consciousness: bool = False
    sudden_weakness: bool = False


# ── Symptom submission (input) ────────────────────────────────────────────────
class SymptomSubmission(BaseModel):
    patient_id: str | None = None
    name: str
    age: int = Field(..., ge=0, le=120)
    gender: str
    phone: str
    symptoms: list[str]
    symptoms_text: str
    pain_level: int = Field(..., ge=1, le=10)
    duration: str
    vitals: Vitals
    medical_history: list[str] = []
    lifestyle: dict[str, bool] = {}
    emergency_flags: EmergencyFlags = EmergencyFlags()


# ── Doctor note ───────────────────────────────────────────────────────────────
class DoctorNote(BaseModel):
    text: str
    timestamp: datetime
    doctor: str


# ── Patient profile (response) ────────────────────────────────────────────────
class PatientResponse(BaseModel):
    id: str
    name: str
    age: int
    gender: str
    phone: str
    symptoms: list[str]
    symptoms_text: str
    pain_level: int
    duration: str
    vitals: Vitals
    medical_history: list[str]
    lifestyle: dict
    emergency_flags: EmergencyFlags
    predictions: dict | None = None
    queue_position: int
    estimated_wait: int
    status: str
    risk_score: float
    submitted_at: datetime
    doctor_notes: list[DoctorNote] = []
