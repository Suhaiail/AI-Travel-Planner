// services/api.js
// Central place for all API calls.
// Using Axios for cleaner request/response handling vs raw fetch.

import axios from 'axios'

// Base URL pointing to our FastAPI backend
const API_BASE_URL = 'http://127.0.0.1:8000'

// Create a reusable Axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 60000, // 60 second timeout — Gemini can take a moment
})

/**
 * Generate an AI travel itinerary.
 *
 * @param {Object} tripData - Travel preferences
 * @param {string} tripData.destination - e.g. "Goa"
 * @param {number} tripData.budget - e.g. 15000
 * @param {number} tripData.days - e.g. 3
 * @param {string} tripData.preferences - e.g. "beaches, nightlife, seafood"
 * @returns {Promise<Object>} Structured itinerary response
 */
export const generateItinerary = async (tripData) => {
  const response = await api.post('/generate-itinerary', tripData)
  return response.data
}

export default api
