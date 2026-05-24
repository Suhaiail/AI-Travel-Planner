# schemas/trip_schema.py
# Pydantic models define the shape of data coming in and going out of the API

from pydantic import BaseModel, Field
from typing import List


# --- Request schema ---
# This is what the frontend sends when asking for an itinerary

class TripRequest(BaseModel):
    destination: str = Field(..., example="Goa")
    budget: float = Field(..., example=15000, description="Total budget in INR or your currency")
    days: int = Field(..., ge=1, le=30, example=3)
    preferences: str = Field(..., example="beaches, nightlife, seafood")


# --- Response schemas ---
# These mirror the JSON structure Gemini returns

class DayPlan(BaseModel):
    day: int
    activities: List[str]
    food: List[str]
    estimated_cost: str


class ItineraryResponse(BaseModel):
    destination: str
    days: int
    itinerary: List[DayPlan]
