# services/gemini_service.py
# This module handles all communication with the Google Gemini API.
# It builds a structured prompt and parses the JSON response.

import os
import json
import re
from google import genai
from dotenv import load_dotenv
from fastapi import HTTPException

load_dotenv()

# Initialize the Gemini client with your API key from .env
client = genai.Client(api_key=os.getenv("GOOGLE_API_KEY"))

# Model to use — gemini-2.5-flash is fast and capable
GEMINI_MODEL = "gemini-2.5-flash"


def build_prompt(destination: str, budget: float, days: int, preferences: str) -> str:
    """
    Constructs the prompt sent to Gemini.
    The prompt forces Gemini to respond with ONLY valid JSON — no markdown, no extra text.
    """
    return f"""You are a professional travel planner. Generate a detailed travel itinerary.

Destination: {destination}
Total Budget: {budget} (in local currency)
Number of Days: {days}
Traveler Preferences: {preferences}

IMPORTANT: Respond with ONLY valid JSON. No markdown. No explanation. No backticks.

Use exactly this format:
{{
  "destination": "{destination}",
  "days": {days},
  "itinerary": [
    {{
      "day": 1,
      "activities": ["Activity 1", "Activity 2", "Activity 3"],
      "food": ["Breakfast: ...", "Lunch: ...", "Dinner: ..."],
      "estimated_cost": "₹XXXX"
    }}
  ]
}}

Make it realistic, specific, and tailored to the preferences provided.
Include {days} day objects in the itinerary array."""


def clean_json_response(text: str) -> str:
    """
    Cleans up Gemini's response in case it wraps JSON in markdown code blocks.
    We strip ```json ... ``` fences if present.
    """
    # Remove markdown code fences if Gemini ignores the instruction
    text = text.strip()
    text = re.sub(r"^```(?:json)?\s*", "", text)
    text = re.sub(r"\s*```$", "", text)
    return text.strip()


def generate_itinerary(destination: str, budget: float, days: int, preferences: str) -> dict:
    """
    Main function: sends the prompt to Gemini and returns a parsed itinerary dict.
    Raises HTTPException if anything goes wrong.
    """
    prompt = build_prompt(destination, budget, days, preferences)

    try:
        # Send the prompt to Gemini
        response = client.models.generate_content(
            model=GEMINI_MODEL,
            contents=prompt,
        )

        raw_text = response.text

        # Clean and parse the JSON response
        clean_text = clean_json_response(raw_text)
        itinerary_data = json.loads(clean_text)

        return itinerary_data

    except json.JSONDecodeError as e:
        # Gemini returned something that isn't valid JSON
        raise HTTPException(
            status_code=500,
            detail=f"Gemini returned invalid JSON: {str(e)}"
        )
    except Exception as e:
        # Catch-all for API errors, network issues, etc.
        raise HTTPException(
            status_code=500,
            detail=f"Error calling Gemini API: {str(e)}"
        )
