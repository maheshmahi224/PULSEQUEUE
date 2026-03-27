"""
backend/app/services/queue_service.py
───────────────────────────────────────
Queue Management Service

Handles:
  - Assigning a queue position to a new patient
  - Recomputing positions after a doctor override
  - Dynamic wait-time estimation
"""

from datetime import datetime
from motor.motor_asyncio import AsyncIOMotorDatabase


PRIORITY_ORDER = {"HIGH": 0, "MEDIUM": 1, "LOW": 2}

# Average minutes per patient by priority level
BASE_WAIT_PER_PATIENT = {"HIGH": 3, "MEDIUM": 8, "LOW": 15}


async def assign_queue_position(
    priority: str,
    risk_score: float,
    db: AsyncIOMotorDatabase,
) -> dict:
    """
    Assigns a queue position and estimated wait to a new patient.

    Strategy:
      - Count existing active patients with equal or higher priority.
      - Position = that count + 1 (1-indexed).
      - Estimated wait accounts for patients ahead.
    """
    ahead_count = await db["patients"].count_documents(
        {
            "status": {"$ne": "completed"},
            "$or": [
                # All patients with strictly higher priority
                {"predictions.priority": {"$in": _priorities_above(priority)}},
                # Same priority but higher risk score
                {
                    "predictions.priority": priority,
                    "risk_score": {"$gt": risk_score},
                },
            ],
        }
    )

    position = ahead_count + 1
    estimated_wait = _estimate_wait(ahead_count, priority)

    return {"position": position, "estimated_wait": estimated_wait}


async def recompute_queue(db: AsyncIOMotorDatabase) -> None:
    """
    After any priority change, re-sort all active patients and write
    updated queue_position and estimated_wait back to MongoDB.
    """
    patients = await db["patients"].find(
        {"status": {"$ne": "completed"}},
        {"patient_id": 1, "predictions.priority": 1, "risk_score": 1},
    ).to_list(1000)

    patients.sort(
        key=lambda p: (
            PRIORITY_ORDER.get(p.get("predictions", {}).get("priority", "LOW"), 2),
            -p.get("risk_score", 0),
        )
    )

    bulk = []
    for i, p in enumerate(patients, start=1):
        priority = p.get("predictions", {}).get("priority", "LOW")
        wait = _estimate_wait(i - 1, priority)
        bulk.append(
            {
                "patient_id": p["patient_id"],
                "queue_position": i,
                "estimated_wait": wait,
            }
        )

    for entry in bulk:
        await db["patients"].update_one(
            {"patient_id": entry["patient_id"]},
            {"$set": {"queue_position": entry["queue_position"], "estimated_wait": entry["estimated_wait"]}},
        )


# ── Helpers ───────────────────────────────────────────────────────────────────

def _priorities_above(priority: str) -> list[str]:
    order = ["HIGH", "MEDIUM", "LOW"]
    idx = order.index(priority)
    return order[:idx]


def _estimate_wait(patients_ahead: int, own_priority: str) -> int:
    """Simple linear wait estimate per patient ahead."""
    per_patient = BASE_WAIT_PER_PATIENT.get(own_priority, 10)
    return patients_ahead * per_patient
