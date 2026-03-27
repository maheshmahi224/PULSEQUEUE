# PulseQueue: AI Triage Assistant

![PulseQueue Interface](src/assets/banner.png) <!-- Update later -->

PulseQueue is a modern, full-stack web application designed to revolutionize emergency room triage. It leverages Machine Learning (disease prediction) and Retrieval-Augmented Generation (clinical reasoning) to dynamically prioritize patients based on severity, vitals, and symptoms.

## 🚀 Project Architecture Restructure

This project has been heavily refactored from a monolithic prototype into a professional full-stack architecture.

### Directory Breakdown

```text
pulsequeue/
│
├── frontend/             # Root React application (Vite + Tailwind)
│   ├── patient-panel/    # Patient-facing portal (Forms, live wait times)
│   ├── doctor-panel/     # Clinical dashboard (Queue management, overrides)
│   ├── shared/           # Common components, styles, and utilities
│   └── App.jsx           # Root app router
│
├── backend/              # FastAPI Python server (API logic)
│   ├── app/
│   │   ├── routes/       # REST API endpoints
│   │   ├── services/     # Core business logic (Prediction, Triage, Queue)
│   │   ├── rag/          # Embedding, Vector store, & Medical docs
│   │   └── models/       # Pydantic schemas
│   ├── requirements.txt
│   └── main.py
│
├── ml-model/             # Scikit-Learn training artifacts & datasets
│   ├── training_notebook.ipynb
│   └── disease_prediction_model.pkl
│
└── docs/                 # Documentation
    ├── architecture.md
    └── api_docs.md
```

## 🛠 Features

**Patient Portal**
- Complex symptom reporting (pain scale, duration, vitals, emergency checks)
- Real-time queue position and dynamic wait-time calculation.
- Access to detailed AI-generated triage reports.

**Doctor Dashboard**
- Sorted queue table visualizing patients by Risk Score and Priority (`HIGH`, `MEDIUM`, `LOW`).
- Detailed patient view featuring vital visualizations and AI-generated clinical reasoning (RAG context).
- Ability to override AI decisions and immediately recompute the clinic's queue.
- Live analytics panel.

**Backend Engine**
- Integration with trained `scikit-learn` predictive models.
- Standalone Triage Engine applying WHO-inspired clinical risk rules.
- Local vector database (`FAISS`) for searching medical reference documents to prompt an LLM.
- `MongoDB` connection for robust document storage.

## 🏃 Getting Started

### 1. Frontend
The frontend uses Vite, React, and Tailwind CSS.
```bash
npm install
npm run dev
```

### 2. Backend
The backend runs on Python/FastAPI.
```bash
cd backend
python -m venv .venv
# On Windows: .venv\Scripts\activate
# On Linux/Mac: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## 📖 Documentation
- [System Architecture](docs/architecture.md)
- [API Documentation](docs/api_docs.md)
