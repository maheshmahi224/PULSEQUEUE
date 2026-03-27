# PulseQueue API Documentation

The PulseQueue backend uses FastAPI. Detailed interactive documentation (Swagger UI) is available at `http://localhost:8000/docs` when the server is running.

## Base URL
`http://localhost:8000`

---

## 🧑‍⚕️ Patient Endpoints

### 1. Submit Symptoms
Submits patient symptoms for AI analysis and triage queue placement.

**Endpoint**: `POST /submit-symptoms`
**Content-Type**: `application/json`

**Request Body** (`SymptomSubmission`):
```json
{
  "name": "Jane Doe",
  "age": 45,
  "gender": "Female",
  "phone": "+1 555-0000",
  "symptoms": ["Severe Headache", "Nausea"],
  "symptoms_text": "Sudden onset severe headache with nausea",
  "pain_level": 7,
  "duration": "Today",
  "vitals": {
    "bp_systolic": 165,
    "bp_diastolic": 95,
    "blood_sugar": 110,
    "temperature": 98.6,
    "pulse": 88,
    "oxygen_level": 97
  },
  "medical_history": ["Hypertension"],
  "lifestyle": { "smoking": false, "alcohol": false },
  "emergency_flags": {
    "chest_pain": false,
    "breathing_difficulty": false,
    "loss_of_consciousness": false,
    "sudden_weakness": true
  }
}
```

**Response** (`PredictionResult`):
```json
{
  "patient_id": "P-0004",
  "priority": "HIGH",
  "risk_score": 82.0,
  "diseases": [
    { "name": "Hypertensive Crisis", "probability": 55.0 },
    { "name": "Migraine with Aura", "probability": 30.0 }
  ],
  "reasoning": [
    "BP significantly elevated (165/95).",
    "Sudden onset neurological symptoms noted."
  ],
  "confidence": 78.0,
  "queue_position": 2,
  "estimated_wait": 5
}
```

### 2. Get Patient Profile
**Endpoint**: `GET /patient/{patient_id}`  
Returns the full patient profile, including vitals, AI predictions, and doctor notes.

---

## 🏥 Doctor Endpoints

### 3. Update Priority (Override)
Allows clinical staff to override the AI-assigned priority.

**Endpoint**: `POST /doctor/update-priority`
**Content-Type**: `application/json`

**Request Body**:
```json
{
  "patient_id": "P-1002",
  "priority": "HIGH",
  "reason": "Visible distress in waiting room."
}
```

**Response**:
```json
{
  "success": true,
  "message": "Priority updated to HIGH.",
  "patient_id": "P-1002"
}
```

### 4. Add Clinical Note
**Endpoint**: `POST /doctor/add-notes`

**Request Body**:
```json
{
  "patient_id": "P-1001",
  "note_text": "ECG ordered immediately.",
  "doctor_name": "Dr. Sarah Chen"
}
```

---

## 📊 Shared / Queue Endpoints

### 5. Get Live Queue
**Endpoint**: `GET /queue`  
Returns the live patient queue sorted by Priority → Risk Score → Position.

### 6. Get Analytics
**Endpoint**: `GET /analytics`  
Returns aggregate clinic statistics (total waiting, average wait time, risk distribution).
