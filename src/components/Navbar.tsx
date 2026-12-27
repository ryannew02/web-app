import { useState } from 'react'

interface NavbarProps {
  favoritesCount: number
  userListingsCount: number
  onListYourRV: () => void
}

const navLinks = [
  { label: 'RV Rentals', href: '#listings' },
  { label: 'Car Rentals', href: '#listings' },
  { label: 'Campgrounds', href: '#parks' },
]

export default function Navbar({ favoritesCount, userListingsCount, onListYourRV }: NavbarProps) {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white font-bold text-sm">
              W
            </span>
            <span className="font-serif text-xl font-bold text-gray-900">Wanderlust</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="text-gray-500 hover:text-gray-900 transition-colors text-sm font-medium"
                >
                  {link.label}
                </a>
              </li>
            ))}
            {favoritesCount > 0 && (
              <li>
                <a
                  href="#listings"
                  className="relative inline-flex items-center gap-1 text-gray-500 hover:text-gray-900 transition-colors text-sm font-medium"
                >
                  <svg className="h-4 w-4 fill-red-500 text-red-500" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  Favorites
                </a>
              </li>
            )}
            <li>
              <button
                type="button"
                onClick={onListYourRV}
                className="inline-flex items-center rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
              >
                List Your RV ({userListingsCount})
              </button>
            </li>
          </ul>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden flex flex-col justify-center items-center gap-1.5 w-8 h-8"
          >
            <span
              className={`block w-6 h-0.5 bg-gray-900 transition-all duration-300 ${
                open ? 'rotate-45 translate-y-[5px]' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-gray-900 transition-all duration-300 ${
                open ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-gray-900 transition-all duration-300 ${
                open ? '-rotate-45 -translate-y-[5px]' : ''
              }`}
            />
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            open ? 'max-h-80 pb-4' : 'max-h-0'
          }`}
        >
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-4 py-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors text-sm font-medium"
                >
                  {link.label}
                </a>
              </li>
            ))}
            {favoritesCount > 0 && (
              <li>
                <a
                  href="#listings"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-4 py-2 text-red-500 hover:bg-gray-100 transition-colors text-sm font-medium"
                >
                  <svg className="h-4 w-4 fill-red-500" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  Favorites ({favoritesCount})
                </a>
              </li>
            )}
            <li>
              <button
                type="button"
                onClick={() => { onListYourRV(); setOpen(false) }}
                className="mx-4 flex items-center justify-center rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
              >
                List Your RV ({userListingsCount})
              </button>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}
