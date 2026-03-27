"""
backend/app/models/auth_model.py
──────────────────────────────────
Pydantic schemas for authentication requests and JWT responses.
"""

from pydantic import BaseModel, EmailStr

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user_id: str
    role: str

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class PatientRegisterRequest(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    phone: str
    password: str

class DoctorRegisterRequest(BaseModel):
    doctor_id: str
    name: str
    email: EmailStr
    password: str
    specialty: str = "General Emergency"
