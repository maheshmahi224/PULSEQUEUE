"""
backend/app/main.py
───────────────────
PulseQueue FastAPI application entry point.

Run with:
    uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
"""

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_settings
from app.database.mongodb import connect_db, close_db
from app.routes.patient_routes import router as patient_router
from app.routes.doctor_routes import router as doctor_router
from app.routes.prediction_routes import router as prediction_router
from app.routes.queue_routes import router as queue_router
from app.routes.auth_routes import router as auth_router
from app.routes.ai_routes import router as ai_router

settings = get_settings()


# ── Lifespan: DB connect / disconnect ─────────────────────────────────────────
@asynccontextmanager
async def lifespan(app: FastAPI):
    await connect_db()
    yield
    await close_db()


# ── App factory ───────────────────────────────────────────────────────────────
app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description=(
        "AI-powered emergency triage backend. "
        "Provides symptom analysis, ML disease prediction, "
        "RAG-based medical reasoning, and dynamic queue management."
    ),
    lifespan=lifespan,
    docs_url="/docs",
    redoc_url="/redoc",
)

# ── CORS ──────────────────────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Routers ───────────────────────────────────────────────────────────────────
app.include_router(auth_router)
app.include_router(ai_router)
app.include_router(patient_router,    tags=["Patient"])
app.include_router(doctor_router,     tags=["Doctor"])
app.include_router(prediction_router, tags=["Prediction"])
app.include_router(queue_router,      tags=["Queue"])


# ── Health check ──────────────────────────────────────────────────────────────
@app.get("/health", tags=["System"])
async def health_check():
    return {"status": "ok", "version": settings.APP_VERSION}
