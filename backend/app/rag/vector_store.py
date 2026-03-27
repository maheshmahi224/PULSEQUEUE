"""
backend/app/rag/vector_store.py
─────────────────────────────────
Vector Store

Manages the FAISS index that stores medical document embeddings.
Supports:
  - Building the index from the medical_docs folder
  - Persisting / loading the index to/from disk
  - Nearest-neighbour search
"""

import json
import asyncio
from pathlib import Path
from functools import lru_cache

import numpy as np

from app.config import get_settings
from app.rag.embedding import embed_batch

settings = get_settings()

STORE_PATH = Path(settings.VECTOR_STORE_PATH)
INDEX_FILE = STORE_PATH / "index.faiss"
CHUNKS_FILE = STORE_PATH / "chunks.json"


# ── Lazy index ────────────────────────────────────────────────────────────────
_index = None
_chunks: list[str] = []


def _load_store():
    """Load a previously built FAISS index from disk."""
    global _index, _chunks
    try:
        import faiss
        _index = faiss.read_index(str(INDEX_FILE))
        with open(CHUNKS_FILE, "r", encoding="utf-8") as f:
            _chunks = json.load(f)
        print(f"[VectorStore] Loaded {len(_chunks)} chunks from {STORE_PATH}")
    except Exception as e:
        print(f"[VectorStore] Could not load index: {e}. Call build_index() first.")


# ── Build ─────────────────────────────────────────────────────────────────────
async def build_index() -> None:
    """
    Reads all .txt / .md files from the medical_docs directory,
    chunks them, embeds them, and saves the FAISS index.
    """
    import faiss

    docs_path = Path(settings.MEDICAL_DOCS_PATH)
    if not docs_path.exists():
        print("[VectorStore] medical_docs directory not found. Skipping index build.")
        return

    texts = []
    for file in docs_path.glob("**/*"):
        if file.suffix in {".txt", ".md"}:
            content = file.read_text(encoding="utf-8", errors="ignore")
            # Simple fixed-size chunking (512 chars, 64-char overlap)
            chunks = _chunk_text(content, size=512, overlap=64)
            texts.extend(chunks)

    if not texts:
        print("[VectorStore] No documents found to index.")
        return

    print(f"[VectorStore] Embedding {len(texts)} chunks…")
    vectors = await embed_batch(texts)
    matrix = np.array(vectors, dtype="float32")

    dim = matrix.shape[1]
    index = faiss.IndexFlatIP(dim)          # Inner-product (cosine after normalise)
    faiss.normalize_L2(matrix)
    index.add(matrix)

    STORE_PATH.mkdir(parents=True, exist_ok=True)
    faiss.write_index(index, str(INDEX_FILE))
    with open(CHUNKS_FILE, "w", encoding="utf-8") as f:
        json.dump(texts, f)

    global _index, _chunks
    _index, _chunks = index, texts
    print(f"[VectorStore] Index built: {len(texts)} chunks, dim={dim}")


# ── Search ────────────────────────────────────────────────────────────────────
async def search(query_vector: list[float], top_k: int = 5) -> list[str]:
    """Return the top-k most relevant text chunks for a query vector."""
    global _index, _chunks

    if _index is None:
        _load_store()
    if _index is None or not _chunks:
        return []

    import faiss
    import numpy as np

    q = np.array([query_vector], dtype="float32")
    faiss.normalize_L2(q)
    _, indices = _index.search(q, top_k)
    return [_chunks[i] for i in indices[0] if 0 <= i < len(_chunks)]


# ── Helpers ───────────────────────────────────────────────────────────────────
def _chunk_text(text: str, size: int = 512, overlap: int = 64) -> list[str]:
    chunks = []
    start = 0
    while start < len(text):
        chunks.append(text[start : start + size])
        start += size - overlap
    return [c.strip() for c in chunks if c.strip()]
