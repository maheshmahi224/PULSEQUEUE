"""
backend/app/routes/patient_routes.py
──────────────────────────────────────
Patient-facing API endpoints.

POST /submit-symptoms   → receive symptom form, run prediction, assign queue position
GET  /patient/{id}      → fetch a patient's full profile
"""

from fastapi import APIRouter, Depends, HTTPException
from motor.motor_asyncio import AsyncIOMotorDatabase

from app.database.mongodb import get_db
from app.models.patient_model import SymptomSubmission, PatientResponse
from app.models.report_model import PredictionResult
from app.services.prediction_service import run_prediction
from app.services.triage_service import assign_triage_priority
from app.services.queue_service import assign_queue_position
from app.services.rag_service import generate_reasoning

router = APIRouter()


@router.post("/submit-symptoms", response_model=PredictionResult)
async def submit_symptoms(
    payload: SymptomSubmission,
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """
    1. Parse and validate the symptom form.
    2. Run ML disease prediction model.
    3. Compute risk score via triage service.
    4. Generate RAG-based clinical reasoning.
    5. Assign a queue position.
    6. Persist the patient record in MongoDB.
    7. Return the full prediction result.
    """
    # --- ML Prediction -------------------------------------------------------
    prediction = await run_prediction(payload)

    # --- Triage & Risk -------------------------------------------------------
    triage = await assign_triage_priority(payload, prediction)

    # --- RAG Reasoning -------------------------------------------------------
    reasoning = await generate_reasoning(payload, prediction)

    # --- Queue ---------------------------------------------------------------
    queue_info = await assign_queue_position(triage["priority"], triage["risk_score"], db)

    # --- Persist -------------------------------------------------------------
    patient_doc = {
        "patient_id": payload.patient_id or f"P-{queue_info['position']:04d}",
        "name": payload.name,
        "age": payload.age,
        "gender": payload.gender,
        "phone": payload.phone,
        "symptoms": payload.symptoms,
        "symptoms_text": payload.symptoms_text,
        "pain_level": payload.pain_level,
        "duration": payload.duration,
        "vitals": payload.vitals.model_dump(),
        "medical_history": payload.medical_history,
        "lifestyle": payload.lifestyle,
        "emergency_flags": payload.emergency_flags.model_dump(),
        "predictions": {
            "diseases": prediction["diseases"],
            "priority": triage["priority"],
            "reasoning": reasoning,
            "confidence": prediction["confidence"],
        },
        "queue_position": queue_info["position"],
        "estimated_wait": queue_info["estimated_wait"],
        "status": "emergency" if triage["priority"] == "HIGH" and payload.emergency_flags.chest_pain else "waiting",
        "risk_score": triage["risk_score"],
        "doctor_notes": [],
    }
    await db["patients"].insert_one(patient_doc)

    return PredictionResult(
        patient_id=patient_doc["patient_id"],
        priority=triage["priority"],
        risk_score=triage["risk_score"],
        diseases=[{"name": d["name"], "probability": d["probability"]} for d in prediction["diseases"]],
        reasoning=reasoning,
        confidence=prediction["confidence"],
        queue_position=queue_info["position"],
        estimated_wait=queue_info["estimated_wait"],
    )


@router.get("/patient/{patient_id}", response_model=PatientResponse)
async def get_patient(
    patient_id: str,
    db: AsyncIOMotorDatabase = Depends(get_db),
):
    """Fetch a patient's full record by ID."""
    doc = await db["patients"].find_one({"patient_id": patient_id})
    if not doc:
        raise HTTPException(status_code=404, detail=f"Patient {patient_id} not found.")
    doc["id"] = str(doc["_id"])
    return PatientResponse(**doc)
