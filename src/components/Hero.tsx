import type { FormEvent } from 'react'

interface HeroProps {
  searchQuery: string
  onSearchChange: (val: string) => void
  onSearchSubmit: (e?: FormEvent) => void
  onLocationClick: (location: string, state: string) => void
}

const quickLocations = [
  { label: 'California', location: 'San Francisco', state: 'CA' },
  { label: 'Colorado', location: 'Denver', state: 'CO' },
  { label: 'Texas', location: 'Austin', state: 'TX' },
]

export default function Hero({ searchQuery, onSearchChange, onSearchSubmit, onLocationClick }: HeroProps) {
  return (
    <section className="pt-24 pb-12 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero heading */}
        <div className="text-center mb-10">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 leading-tight tracking-tight">
            Find the best RV rentals
            <br />
            <span className="text-gray-500">near you</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Discover and book top-rated RVs, campers, and campsites across the United States.
          </p>
        </div>

        {/* Search bar */}
        <div className="max-w-3xl mx-auto">
          <form onSubmit={onSearchSubmit}>
            <div className="relative flex items-center">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={'Try "Family of 4 with a dog, California coast road trip"'}
                className="w-full rounded-full border border-gray-300 bg-white px-6 py-4 pr-32 text-base text-gray-900 placeholder-gray-400 focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-300 transition-shadow"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-gray-900 text-white flex items-center justify-center hover:bg-gray-800 transition-colors"
                aria-label="Search"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </form>
        </div>

        {/* Quick location pills */}
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {quickLocations.map((loc) => (
            <button
              key={loc.label}
              type="button"
              onClick={() => onLocationClick(loc.location, loc.state)}
              className="inline-flex items-center gap-1 rounded-full border border-gray-300 bg-white px-4 py-1.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              {loc.label}
            </button>
          ))}
        </div>

        {/* ChatGPT pill */}
        <div className="mt-4 text-center">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Plan with AI
          </button>
        </div>
      </div>
    </section>
  )
}
