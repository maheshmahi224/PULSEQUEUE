"""
backend/app/rag/embedding.py
──────────────────────────────
Embedding Engine

Wraps sentence-transformers to produce dense vector representations of
medical text for storage in the vector store and for query-time retrieval.
"""

import asyncio
from functools import lru_cache

from app.config import get_settings

settings = get_settings()


@lru_cache(maxsize=1)
def _get_encoder():
    """Lazy-load the sentence-transformers model (cached singleton)."""
    try:
        from sentence_transformers import SentenceTransformer
        return SentenceTransformer(settings.EMBEDDING_MODEL)
    except ImportError:
        raise RuntimeError(
            "sentence-transformers is not installed. "
            "Run: pip install sentence-transformers"
        )


async def embed_text(text: str) -> list[float]:
    """
    Embed a single string asynchronously.
    The encoding is CPU-bound so we offload it to a thread pool.
    """
    encoder = _get_encoder()
    loop = asyncio.get_event_loop()
    vector = await loop.run_in_executor(None, encoder.encode, text)
    return vector.tolist()


async def embed_batch(texts: list[str]) -> list[list[float]]:
    """Embed a batch of texts in one model pass."""
    encoder = _get_encoder()
    loop = asyncio.get_event_loop()
    vectors = await loop.run_in_executor(None, encoder.encode, texts)
    return [v.tolist() for v in vectors]
