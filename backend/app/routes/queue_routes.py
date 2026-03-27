"""
backend/app/routes/queue_routes.py
────────────────────────────────────
Queue management endpoint.

GET /queue  → return the live, sorted triage queue
"""

from datetime import datetime
from fastapi import APIRouter, Depends
from motor.motor_asyncio import AsyncIOMotorDatabase

from app.database.mongodb import get_db
from app.models.queue_model import QueueResponse, QueueEntry

router = APIRouter()


@router.get("/queue", response_model=QueueResponse)
async def get_queue(db: AsyncIOMotorDatabase = Depends(get_db)):
    """
    Returns all active (non-completed) patients sorted by:
      1. Priority  (HIGH → MEDIUM → LOW)
      2. Risk score (descending)
      3. Queue position (ascending)
    """
    PRIORITY_ORDER = {"HIGH": 0, "MEDIUM": 1, "LOW": 2}

    cursor = db["patients"].find(
        {"status": {"$ne": "completed"}},
        {
            "patient_id": 1, "name": 1, "symptoms": 1,
            "predictions.priority": 1, "risk_score": 1,
            "queue_position": 1, "estimated_wait": 1,
            "status": 1, "doctor_override": 1, "submitted_at": 1,
        },
    )
    patients = await cursor.to_list(500)

    patients.sort(
        key=lambda p: (
            PRIORITY_ORDER.get(p.get("predictions", {}).get("priority", "LOW"), 2),
            -p.get("risk_score", 0),
            p.get("queue_position", 999),
        )
    )

    entries = [
        QueueEntry(
            patient_id=p["patient_id"],
            name=p.get("name", "Unknown"),
            priority=p.get("predictions", {}).get("priority", "LOW"),
            risk_score=p.get("risk_score", 0),
            queue_position=p.get("queue_position", 0),
            estimated_wait=p.get("estimated_wait", 0),
            status=p.get("status", "waiting"),
            doctor_override=p.get("doctor_override", False),
            symptoms=p.get("symptoms", []),
            submitted_at=p.get("submitted_at"),
        )
        for p in patients
    ]

    high = sum(1 for e in entries if e.priority == "HIGH")
    med  = sum(1 for e in entries if e.priority == "MEDIUM")
    low  = sum(1 for e in entries if e.priority == "LOW")

    return QueueResponse(
        total=len(entries),
        high=high, medium=med, low=low,
        entries=entries,
        last_updated=datetime.utcnow(),
    )
