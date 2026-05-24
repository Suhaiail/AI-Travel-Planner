# routes/itinerary.py
# Defines the POST /generate-itinerary endpoint.
# FastAPI's APIRouter keeps routes modular and out of main.py.

import json
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.schemas.trip_schema import TripRequest, ItineraryResponse
from app.services.gemini_service import generate_itinerary
from app.config.database import get_db
from app.models.trip_model import Trip

# Create a router — this gets registered in main.py
router = APIRouter()


@router.post("/generate-itinerary", response_model=ItineraryResponse)
def create_itinerary(trip: TripRequest, db: Session = Depends(get_db)):
    """
    Accepts travel preferences and returns an AI-generated itinerary.

    Flow:
    1. Validate request body via Pydantic (TripRequest)
    2. Call Gemini service to generate the itinerary
    3. Optionally save to PostgreSQL if DB is configured
    4. Return the structured itinerary
    """

    # Step 1: Generate itinerary via Gemini
    itinerary_data = generate_itinerary(
        destination=trip.destination,
        budget=trip.budget,
        days=trip.days,
        preferences=trip.preferences,
    )

    # Step 2: Save to database (only if DB is connected)
    if db is not None:
        try:
            saved_trip = Trip(
                destination=trip.destination,
                budget=trip.budget,
                days=trip.days,
                preferences=trip.preferences,
                itinerary=json.dumps(itinerary_data),  # Store as JSON string
            )
            db.add(saved_trip)
            db.commit()
        except Exception:
            # DB errors should NOT break the main feature — just skip saving
            db.rollback()

    # Step 3: Return the itinerary to the frontend
    return itinerary_data
