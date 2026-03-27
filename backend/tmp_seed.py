import asyncio
import os
from motor.motor_asyncio import AsyncIOMotorClient
from passlib.context import CryptContext
from dotenv import load_dotenv

load_dotenv()
pwd_context = CryptContext(schemes=["pbkdf2_sha256"], deprecated="auto")

async def seed_users():
    uri = os.getenv("MONGODB_URL")
    if not uri:
        print("No MONGODB_URL in .env")
        return

    client = AsyncIOMotorClient(uri)
    db = client[os.getenv("MONGODB_DB", "pulsequeue_cluster")]

    doctor_email = "doctor@pulsequeue.com"
    patient_email = "patient@pulsequeue.com"

    doctor = {
        "user_id": "D-ADMIN",
        "name": "Dr. Mahesh",
        "email": doctor_email,
        "specialty": "Chief of Emergency",
        "password_hash": pwd_context.hash("doctor123"),
        "role": "doctor"
    }

    patient = {
        "user_id": "P-TESTER",
        "name": "Jane Patient",
        "email": patient_email,
        "phone": "+1 555-0199",
        "password_hash": pwd_context.hash("patient123"),
        "role": "patient"
    }

    # Clear old ones if exist to avoid duplicates
    await db["users"].delete_many({"email": {"$in": [doctor_email, patient_email]}})
    
    # Insert new
    await db["users"].insert_many([doctor, patient])
    print("\n--- ✅ CREDENTIALS SEEDED SUCCESSFULLY ---")
    print("DOCTOR: doctor@pulsequeue.com / doctor123")
    print("PATIENT: patient@pulsequeue.com / patient123")
    print("------------------------------------------\n")

if __name__ == "__main__":
    asyncio.run(seed_users())
