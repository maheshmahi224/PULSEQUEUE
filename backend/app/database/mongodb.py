"""
backend/app/database/mongodb.py
────────────────────────────────
Async MongoDB connection lifecycle using Motor (async PyMongo driver).
"""

from motor.motor_asyncio import AsyncIOMotorClient, AsyncIOMotorDatabase
from app.config import get_settings

settings = get_settings()

_client: AsyncIOMotorClient | None = None


async def connect_db() -> None:
    """Open the MongoDB connection pool (called on app startup)."""
    global _client
    _client = AsyncIOMotorClient(settings.MONGODB_URL)
    # Validate connectivity
    await _client.admin.command("ping")
    print(f"[MongoDB] Connected → {settings.MONGODB_URL} / db={settings.MONGODB_DB}")


async def close_db() -> None:
    """Close the MongoDB connection pool (called on app shutdown)."""
    global _client
    if _client:
        _client.close()
        print("[MongoDB] Connection closed.")


def get_db() -> AsyncIOMotorDatabase:
    """
    FastAPI dependency — inject into route handlers:

        async def my_route(db: AsyncIOMotorDatabase = Depends(get_db)):
            ...
    """
    if _client is None:
        raise RuntimeError("MongoDB client not initialised. Call connect_db() first.")
    return _client[settings.MONGODB_DB]
