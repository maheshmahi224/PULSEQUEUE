"""
Seed 8 realistic patient records directly into MongoDB for demo/testing.
Run from: backend/
    python tmp_seed_patients.py
"""
import asyncio
import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
from datetime import datetime, timedelta
import random

load_dotenv()

PATIENTS = [
    {
        "patient_id": "P-0001",
        "name": "Arjun Mehta",
        "age": 58, "gender": "Male", "phone": "+91 98765 43210",
        "symptoms": ["Chest Pain", "Shortness of Breath", "Dizziness"],
        "symptoms_text": "I have severe chest pain radiating to my left arm and I cannot breathe properly.",
        "pain_level": 9, "duration": "Today",
        "vitals": {"bp_systolic": 165, "bp_diastolic": 105, "blood_sugar": 180, "temperature": 98.4, "pulse": 110, "oxygen_level": 93},
        "medical_history": ["Hypertension", "Diabetes"],
        "lifestyle": {"smoking": True, "alcohol": False},
        "emergency_flags": {"chest_pain": True, "breathing_difficulty": True, "loss_of_consciousness": False, "sudden_weakness": False},
        "predictions": {"priority": "HIGH", "diseases": [{"name": "Acute MI", "probability": 0.87}], "confidence": 0.87, "reasoning": "Critical vitals with chest pain + ST changes risk."},
        "risk_score": 92,
        "queue_position": 1,
        "estimated_wait": 0,
        "status": "emergency",
        "doctor_notes": [{"text": "Flagged for immediate cardiology consult.", "doctor": "Dr. Mahesh", "timestamp": datetime.utcnow().isoformat()}],
        "submitted_at": datetime.utcnow() - timedelta(minutes=5),
    },
    {
        "patient_id": "P-0002",
        "name": "Priya Sharma",
        "age": 34, "gender": "Female", "phone": "+91 91234 56789",
        "symptoms": ["Fever", "Cough", "Fatigue", "Sore Throat"],
        "symptoms_text": "High fever for 3 days, persistent cough and very tired.",
        "pain_level": 5, "duration": "2-3 days",
        "vitals": {"bp_systolic": 118, "bp_diastolic": 76, "blood_sugar": 95, "temperature": 103.2, "pulse": 98, "oxygen_level": 96},
        "medical_history": ["Asthma"],
        "lifestyle": {"smoking": False, "alcohol": False},
        "emergency_flags": {"chest_pain": False, "breathing_difficulty": False, "loss_of_consciousness": False, "sudden_weakness": False},
        "predictions": {"priority": "MEDIUM", "diseases": [{"name": "Viral Infection", "probability": 0.74}], "confidence": 0.74, "reasoning": "High fever with respiratory symptoms. Monitor oxygen saturation."},
        "risk_score": 55,
        "queue_position": 2,
        "estimated_wait": 15,
        "status": "waiting",
        "doctor_notes": [],
        "submitted_at": datetime.utcnow() - timedelta(minutes=12),
    },
    {
        "patient_id": "P-0003",
        "name": "Ravi Kumar",
        "age": 72, "gender": "Male", "phone": "+91 99887 76655",
        "symptoms": ["Sudden Weakness", "Numbness", "Blurred Vision", "Headache"],
        "symptoms_text": "Sudden weakness in right arm and face, vision blurred, severe headache.",
        "pain_level": 8, "duration": "Today",
        "vitals": {"bp_systolic": 180, "bp_diastolic": 115, "blood_sugar": 220, "temperature": 98.8, "pulse": 88, "oxygen_level": 97},
        "medical_history": ["Hypertension", "Diabetes", "Heart Disease"],
        "lifestyle": {"smoking": True, "alcohol": True},
        "emergency_flags": {"chest_pain": False, "breathing_difficulty": False, "loss_of_consciousness": False, "sudden_weakness": True},
        "predictions": {"priority": "HIGH", "diseases": [{"name": "Ischemic Stroke", "probability": 0.82}], "confidence": 0.82, "reasoning": "FAST criteria met. Hypertensive urgency with focal neuro deficits."},
        "risk_score": 88,
        "queue_position": 3,
        "estimated_wait": 5,
        "status": "emergency",
        "doctor_notes": [],
        "submitted_at": datetime.utcnow() - timedelta(minutes=3),
    },
    {
        "patient_id": "P-0004",
        "name": "Sneha Patel",
        "age": 28, "gender": "Female", "phone": "+91 90000 11122",
        "symptoms": ["Abdominal Pain", "Nausea", "Fever"],
        "symptoms_text": "Sharp pain in lower right abdomen since yesterday, nausea and mild fever.",
        "pain_level": 7, "duration": "2-3 days",
        "vitals": {"bp_systolic": 122, "bp_diastolic": 80, "blood_sugar": 88, "temperature": 101.5, "pulse": 95, "oxygen_level": 98},
        "medical_history": [],
        "lifestyle": {"smoking": False, "alcohol": False},
        "emergency_flags": {"chest_pain": False, "breathing_difficulty": False, "loss_of_consciousness": False, "sudden_weakness": False},
        "predictions": {"priority": "HIGH", "diseases": [{"name": "Appendicitis", "probability": 0.79}], "confidence": 0.79, "reasoning": "McBurney point tenderness with low-grade fever. Surgical consult needed."},
        "risk_score": 76,
        "queue_position": 4,
        "estimated_wait": 10,
        "status": "waiting",
        "doctor_notes": [],
        "submitted_at": datetime.utcnow() - timedelta(minutes=20),
    },
    {
        "patient_id": "P-0005",
        "name": "Ahmed Al-Farsi",
        "age": 45, "gender": "Male", "phone": "+971 50 123 4567",
        "symptoms": ["Back Pain", "Joint Pain", "Fatigue"],
        "symptoms_text": "Chronic lower back pain flaring up, very fatigued and joints aching.",
        "pain_level": 6, "duration": "1 week",
        "vitals": {"bp_systolic": 135, "bp_diastolic": 88, "blood_sugar": 130, "temperature": 98.6, "pulse": 78, "oxygen_level": 99},
        "medical_history": ["Diabetes"],
        "lifestyle": {"smoking": False, "alcohol": False},
        "emergency_flags": {"chest_pain": False, "breathing_difficulty": False, "loss_of_consciousness": False, "sudden_weakness": False},
        "predictions": {"priority": "LOW", "diseases": [{"name": "Musculoskeletal Disorder", "probability": 0.68}], "confidence": 0.68, "reasoning": "Chronic pain pattern. Refer to physiotherapy. Monitor glucose."},
        "risk_score": 32,
        "queue_position": 5,
        "estimated_wait": 45,
        "status": "waiting",
        "doctor_notes": [],
        "submitted_at": datetime.utcnow() - timedelta(minutes=35),
    },
    {
        "patient_id": "P-0006",
        "name": "Maria Gonzalez",
        "age": 62, "gender": "Female", "phone": "+1 555-222-3344",
        "symptoms": ["Headache", "Dizziness", "Nausea"],
        "symptoms_text": "Severe migraine with dizziness and nausea since this morning.",
        "pain_level": 7, "duration": "Today",
        "vitals": {"bp_systolic": 145, "bp_diastolic": 92, "blood_sugar": 105, "temperature": 98.2, "pulse": 82, "oxygen_level": 98},
        "medical_history": ["Hypertension"],
        "lifestyle": {"smoking": False, "alcohol": False},
        "emergency_flags": {"chest_pain": False, "breathing_difficulty": False, "loss_of_consciousness": False, "sudden_weakness": False},
        "predictions": {"priority": "MEDIUM", "diseases": [{"name": "Hypertensive Headache", "probability": 0.71}], "confidence": 0.71, "reasoning": "Elevated BP with cephalgia. Rule out hypertensive urgency."},
        "risk_score": 58,
        "queue_position": 6,
        "estimated_wait": 25,
        "status": "waiting",
        "doctor_notes": [],
        "submitted_at": datetime.utcnow() - timedelta(minutes=18),
    },
    {
        "patient_id": "P-0007",
        "name": "Li Wei",
        "age": 40, "gender": "Male", "phone": "+86 138 0013 8000",
        "symptoms": ["Skin Rash", "Joint Pain", "Fatigue"],
        "symptoms_text": "Red rash spreading across my arms and joints swollen and painful.",
        "pain_level": 5, "duration": "1 week",
        "vitals": {"bp_systolic": 120, "bp_diastolic": 78, "blood_sugar": 92, "temperature": 99.4, "pulse": 88, "oxygen_level": 98},
        "medical_history": [],
        "lifestyle": {"smoking": False, "alcohol": False},
        "emergency_flags": {"chest_pain": False, "breathing_difficulty": False, "loss_of_consciousness": False, "sudden_weakness": False},
        "predictions": {"priority": "MEDIUM", "diseases": [{"name": "Systemic Lupus", "probability": 0.61}], "confidence": 0.61, "reasoning": "Butterfly rash pattern with polyarthralgia. Order ANA panel."},
        "risk_score": 48,
        "queue_position": 7,
        "estimated_wait": 30,
        "status": "waiting",
        "doctor_notes": [],
        "submitted_at": datetime.utcnow() - timedelta(minutes=42),
    },
    {
        "patient_id": "P-0008",
        "name": "Fatima Noor",
        "age": 25, "gender": "Female", "phone": "+92 300 1234567",
        "symptoms": ["Cough", "Sore Throat", "Headache"],
        "symptoms_text": "Mild cold, sore throat, and headache since 2 days.",
        "pain_level": 3, "duration": "2-3 days",
        "vitals": {"bp_systolic": 110, "bp_diastolic": 70, "blood_sugar": 87, "temperature": 99.8, "pulse": 76, "oxygen_level": 99},
        "medical_history": [],
        "lifestyle": {"smoking": False, "alcohol": False},
        "emergency_flags": {"chest_pain": False, "breathing_difficulty": False, "loss_of_consciousness": False, "sudden_weakness": False},
        "predictions": {"priority": "LOW", "diseases": [{"name": "Common Cold", "probability": 0.91}], "confidence": 0.91, "reasoning": "Mild URTI. Recommend rest, fluids, and OTC antihistamines."},
        "risk_score": 18,
        "queue_position": 8,
        "estimated_wait": 60,
        "status": "waiting",
        "doctor_notes": [],
        "submitted_at": datetime.utcnow() - timedelta(minutes=55),
    },
]


async def seed_patients():
    uri = os.getenv("MONGODB_URL")
    if not uri:
        print("❌ No MONGODB_URL in .env"); return

    client = AsyncIOMotorClient(uri)
    db = client[os.getenv("MONGODB_DB", "pulsequeue_cluster")]

    # Clear existing patient records
    result = await db["patients"].delete_many({})
    print(f"🗑️  Cleared {result.deleted_count} old patient records")

    await db["patients"].insert_many(PATIENTS)
    print(f"\n✅  Seeded {len(PATIENTS)} patients into MongoDB!\n")
    for p in PATIENTS:
        pin = "🔴" if p["predictions"]["priority"] == "HIGH" else "🟡" if p["predictions"]["priority"] == "MEDIUM" else "🟢"
        print(f"  {pin} {p['name']:20s}  Priority: {p['predictions']['priority']:6s}  Risk: {p['risk_score']}%  Queue #{p['queue_position']}")

    print("\n✅  Doctors panel will show all 8 patients on next refresh!\n")

if __name__ == "__main__":
    asyncio.run(seed_patients())
