
# VaultIQ

Secure Enterprise AI Knowledge Platform

VaultIQ is an enterprise-inspired knowledge management
platform designed to provide secure, citation-grounded
AI retrieval across organisational documents.

## Project Status

Currently under active development.

## Implemented

- React and TypeScript frontend
- FastAPI REST backend
- Backend health monitoring
- Interactive API documentation
- Automated API endpoint tests

## Planned Features

- Document ingestion and processing
- Retrieval-Augmented Generation (RAG)
- Hybrid semantic and keyword search
- Role-based access control
- Citation-grounded AI responses
- Audit logging
- Retrieval evaluation and monitoring
- Docker deployment

## Technology Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS

### Backend

- Python
- FastAPI
- Uvicorn
- Pytest

## Local Development

### Backend

    cd backend
    python -m venv .venv
    .venv\Scripts\Activate.ps1
    pip install -r requirements.txt
    python -m uvicorn app.main:app --reload

### Frontend

    cd frontend
    npm install
    npm run dev

## API Documentation

http://127.0.0.1:8000/docs

## Author

Srivathsan S.

GitHub: https://github.com/srivathsan1510

## Disclaimer

VaultIQ is an independent educational portfolio project.
It is not affiliated with any enterprise or financial institution.
