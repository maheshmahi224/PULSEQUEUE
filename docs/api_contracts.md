# Frontend-Backend API Contracts

This document strictly defines the JSON formats and endpoints connecting the separate Patient and Doctor frontend applications to the FastAPI backend.

All endpoints require the `Authorization` header when documented.

---

## 🔒 1. Authentication
Both apps use stateless JWT authentication.

### `POST /auth/login/patient`
Used by the Patient Panel to authenticate users.
**Request**:
```json
{
  "email": "jane@example.com",
  "password": "hashed_string"
}
```
**Response** `[200 OK]`:
```json
{
  "access_token": "eyJhbGciOi...",
  "token_type": "bearer",
  "user_id": "P-A1B2C3D4",
  "role": "patient"
}
```

### `POST /auth/login/doctor`
Used by the Doctor Panel to authenticate clinical staff.
**Request**:
```json
{
  "email": "dr.smith@hospital.org",
  "password": "hashed_string"
}
```
**Response** `[200 OK]`:
```json
{
  "access_token": "eyJhbGciOi...",
  "token_type": "bearer",
  "user_id": "D-001",
  "role": "doctor"
}
```

---

## 🤒 2. Patient Domain

**Authorisation Required**: `Bearer <Patient JWT>`

### `POST /submit-symptoms`
Executes Machine Learning prediction, RAG generation, and inserts patient into triage queue.
**Request**:
```json
{
  "patient_id": "P-A1B2C3D4",
  "name": "Jane Doe",
  "age": 45,
  "gender": "F",
  "phone": "555-0100",
  "symptoms": ["Chest Pain"],
  "symptoms_text": "",
  "pain_level": 8,
  "duration": "1 hour",
  "vitals": {
    "bp_systolic": 160,
    "bp_diastolic": 90,
    "blood_sugar": 100,
    "temperature": 98.6,
    "pulse": 110,
    "oxygen_level": 95
  },
  "medical_history": ["Hypertension"],
  "lifestyle": { "smoking": true, "alcohol": false },
  "emergency_flags": {
    "chest_pain": true,
    "breathing_difficulty": false,
    "loss_of_consciousness": false,
    "sudden_weakness": false
  }
}
```
**Response**:
```json
{
  "patient_id": "P-A1B2C3D4",
  "priority": "HIGH",
  "risk_score": 85.0,
  "diseases": [
    { "name": "Myocardial Infarction", "probability": 65.5 }
  ],
  "reasoning": [
    "Severe chest pain and hypertension flag significant cardiac risk."
  ],
  "confidence": 88.0,
  "queue_position": 1,
  "estimated_wait": 3
}
```

---

## 🏥 3. Doctor/Queue Domain

**Authorisation Required**: `Bearer <Doctor JWT>`

### `GET /queue`
Returns the active triage queue across the whole hospital, perfectly ordered by priority and risk score.
**Response**:
```json
{
  "total": 45,
  "high": 5,
  "medium": 15,
  "low": 25,
  "last_updated": "2026-03-24T12:00:00Z",
  "entries": [
    {
      "patient_id": "P-A1B2C3D4",
      "name": "Jane Doe",
      "priority": "HIGH",
      "risk_score": 85.0,
      "queue_position": 1,
      "estimated_wait": 3,
      "status": "emergency",
      "doctor_override": false,
      "symptoms": ["Chest Pain"],
      "submitted_at": "2026-03-24T11:55:00Z"
    }
  ]
}
```

### `POST /doctor/update-priority`
Allows a strict override of the AI-determined priority. Causes automated queue recomputation.
**Request**:
```json
{
  "patient_id": "P-A1B2C3D4",
  "priority": "HIGH",
  "reason": "Visible distress upon arrival"
}
```
**Response**:
```json
{
  "success": true,
  "message": "Priority updated to HIGH.",
  "patient_id": "P-A1B2C3D4"
}
```
