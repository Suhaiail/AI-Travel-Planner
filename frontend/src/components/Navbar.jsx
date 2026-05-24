// components/Navbar.jsx
// Top navigation bar — clean, minimal, branded

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50">
      {/* Frosted glass bar */}
      <div
        className="mx-auto max-w-6xl mt-4 rounded-2xl glass-card px-6 py-3.5
                   flex items-center justify-between"
      >
        {/* Logo + wordmark */}
        <div className="flex items-center gap-3">
          {/* Compass icon */}
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-dusk-500 to-ocean-600
                          flex items-center justify-center shadow-lg shadow-dusk-500/30">
            <svg viewBox="0 0 24 24" fill="none" className="w-4.5 h-4.5 w-[18px] h-[18px]" stroke="currentColor"
                 strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"
                       fill="white" stroke="none"/>
            </svg>
          </div>
          <span className="font-display text-lg font-semibold tracking-wide text-white">
            Voyageur
          </span>
        </div>

        
       
      </div>
    </nav>
  )
}
