"""
backend/app/database/schemas.py
────────────────────────────────
Shared Pydantic schemas for MongoDB documents.
These are the "raw" DB shapes; API request/response models live in app/models/.
"""

from datetime import datetime
from typing import Annotated
from pydantic import BaseModel, Field
from bson import ObjectId


# ── ObjectId helper ───────────────────────────────────────────────────────────
class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError(f"Invalid ObjectId: {v}")
        return ObjectId(v)

    @classmethod
    def __get_pydantic_json_schema__(cls, field_schema):
        field_schema.update(type="string")


# ── Base ──────────────────────────────────────────────────────────────────────
class MongoBase(BaseModel):
    id: Annotated[PyObjectId, Field(default_factory=PyObjectId, alias="_id")]

    class Config:
        populate_by_name = True
        arbitrary_types_allowed = True
        json_encoders = {ObjectId: str}


# ── Doctor note sub-document ──────────────────────────────────────────────────
class DoctorNoteSchema(BaseModel):
    text: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    doctor: str


# ── Patient document ──────────────────────────────────────────────────────────
class PatientSchema(MongoBase):
    patient_id: str                    # e.g. "P-1001"
    name: str
    age: int
    gender: str
    phone: str
    symptoms: list[str]
    symptoms_text: str
    pain_level: int
    duration: str
    vitals: dict
    medical_history: list[str]
    lifestyle: dict
    emergency_flags: dict
    predictions: dict | None = None
    queue_position: int = 0
    estimated_wait: int = 0
    status: str = "waiting"
    risk_score: float = 0.0
    submitted_at: datetime = Field(default_factory=datetime.utcnow)
    doctor_notes: list[DoctorNoteSchema] = []


# ── Queue document ────────────────────────────────────────────────────────────
class QueueEntrySchema(MongoBase):
    patient_id: str
    priority: str                      # "HIGH" | "MEDIUM" | "LOW"
    risk_score: float
    queue_position: int
    estimated_wait: int
    status: str
    doctor_override: bool = False
    override_reason: str = ""
    updated_at: datetime = Field(default_factory=datetime.utcnow)
