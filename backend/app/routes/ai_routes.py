"""
backend/app/routes/ai_routes.py
─────────────────────────────────
AI utility endpoints (Gemini extraction).
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.services.gemini_service import extract_symptoms_from_text

router = APIRouter(prefix="/ai", tags=["AI Integration"])

class TextPayload(BaseModel):
    text: str

@router.post("/extract-symptoms")
async def extract_symptoms(payload: TextPayload):
    if not payload.text:
        raise HTTPException(status_code=400, detail="Text cannot be empty")
    
    result = await extract_symptoms_from_text(payload.text)
    return result
