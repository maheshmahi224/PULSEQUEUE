"""
backend/app/models/doctor_model.py
────────────────────────────────────
Pydantic models for doctor-facing API actions.
"""

from pydantic import BaseModel
from typing import Literal


class PriorityUpdateRequest(BaseModel):
    """POST /doctor/update-priority"""
    patient_id: str
    priority: Literal["HIGH", "MEDIUM", "LOW"]
    reason: str = ""


class AddNoteRequest(BaseModel):
    """POST /doctor/add-notes"""
    patient_id: str
    note_text: str
    doctor_name: str


class DoctorActionResponse(BaseModel):
    success: bool
    message: str
    patient_id: str
