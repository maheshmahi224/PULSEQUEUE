"""
backend/app/config.py
─────────────────────
Central configuration for the PulseQueue FastAPI backend.
All values can be overridden via environment variables or a `.env` file.
"""

from pydantic_settings import BaseSettings, SettingsConfigDict
from functools import lru_cache


class Settings(BaseSettings):
    # ── App ──────────────────────────────────────────────────────────────────
    APP_NAME: str = "PulseQueue API"
    APP_VERSION: str = "0.1.0"
    DEBUG: bool = False

    # ── Server ────────────────────────────────────────────────────────────────
    HOST: str = "0.0.0.0"
    PORT: int = 8000

    # ── CORS ──────────────────────────────────────────────────────────────────
    # Comma-separated list of allowed origins
    CORS_ORIGINS: list[str] = ["http://localhost:8080", "http://localhost:3000", "http://localhost:3001", "http://127.0.0.1:3001", "http://127.0.0.1:3000"]

    # ── MongoDB ───────────────────────────────────────────────────────────────
    MONGODB_URL: str = "mongodb://localhost:27017"
    MONGODB_DB: str = "pulsequeue"

    # ── ML Model ──────────────────────────────────────────────────────────────
    MODEL_PATH: str = "../../ml-model/disease_prediction_model.pkl"

    # ── RAG / Embeddings ──────────────────────────────────────────────────────
    EMBEDDING_MODEL: str = "all-MiniLM-L6-v2"   # sentence-transformers model
    VECTOR_STORE_PATH: str = "app/rag/vector_store"
    MEDICAL_DOCS_PATH: str = "app/rag/medical_docs"
    TOP_K_RESULTS: int = 5

    # ── LLM (for RAG reasoning generation) ───────────────────────────────────
    LLM_PROVIDER: str = "openai"          # "openai" | "ollama" | "groq"
    OPENAI_API_KEY: str = ""
    LLM_MODEL: str = "gpt-4o-mini"

    # ── Queue ─────────────────────────────────────────────────────────────────
    QUEUE_REFRESH_SECONDS: int = 30

    # ── Security ──────────────────────────────────────────────────────────────
    SECRET_KEY: str = "change-me-before-production"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 8  # 8 hours

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")


@lru_cache
def get_settings() -> Settings:
    """Return a cached singleton Settings instance."""
    return Settings()
