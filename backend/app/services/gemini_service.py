"""
backend/app/services/gemini_service.py
────────────────────────────────────────
Google Gemini integration for clinical symptom extraction.
Translates unstructured, multilingual patient complaints into structured JSON arrays.
"""
import google.generativeai as genai
import json

# Initialize with the prototype key
GEMINI_API_KEY = "AIzaSyDCvfl16Pw8YsqubEm7FUxWoqrqgVvxsLc"
genai.configure(api_key=GEMINI_API_KEY)

# Use the fast, cost-effective model
model = genai.GenerativeModel("gemini-1.5-flash")

async def extract_symptoms_from_text(patient_text: str) -> dict:
    """
    Sends multilingual unstructured text to Gemini and demands a strict JSON return.
    """
    prompt = f"""
    You are a highly skilled clinical triage AI.
    A patient has dictated the following symptoms in their native language:
    
    "{patient_text}"
    
    Your task:
    1. Translate to English if it is not in English.
    2. Extract their primary symptoms into an array of strings. Try to match standard medical terms (e.g., "Shortness of Breath", "Chest Pain", "Nausea", "Headache", "Fever").
    3. Determine a reasonable pain level from 1 to 10 based on their tone or words (default to 5 if unknown).
    4. Determine the duration of the symptoms (e.g., "Today", "2-3 days", "1 week", "More"). Default to "Today" if unspecified.
    
    You MUST respond with exactly this JSON format and nothing else. Do not use markdown blocks.
    {{
      "symptoms": ["Symptom 1", "Symptom 2"],
      "pain_level": 5,
      "duration": "1 week",
      "translation": "English translation of what they said"
    }}
    """
    
    try:
        response = model.generate_content(prompt)
        text = response.text.replace('```json', '').replace('```', '').strip()
        parsed = json.loads(text)
        return parsed
    except Exception as e:
        print(f"Gemini error: {e}")
        # Return safe defaults if parsing fails
        return {
            "symptoms": ["Undifferentiated Symptoms"],
            "pain_level": 5,
            "duration": "Today",
            "translation": patient_text
        }
