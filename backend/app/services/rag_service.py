"""
backend/app/services/rag_service.py
─────────────────────────────────────
RAG (Retrieval-Augmented Generation) Reasoning Engine

Pipeline:
  1. Embed the patient's symptom query → dense vector
  2. Vector search over indexed medical documents
  3. Construct a clinical prompt with the retrieved context
  4. Call LLM to generate structured clinical reasoning
"""

from app.config import get_settings
from app.rag.retriever import retrieve_medical_context

settings = get_settings()


async def generate_reasoning(payload, prediction: dict) -> list[str]:
    """
    Generate a list of clinical reasoning bullet points using RAG.

    Returns:
        ["Reason 1", "Reason 2", ...]
    """
    # Build a query string from the patient's context
    query = _build_query(payload, prediction)

    # Retrieve relevant medical document chunks
    context_docs = await retrieve_medical_context(query, top_k=settings.TOP_K_RESULTS)

    # Generate reasoning via LLM
    reasoning = await _call_llm(query, context_docs, payload, prediction)
    return reasoning


def _build_query(payload, prediction: dict) -> str:
    symptoms = ", ".join(payload.symptoms) if payload.symptoms else payload.symptoms_text
    top_disease = prediction["diseases"][0]["name"] if prediction["diseases"] else "unknown"
    return (
        f"Patient: {payload.age}y {payload.gender}, symptoms: {symptoms}. "
        f"Top differential: {top_disease}. "
        f"BP {payload.vitals.bp_systolic}/{payload.vitals.bp_diastolic}, "
        f"SpO2 {payload.vitals.oxygen_level}%, pulse {payload.vitals.pulse}."
    )


async def _call_llm(query: str, context: list[str], payload, prediction: dict) -> list[str]:
    """
    Calls the configured LLM with a structured medical prompt.
    Returns a list of reasoning strings.
    """
    provider = settings.LLM_PROVIDER.lower()

    if provider == "openai" and settings.OPENAI_API_KEY:
        return await _openai_reasoning(query, context, payload, prediction)

    # Fallback: rule-based reasoning when no LLM is configured
    return _fallback_reasoning(payload, prediction)


async def _openai_reasoning(query: str, context: list[str], payload, prediction: dict) -> list[str]:
    """OpenAI-based reasoning generation."""
    try:
        from openai import AsyncOpenAI
        client = AsyncOpenAI(api_key=settings.OPENAI_API_KEY)

        context_text = "\n\n".join(context[:3]) if context else "No additional context."
        prompt = (
            "You are a clinical triage AI. Based on the patient data and medical references below, "
            "provide 3-5 concise clinical reasoning bullet points (plain sentences, no markdown). "
            f"\n\nPatient: {query}"
            f"\n\nMedical reference:\n{context_text}"
        )
        response = await client.chat.completions.create(
            model=settings.LLM_MODEL,
            messages=[{"role": "user", "content": prompt}],
            max_tokens=300,
            temperature=0.3,
        )
        text = response.choices[0].message.content.strip()
        return [line.strip("•-– ").strip() for line in text.split("\n") if line.strip()]
    except Exception:
        return _fallback_reasoning(payload, prediction)


def _fallback_reasoning(payload, prediction: dict) -> list[str]:
    """Deterministic rule-based reasoning when LLM is unavailable."""
    reasons = []
    v = payload.vitals
    ef = payload.emergency_flags

    if ef.chest_pain:
        reasons.append("Chest pain flags potential cardiac involvement requiring urgent evaluation.")
    if v.bp_systolic > 160:
        reasons.append(f"Severely elevated BP ({v.bp_systolic}/{v.bp_diastolic} mmHg) indicates hypertensive urgency.")
    if v.oxygen_level < 94:
        reasons.append(f"SpO2 at {v.oxygen_level}% — hypoxia warrants immediate oxygen therapy assessment.")
    if v.pulse > 100:
        reasons.append(f"Tachycardia ({v.pulse} bpm) may indicate physiological stress or infection.")
    if payload.pain_level >= 8:
        reasons.append(f"Severe pain level ({payload.pain_level}/10) prioritises rapid symptom control.")
    if prediction["diseases"]:
        top = prediction["diseases"][0]
        reasons.append(f"Top differential is {top['name']} ({top['probability']}% probability) based on symptom profile.")

    return reasons or ["Patient requires clinical evaluation. No specific automated reasoning generated."]
