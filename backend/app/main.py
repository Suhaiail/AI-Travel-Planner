# main.py
# FastAPI application entry point.
# Run with: uvicorn app.main:app --reload

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.itinerary import router as itinerary_router
from app.config.database import create_tables

# Create the FastAPI app instance
app = FastAPI(
    title="AI Travel Planner API",
    description="Generate AI-powered travel itineraries using Google Gemini",
    version="1.0.0",
)

# Allow the React frontend (running on localhost:5173) to call this API
# In production, replace "*" with your actual frontend domain
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Create database tables on startup (safe to run even if DB is not configured)
@app.on_event("startup")
def on_startup():
    create_tables()


# Register the itinerary router — all routes live under /
app.include_router(itinerary_router)


# Health check endpoint — useful for verifying the server is up
@app.get("/health")
def health_check():
    return {"status": "ok", "message": "AI Travel Planner API is running"}
