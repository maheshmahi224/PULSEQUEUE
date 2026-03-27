# PulseQueue Architecture

PulseQueue is a modern, full-stack web application designed for AI-assisted emergency room triage. It features separate frontend portals for patients and clinical staff, connected to a robust Python/FastAPI backend that orchestrates Machine Learning models and Retrieval-Augmented Generation (RAG).

---

## 🏗️ High-Level System Architecture

```mermaid
graph TD
    subgraph Frontend [React / Vite]
        P[Patient Panel]
        D[Doctor Panel]
        S[Shared Components & Styles]
        P -.-> S
        D -.-> S
    end

    subgraph Backend [FastAPI]
        API[API Routers]
        Q[Queue Manager]
        T[Triage Engine]
        API --> Q
        API --> T
        
        subgraph AI Engines
            ML[ML Prediction Model .pkl]
            RAG[RAG Retrieval Engine]
            FAISS[(FAISS Vector DB)]
            RAG --> FAISS
            T --> ML
            API --> RAG
        end
    end

    subgraph Infrastructure
        DB[(MongoDB)]
        Q --> DB
    end

    P == REST API ==> API
    D == REST API ==> API
```

---

## 📂 Frontend Architecture (`src/frontend/`)

The frontend follows a **Micro-Frontend inspired approach** within a monolithic repository, clearly separating the patient and doctor experiences while sharing core UI components and utility functions.

- **`patient-panel/`**: User-facing application where patients securely submit symptoms, view wait times, and observe their real-time queue position.
- **`doctor-panel/`**: Clinical dashboard for sorting the patient queue by risk, reviewing AI predictions and reasoning, and overriding priority.
- **`shared/`**: Common UI components (`Navbar`, `Sidebar`, `PatientCard`), global themes (`global.css`), and utility functions.

---

## ⚙️ Backend Architecture (`backend/`)

Built on **FastAPI**, the backend is designed for high concurrency and modular logic separation.

1. **API Routers (`app/routes/`)**: Exposes REST endpoints for patient submissions, queue polling, and doctor actions.
2. **Triage Service (`app/services/triage_service.py`)**: Computes a deterministic Risk Score based on vital signs, pain levels, and emergency flags using WHO-inspired clinical rules.
3. **Queue Manager (`app/services/queue_service.py`)**: Dynamically recalculates patient wait times and queue positions based on strict priority ordering (`HIGH` > `MEDIUM` > `LOW`) and risk scores.
4. **Data Layer (`app/database/`)**: Uses async Motor engine for interacting with MongoDB. Pydantic schemas validate all incoming and outgoing data.

---

## 🧠 AI Integration

### 1. Disease Prediction (Machine Learning)
- **Component**: `backend/app/services/prediction_service.py`
- **Model**: Scikit-Learn Random Forest (`ml-model/disease_prediction_model.pkl`)
- **Function**: Takes a feature vector derived from patient symptoms and vitals and outputs a probability distribution over potential diseases.

### 2. Clinical Reasoning (RAG)
- **Component**: `backend/app/services/rag_service.py` & `backend/app/rag/`
- **Function**: When a patient submits symptoms, their query is embedded using `sentence-transformers`.
- **Process**:
  1. Semantic search retrieves context from the FAISS vector store containing medical guidelines located in `medical_docs/`.
  2. The LLM (e.g., GPT-4o-mini) constructs a clinical reasoning justification explaining *why* the AI assigned a specific priority or differential diagnosis.

---

## 🔄 The Triage Workflow

1. **Submission**: Patient fills out the complex symptom form (`Patient Panel`).
2. **Analysis**: 
   - Backend receives `POST /submit-symptoms`.
   - ML model predicts diseases.
   - Triage Engine calculates the numeric Risk Score.
3. **Reasoning**: RAG engine formulates exactly why the patient is high/medium/low risk.
4. **Queueing**: Patient is assigned a position and estimated wait time based on the active queue state.
5. **Clinical Review**: Doctor views the incoming patient on the `Doctor Panel` dashboard. They read the AI summary and reasoning, and optionally override the priority (e.g., upgrading to `HIGH`).
6. **Recompute**: If overridden, the Queue Manager instantly recomputes wait times for everyone in the clinic.
