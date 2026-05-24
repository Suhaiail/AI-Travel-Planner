# config/database.py
# Sets up the database connection using SQLAlchemy
# If DATABASE_URL is not set, the app still runs — DB saving is optional

import os
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from dotenv import load_dotenv

load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL")

# Base class for all ORM models
Base = declarative_base()

# Only configure the engine if a DATABASE_URL is provided
if DATABASE_URL:
    engine = create_engine(DATABASE_URL)
    SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
else:
    engine = None
    SessionLocal = None


def get_db():
    """
    FastAPI dependency that yields a database session.
    Use in route functions like: db: Session = Depends(get_db)
    """
    if SessionLocal is None:
        yield None
        return
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def create_tables():
    """Create all tables defined in models (called on app startup)."""
    if engine:
        Base.metadata.create_all(bind=engine)
