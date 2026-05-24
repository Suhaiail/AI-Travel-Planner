// components/DayCard.jsx
// Displays one day of the itinerary: activities, food, and estimated cost.

const ActivityIcon = () => (
  <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="3 11 22 2 13 21 11 13 3 11"/>
  </svg>
)

const ForkIcon = () => (
  <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/>
    <path d="M7 2v20"/>
    <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>
  </svg>
)

export default function DayCard({ day, activities, food, estimatedCost, index }) {
  // Stagger animation by card index
  const delayClass = `delay-${Math.min(index * 100 + 100, 500)}`

  // Color accent cycles through a small palette for visual variety
  const accents = [
    { dot: 'bg-dusk-400', border: 'border-dusk-500/30', text: 'text-dusk-300', badge: 'bg-dusk-500/15' },
    { dot: 'bg-ocean-400', border: 'border-ocean-500/30', text: 'text-ocean-300', badge: 'bg-ocean-500/15' },
    { dot: 'bg-sand-400',  border: 'border-sand-500/30',  text: 'text-sand-300',  badge: 'bg-sand-500/15'  },
  ]
  const accent = accents[index % accents.length]

  return (
    <div
      className={`glass-card-light rounded-2xl p-6 border ${accent.border}
                  animate-fade-up opacity-anim ${delayClass}
                  hover:bg-white/[0.07] transition-all duration-300`}
    >
      {/* Day header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <div className={`w-2 h-2 rounded-full ${accent.dot} shadow-lg`}
               style={{ boxShadow: `0 0 8px currentColor` }} />
          <h3 className="font-display text-lg font-semibold text-white">
            Day {day}
          </h3>
        </div>

        {/* Estimated cost badge */}
        {estimatedCost && (
          <span className={`${accent.badge} ${accent.text} font-mono text-xs
                            px-3 py-1 rounded-full border ${accent.border}`}>
            {estimatedCost}
          </span>
        )}
      </div>

      {/* Divider */}
      <div className="h-px bg-white/5 mb-5" />

      {/* Activities */}
      {activities && activities.length > 0 && (
        <div className="mb-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35 mb-3">
            Activities
          </p>
          <ul className="space-y-2">
            {activities.map((activity, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-white/75 leading-relaxed">
                <span className={`mt-0.5 ${accent.text} opacity-70`}>
                  <ActivityIcon />
                </span>
                {activity}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Food */}
      {food && food.length > 0 && (
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35 mb-3">
            Food &amp; Dining
          </p>
          <ul className="space-y-2">
            {food.map((meal, i) => (
              <li key={i} className="flex items-start gap-2.5 text-sm text-white/65 leading-relaxed">
                <span className="mt-0.5 text-sand-400/60">
                  <ForkIcon />
                </span>
                {meal}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
