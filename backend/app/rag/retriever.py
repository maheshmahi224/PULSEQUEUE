"""
backend/app/rag/retriever.py
──────────────────────────────
Retrieval interface used by rag_service.py.

Ties together the embedding engine and the vector store into a single
`retrieve_medical_context(query, top_k)` function.
"""

from app.rag.embedding import embed_text
from app.rag.vector_store import search


async def retrieve_medical_context(query: str, top_k: int = 5) -> list[str]:
    """
    1. Embed the query string.
    2. Search the FAISS index for the most relevant medical document chunks.
    3. Return a list of text strings for inclusion in the LLM prompt.
    """
    try:
        query_vector = await embed_text(query)
        return await search(query_vector, top_k=top_k)
    except Exception as e:
        print(f"[Retriever] RAG retrieval failed: {e}")
        return []
