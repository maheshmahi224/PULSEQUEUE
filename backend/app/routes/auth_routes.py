"""
backend/app/routes/auth_routes.py
───────────────────────────────────
Authentication Endpoints

Handles patient registration, and separate login flows for patients and doctors.
"""

from fastapi import APIRouter, Depends, HTTPException, status
from motor.motor_asyncio import AsyncIOMotorDatabase
import uuid

from app.database.mongodb import get_db
from app.models.auth_model import TokenResponse, LoginRequest, PatientRegisterRequest, DoctorRegisterRequest
from app.services.auth_service import verify_password, get_password_hash, create_access_token

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/register/patient", response_model=TokenResponse)
async def register_patient(req: PatientRegisterRequest, db: AsyncIOMotorDatabase = Depends(get_db)):
    # Check if patient exists
    existing_user = await db["users"].find_one({"email": req.email, "role": "patient"})
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")

    # Save user
    user_id = f"P-{str(uuid.uuid4())[:8].upper()}"
    user_doc = {
        "user_id": user_id,
        "name": f"{req.first_name} {req.last_name}",
        "email": req.email,
        "phone": req.phone,
        "password_hash": get_password_hash(req.password),
        "role": "patient"
    }
    await db["users"].insert_one(user_doc)

    # Generate JWT
    access_token = create_access_token({"sub": user_id, "role": "patient"})
    return TokenResponse(access_token=access_token, user_id=user_id, role="patient")


@router.post("/login/patient", response_model=TokenResponse)
async def login_patient(req: LoginRequest, db: AsyncIOMotorDatabase = Depends(get_db)):
    user = await db["users"].find_one({"email": req.email, "role": "patient"})
    if not user or not verify_password(req.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    access_token = create_access_token({"sub": user["user_id"], "role": "patient"})
    return TokenResponse(access_token=access_token, user_id=user["user_id"], role="patient")


@router.post("/register/doctor", response_model=TokenResponse)
async def register_doctor(req: DoctorRegisterRequest, db: AsyncIOMotorDatabase = Depends(get_db)):
    # Simple registration for demonstration (in production this would be strictly admin-created)
    existing_user = await db["users"].find_one({"email": req.email, "role": "doctor"})
    if existing_user:
        raise HTTPException(status_code=400, detail="Doctor email already registered")

    user_doc = {
        "user_id": req.doctor_id,
        "name": req.name,
        "email": req.email,
        "specialty": req.specialty,
        "password_hash": get_password_hash(req.password),
        "role": "doctor"
    }
    await db["users"].insert_one(user_doc)
    
    access_token = create_access_token({"sub": req.doctor_id, "role": "doctor"})
    return TokenResponse(access_token=access_token, user_id=req.doctor_id, role="doctor")

@router.post("/login/doctor", response_model=TokenResponse)
async def login_doctor(req: LoginRequest, db: AsyncIOMotorDatabase = Depends(get_db)):
    user = await db["users"].find_one({"email": req.email, "role": "doctor"})
    if not user or not verify_password(req.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    access_token = create_access_token({"sub": user["user_id"], "role": "doctor"})
    return TokenResponse(access_token=access_token, user_id=user["user_id"], role="doctor")
