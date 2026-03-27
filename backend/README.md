# PulseQueue — Backend

> FastAPI backend for the PulseQueue AI-powered emergency triage system.

## Stack
| Layer | Technology |
|---|---|
| API Framework | FastAPI + Uvicorn |
| Database | MongoDB (async via Motor) |
| ML Prediction | scikit-learn `.pkl` model |
| Vector Search | FAISS + sentence-transformers |
| LLM Reasoning | OpenAI GPT-4o-mini (configurable) |

## Quick Start

```bash
# 1. Create & activate a virtual environment
python -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate

# 2. Install dependencies
pip install -r requirements.txt

# 3. Copy and configure environment variables
cp .env.example .env
# Edit .env with your MongoDB URI, OpenAI key, etc.

# 4. Run the development server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Visit **http://localhost:8000/docs** for the interactive Swagger UI.

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/submit-symptoms` | Submit symptom form → ML + RAG prediction |
| GET | `/patient/{id}` | Fetch a patient's full profile |
| GET | `/queue` | Live sorted triage queue |
| POST | `/doctor/update-priority` | Doctor override of triage priority |
| POST | `/doctor/add-notes` | Add a clinical note to a patient |
| GET | `/analytics` | Aggregate triage statistics |
| POST | `/predict` | Stateless prediction (no DB write) |
| GET | `/health` | Service health check |

## Environment Variables (.env)

```ini
MONGODB_URL=mongodb://localhost:27017
MONGODB_DB=pulsequeue
OPENAI_API_KEY=sk-...
LLM_MODEL=gpt-4o-mini
MODEL_PATH=../../ml-model/disease_prediction_model.pkl
DEBUG=true
```

## Project Layout

```
backend/
├── app/
│   ├── main.py            # FastAPI app + router registration
│   ├── config.py          # Pydantic settings
│   ├── routes/            # HTTP route handlers
│   ├── models/            # Pydantic request/response schemas
│   ├── services/          # Business logic (prediction, triage, RAG, queue)
│   ├── rag/               # Embedding, vector store, retriever
│   ├── database/          # MongoDB connection + document schemas
│   └── utils/             # Risk calculator, symptom parser, priority rules
├── requirements.txt
└── README.md
```
