# models/trip_model.py
# SQLAlchemy ORM model — maps the "trips" table in PostgreSQL

from sqlalchemy import Column, Integer, String, Float, Text, DateTime
from sqlalchemy.sql import func
from app.config.database import Base


class Trip(Base):
    __tablename__ = "trips"

    id = Column(Integer, primary_key=True, index=True)
    destination = Column(String(255), nullable=False)
    budget = Column(Float, nullable=False)
    days = Column(Integer, nullable=False)
    preferences = Column(Text, nullable=True)

    # Store the full itinerary JSON as text (simple & beginner-friendly)
    itinerary = Column(Text, nullable=True)

    # Auto-set timestamp when a row is created
    created_at = Column(DateTime(timezone=True), server_default=func.now())
