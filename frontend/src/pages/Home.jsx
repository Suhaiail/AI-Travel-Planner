// pages/Home.jsx
// The single page of the app.
// Sections: Hero → Form → Itinerary output

import { useState } from 'react'
import TripForm from '../components/TripForm'
import ItineraryCard from '../components/ItineraryCard'
import { generateItinerary } from '../services/api'

// ── Decorative background blobs ────────────────────────
function BackgroundOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Top-left deep violet blob */}
      <div
        className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full opacity-20 animate-float"
        style={{
          background: 'radial-gradient(circle, #7c3aed 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      {/* Top-right ocean blob */}
      <div
        className="absolute -top-20 right-0 w-[500px] h-[500px] rounded-full opacity-15 animate-float delay-300"
        style={{
          background: 'radial-gradient(circle, #2563eb 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />
      {/* Bottom-center warm gold blob */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full opacity-10 animate-float delay-500"
        style={{
          background: 'radial-gradient(circle, #d08530 0%, transparent 70%)',
          filter: 'blur(90px)',
        }}
      />
    </div>
  )
}

// ── Loading skeleton ────────────────────────────────────
function LoadingSkeleton() {
  return (
    <div className="animate-fade-in space-y-4">
      {/* Header skeleton */}
      <div className="glass-card rounded-3xl p-10 space-y-4">
        <div className="skeleton h-4 w-28 rounded-full" />
        <div className="skeleton h-10 w-3/4 rounded-xl" />
        <div className="skeleton h-4 w-1/3 rounded-full" />
        <div className="skeleton h-px w-full rounded-full mt-2" />
        <div className="skeleton h-4 w-full rounded-full" />
        <div className="skeleton h-4 w-2/3 rounded-full" />
      </div>
      {/* Card skeletons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="glass-card rounded-2xl p-6 space-y-3">
            <div className="flex justify-between">
              <div className="skeleton h-5 w-16 rounded-full" />
              <div className="skeleton h-5 w-20 rounded-full" />
            </div>
            <div className="skeleton h-px w-full rounded-full" />
            <div className="skeleton h-3 w-20 rounded-full" />
            <div className="skeleton h-4 w-full rounded-full" />
            <div className="skeleton h-4 w-5/6 rounded-full" />
            <div className="skeleton h-4 w-4/5 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Error banner ────────────────────────────────────────
function ErrorBanner({ message }) {
  return (
    <div className="glass-card border border-red-500/30 rounded-2xl p-5
                    flex items-start gap-4 animate-fade-in">
      <div className="w-8 h-8 rounded-xl bg-red-500/10 flex items-center justify-center flex-shrink-0">
        <svg className="w-4 h-4 text-red-400" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" x2="12" y1="8" y2="12"/>
          <line x1="12" x2="12.01" y1="16" y2="16"/>
        </svg>
      </div>
      <div>
        <p className="text-red-300 font-body text-sm font-medium mb-1">Something went wrong</p>
        <p className="text-red-400/70 font-mono text-xs leading-relaxed">{message}</p>
      </div>
    </div>
  )
}

// ── Main page component ─────────────────────────────────
export default function Home() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [itinerary, setItinerary] = useState(null)

  const handleGenerateItinerary = async (tripData) => {
    // Reset previous results/errors
    setError(null)
    setItinerary(null)
    setLoading(true)

    try {
      const data = await generateItinerary(tripData)
      setItinerary(data)

      // Smoothly scroll to results after a brief pause
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 100)
    } catch (err) {
      // Surface a readable error message
      const msg =
        err.response?.data?.detail ||
        err.message ||
        'Failed to connect to the server. Make sure the backend is running.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen">
      <BackgroundOrbs />

      <main className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pb-24">

        {/* ── Hero ───────────────────────────────────── */}
        <section className="pt-36 pb-16 text-center">
          {/* Eyebrow */}
          

          {/* Headline */}
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.05]
                         text-white mb-6 animate-fade-up opacity-anim delay-100">
            Plan your dream
            <br />
            <span className="text-gradient-gold italic">trip in seconds.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg text-white/45 font-body max-w-xl mx-auto leading-relaxed
                        animate-fade-up opacity-anim delay-200">
            Tell us where you want to go, your budget, and what you love — and our AI
            will craft a personalised day-by-day itinerary just for you.
          </p>

          {/* Decorative scroll hint */}
          <div className="mt-12 flex items-center justify-center gap-3 animate-fade-up opacity-anim delay-400">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-white/20" />
            <span className="font-mono text-xs text-white/25 tracking-widest uppercase">
              Fill in the form below
            </span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-white/20" />
          </div>
        </section>

        {/* ── Form ───────────────────────────────────── */}
        <section className="mb-12">
          <TripForm onSubmit={handleGenerateItinerary} loading={loading} />
        </section>

        {/* ── Results ────────────────────────────────── */}
        <section id="results">
          {loading && <LoadingSkeleton />}
          {error && !loading && <ErrorBanner message={error} />}
          {itinerary && !loading && <ItineraryCard itinerary={itinerary} />}
        </section>

      </main>
    </div>
  )
}
