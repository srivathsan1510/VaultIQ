
# VaultIQ

### Secure Enterprise AI Knowledge Platform

VaultIQ is an enterprise-inspired knowledge management
platform designed for secure, citation-grounded AI
retrieval across organisational documents.

## Project Status

Active development — Phase 2, version 0.2.0.

## Implemented Features

- Responsive enterprise frontend
- Professional landing page
- Demonstration workspace session
- React Router navigation
- Reusable UI components and shared layouts
- Live FastAPI backend health monitoring
- AI chat interface in demonstration mode
- Local PDF selection and metadata preview
- Drag-and-drop file selection
- Document filtering and removal
- Analytics interface
- Role-based permission design
- Audit log interface
- Persistent local appearance preferences
- Custom 404 page and application branding
- Automated backend API tests

## Planned Features

- PostgreSQL database integration
- Secure authentication and JWT tokens
- Backend role-based access control
- PDF ingestion and text extraction
- Document chunking and local embeddings
- Qdrant vector search
- Hybrid keyword and semantic retrieval
- Reranking and citation-grounded AI responses
- Conversation persistence
- Server-side audit logging
- RAG evaluation and performance benchmarking
- Docker deployment and CI/CD

## Technology Stack

### Frontend

- React
- TypeScript
- Vite
- React Router
- Tailwind CSS
- CSS design system
- Lucide icons

### Backend

- Python
- FastAPI
- Uvicorn
- Pytest

## Architecture

React Frontend
    |
    | HTTP / JSON
    |
FastAPI Backend

Additional database, retrieval and AI services
will be introduced in subsequent phases.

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

Create frontend/.env with:

    VITE_API_URL=http://127.0.0.1:8000

## Application URLs

- Frontend: http://localhost:5173
- Backend: http://127.0.0.1:8000
- API documentation: http://127.0.0.1:8000/docs

## Testing

Backend:

    cd backend
    python -m pytest -v

Frontend:

    cd frontend
    npm run build

## Current Limitations

The current workspace uses a demonstration session,
not secure authentication.

Document selection displays temporary metadata only.
Files are not uploaded, stored or indexed.

The AI assistant displays development notices rather
than generated answers.

Analytics, access control and audit logs are interface
previews awaiting backend implementation.

## Author

Srivathsan S.

GitHub: https://github.com/srivathsan1510

## Disclaimer

VaultIQ is an independent educational portfolio project.
It is not affiliated with any enterprise or financial
institution.
