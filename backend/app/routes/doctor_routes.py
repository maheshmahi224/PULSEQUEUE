"""
backend/app/routes/doctor_routes.py
─────────────────────────────────────
Doctor-facing API endpoints.

POST /doctor/update-priority  → override AI triage priority
POST /doctor/add-notes        → add a clinical note to a patient
GET  /analytics               → aggregate queue statistics
"""

from datetime import datetime
from fastapi import APIRouter, Depends, HTTPException
from motor.motor_asyncio import AsyncIOMotorDatabase

from app.database.mongodb import get_db
from app.models.doctor_model import PriorityUpdateRequest, AddNoteRequest, DoctorActionResponse
from app.models.queue_model import AnalyticsResponse
from app.services.queue_service import recompute_queue

router = APIRouter()


@router.post("/doctor/update-priority", response_model=DoctorActionResponse)
async def update_priority(
    req: PriorityUpdateRequest,
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """
    Doctor overrides the AI-assigned triage priority.
    Marks the record as doctor_override=True so the UI can display it.
    Triggers a queue recompute so positions are updated.
    """
    result = await db["patients"].update_one(
        {"patient_id": req.patient_id},
        {
            "$set": {
                "predictions.priority": req.priority,
                "doctor_override": True,
                "override_reason": req.reason,
            }
        },
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail=f"Patient {req.patient_id} not found.")

    await recompute_queue(db)

    return DoctorActionResponse(
        success=True,
        message=f"Priority updated to {req.priority}.",
        patient_id=req.patient_id,
    )


@router.post("/doctor/add-notes", response_model=DoctorActionResponse)
async def add_note(
    req: AddNoteRequest,
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """Append a clinical note to a patient's notes timeline."""
    note = {
        "text": req.note_text,
        "timestamp": datetime.utcnow().isoformat(),
        "doctor": req.doctor_name,
    }
    result = await db["patients"].update_one(
        {"patient_id": req.patient_id},
        {"$push": {"doctor_notes": note}},
    )
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail=f"Patient {req.patient_id} not found.")

    return DoctorActionResponse(
        success=True,
        message="Note added successfully.",
        patient_id=req.patient_id,
    )


@router.get("/analytics", response_model=AnalyticsResponse)
async def get_analytics(db: AsyncIOMotorDatabase = Depends(get_db)):
    """Return aggregate triage statistics for the doctor analytics dashboard."""
    patients = await db["patients"].find({}, {"predictions": 1, "status": 1, "risk_score": 1, "estimated_wait": 1}).to_list(1000)

    total = len(patients)
    if total == 0:
        return AnalyticsResponse(
            total_patients=0, high_risk=0, medium_risk=0, low_risk=0,
            waiting=0, emergency=0, average_wait_minutes=0.0, average_risk_score=0.0,
            priority_distribution={}, hourly_admissions=[],
        )

    high = sum(1 for p in patients if p.get("predictions", {}).get("priority") == "HIGH")
    med  = sum(1 for p in patients if p.get("predictions", {}).get("priority") == "MEDIUM")
    low  = sum(1 for p in patients if p.get("predictions", {}).get("priority") == "LOW")
    waiting   = sum(1 for p in patients if p.get("status") == "waiting")
    emergency = sum(1 for p in patients if p.get("status") == "emergency")
    avg_wait  = sum(p.get("estimated_wait", 0) for p in patients) / total
    avg_risk  = sum(p.get("risk_score", 0) for p in patients) / total

    return AnalyticsResponse(
        total_patients=total,
        high_risk=high, medium_risk=med, low_risk=low,
        waiting=waiting, emergency=emergency,
        average_wait_minutes=round(avg_wait, 1),
        average_risk_score=round(avg_risk, 1),
        priority_distribution={"HIGH": high, "MEDIUM": med, "LOW": low},
        hourly_admissions=[],   # TODO: aggregate from submitted_at timestamps
    )
