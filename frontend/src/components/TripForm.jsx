// components/TripForm.jsx
// The main form where users enter their travel preferences.
// Calls the backend on submit and reports loading/error state to parent.

import { useState } from 'react'

// Icon components — inline SVGs keep bundle tiny
const MapPinIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
)

const WalletIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 12V8H6a2 2 0 0 1-2-2c0-1.1.9-2 2-2h12v4"/>
    <path d="M4 6v12c0 1.1.9 2 2 2h14v-4"/>
    <path d="M18 12a2 2 0 0 0 0 4h2v-4Z"/>
  </svg>
)

const CalendarIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2"/>
    <line x1="16" x2="16" y1="2" y2="6"/>
    <line x1="8" x2="8" y1="2" y2="6"/>
    <line x1="3" x2="21" y1="10" y2="10"/>
  </svg>
)

const SparkleIcon = () => (
  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
  </svg>
)

const LoadingSpinner = () => (
  <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
    <path className="opacity-75" fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
  </svg>
)

// Suggested destinations for quick-fill
const SUGGESTIONS = ['Paris, France', 'Bali, Indonesia', 'Goa, India', 'Tokyo, Japan', 'Santorini, Greece']

export default function TripForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({
    destination: '',
    budget: '',
    days: '',
    preferences: '',
  })

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Convert budget and days to numbers before sending
    onSubmit({
      destination: formData.destination.trim(),
      budget: parseFloat(formData.budget),
      days: parseInt(formData.days, 10),
      preferences: formData.preferences.trim(),
    })
  }

  const isValid =
    formData.destination &&
    formData.budget > 0 &&
    formData.days > 0 &&
    formData.preferences

  return (
    <div className="glass-card rounded-3xl p-8 md:p-10 shadow-2xl shadow-black/40 animate-fade-up opacity-anim delay-300">

      {/* Section header */}
      <div className="mb-8">
        <p className="font-mono text-xs text-dusk-300/70 uppercase tracking-[0.2em] mb-2">
          Plan your journey
        </p>
        <h2 className="font-display text-2xl md:text-3xl text-white font-semibold">
          Where do you want to go?
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Destination */}
        <div>
          <label className="travel-label">
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon /> Destination
            </span>
          </label>
          <input
            type="text"
            name="destination"
            value={formData.destination}
            onChange={handleChange}
            placeholder="e.g. Paris, Goa, Tokyo..."
            required
            className="travel-input"
          />
          {/* Quick suggestion pills */}
          <div className="flex flex-wrap gap-2 mt-3">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setFormData((p) => ({ ...p, destination: s }))}
                className="text-xs font-mono text-white/40 border border-white/10 px-2.5 py-1
                           rounded-lg hover:border-dusk-400/40 hover:text-dusk-300
                           transition-all duration-200"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Budget + Days — side by side on md+ */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="travel-label">
              <span className="inline-flex items-center gap-1.5">
                <WalletIcon /> Budget
              </span>
            </label>
            <input
              type="number"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              placeholder="e.g. 50000"
              min="1"
              required
              className="travel-input"
            />
            <p className="text-xs text-white/25 font-mono mt-1.5 ml-1">
              In your local currency
            </p>
          </div>

          <div>
            <label className="travel-label">
              <span className="inline-flex items-center gap-1.5">
                <CalendarIcon /> Number of Days
              </span>
            </label>
            <input
              type="number"
              name="days"
              value={formData.days}
              onChange={handleChange}
              placeholder="e.g. 5"
              min="1"
              max="30"
              required
              className="travel-input"
            />
            <p className="text-xs text-white/25 font-mono mt-1.5 ml-1">
              1 – 30 days
            </p>
          </div>
        </div>

        {/* Preferences */}
        <div>
          <label className="travel-label">
            <span className="inline-flex items-center gap-1.5">
              <SparkleIcon /> Travel Preferences
            </span>
          </label>
          <textarea
            name="preferences"
            value={formData.preferences}
            onChange={handleChange}
            placeholder="e.g. beaches, street food, history, adventure sports, museums..."
            required
            rows={3}
            className="travel-input resize-none"
          />
        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={loading || !isValid}
          className="btn-primary w-full flex items-center justify-center gap-3"
        >
          {loading ? (
            <>
              <LoadingSpinner />
              <span>Crafting your itinerary…</span>
            </>
          ) : (
            <>
              <SparkleIcon />
              <span>Generate Itinerary</span>
            </>
          )}
        </button>
      </form>
    </div>
  )
}
