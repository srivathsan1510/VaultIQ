
from datetime import datetime, timezone

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="VaultIQ API",
    description="Secure Enterprise AI Knowledge Platform",
    version="0.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=False,
    allow_methods=["GET"],
    allow_headers=["*"]
)


@app.get("/")
def root():
    return {
        "application": "VaultIQ",
        "description": "Secure Enterprise AI Knowledge Platform",
        "version": "0.1.0",
        "status": "running"
    }


@app.get("/api/v1/health")
def health_check():
    return {
        "status": "healthy",
        "service": "VaultIQ Backend",
        "version": "0.1.0",
        "timestamp": datetime.now(timezone.utc).isoformat()
    }


@app.get("/api/v1/info")
def application_info():
    return {
        "name": "VaultIQ",
        "tagline": "Intelligence. Security. Knowledge.",
        "description": "Secure enterprise knowledge retrieval powered by AI.",
        "features": [
            "Document Intelligence",
            "Hybrid Search",
            "Role-Based Access Control",
            "Citation-Grounded AI",
            "Audit Logging",
            "Performance Analytics"
        ]
    }
