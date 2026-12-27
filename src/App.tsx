import { useState, useEffect, useRef, useCallback } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import PromoCards from './components/PromoCards'
import ListingCards from './components/ListingCards'
import NationalParks from './components/NationalParks'
import SignatureStays from './components/SignatureStays'
import PopularDestinations from './components/PopularDestinations'
import StateDirectory from './components/StateDirectory'
import Footer from './components/Footer'
import ListRvModal from './components/ListRvModal'
import { listings, type Listing, categories } from './data/listings'

const SERVICE_FEE = 50

export interface BookingModalProps {
  listing: Listing | null
  onClose: () => void
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('Popular')
  const [favorites, setFavorites] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('wanderlust_favorites')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null)
  const [nights, setNights] = useState(3)
  const [bookingConfirmed, setBookingConfirmed] = useState(false)
  const [showListRvModal, setShowListRvModal] = useState(false)
  const [userListings, setUserListings] = useState<Listing[]>(() => {
    try {
      const saved = localStorage.getItem('wanderlust_userListings')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const listingsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    localStorage.setItem('wanderlust_favorites', JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    localStorage.setItem('wanderlust_userListings', JSON.stringify(userListings))
  }, [userListings])

  useEffect(() => {
    const handleAddListing = (event: Event) => {
      const newListing = (event as CustomEvent).detail as Listing
      setUserListings((prev) => [...prev, newListing])
    }
    window.addEventListener('wanderlust:addListing', handleAddListing)
    return () => window.removeEventListener('wanderlust:addListing', handleAddListing)
  }, [])

  const toggleFavorite = useCallback((id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    )
  }, [])

  const removeUserListing = useCallback((id: number) => {
    setUserListings((prev) => prev.filter((l) => l.id !== id))
  }, [])

  const allListings = [...listings, ...userListings]

  const filteredListings = allListings.filter((l) => {
    const matchesCategory = activeFilter === 'All' || l.category === activeFilter || l.userCreated
    const query = searchQuery.toLowerCase().trim()
    const matchesSearch =
      query === '' ||
      l.title.toLowerCase().includes(query) ||
      l.location.toLowerCase().includes(query) ||
      l.state.toLowerCase().includes(query)
    return matchesCategory && matchesSearch
  })

  const scrollToListings = useCallback(() => {
    listingsRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const handleSearch = useCallback(
    (e?: React.FormEvent) => {
      e?.preventDefault()
      scrollToListings()
    },
    [scrollToListings]
  )

  const handleLocationClick = useCallback(
    (location: string, state: string) => {
      setSearchQuery(location + ', ' + state)
      scrollToListings()
    },
    [scrollToListings]
  )

  const openBookingModal = useCallback((listing: Listing) => {
    setSelectedListing(listing)
    setNights(3)
    setBookingConfirmed(false)
  }, [])

  const closeBookingModal = useCallback(() => {
    setSelectedListing(null)
    setBookingConfirmed(false)
  }, [])

  const confirmReservation = useCallback(() => {
    setBookingConfirmed(true)
  }, [])

  const imageOnError = useCallback(
    (e: React.SyntheticEvent<HTMLImageElement>) => {
      e.currentTarget.src = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=450&fit=crop'
    },
    []
  )

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar
        favoritesCount={favorites.length}
        userListingsCount={userListings.length}
        onListYourRV={() => setShowListRvModal(true)}
      />
      <main>
        <Hero
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSearchSubmit={handleSearch}
          onLocationClick={handleLocationClick}
        />
        <PromoCards imageOnError={imageOnError} />
        <div ref={listingsRef}>
          <ListingCards
            filteredListings={filteredListings}
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
            categories={categories}
            favorites={favorites}
            toggleFavorite={toggleFavorite}
            onOpenModal={openBookingModal}
            imageOnError={imageOnError}
            resultCount={filteredListings.length}
            userListings={userListings.map((l) => l.id)}
            onRemoveListing={removeUserListing}
          />
        </div>
        <NationalParks imageOnError={imageOnError} onLocationClick={handleLocationClick} />
        <SignatureStays imageOnError={imageOnError} onLocationClick={handleLocationClick} />
        <PopularDestinations onLocationClick={handleLocationClick} />
        <StateDirectory onLocationClick={handleLocationClick} />
      </main>
      <Footer />

      {/* Booking Modal */}
      {selectedListing && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
          onClick={closeBookingModal}
          role="dialog"
          aria-modal="true"
          aria-label="Booking details"
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <h2 className="font-serif text-2xl font-bold text-gray-900">
                {selectedListing.title}
              </h2>
              <button
                type="button"
                onClick={closeBookingModal}
                className="text-gray-400 hover:text-gray-600"
                aria-label="Close"
              >
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <img
              src={selectedListing.imageUrl}
              alt={selectedListing.title}
              className="mt-4 h-48 w-full rounded-xl object-cover"
              onError={imageOnError}
            />

            <div className="mt-4 space-y-3">
              <p className="text-gray-600">{selectedListing.description}</p>
              <div className="flex flex-wrap gap-3 text-sm text-gray-500">
                <span>Sleeps {selectedListing.sleeps}</span>
                <span>·</span>
                <span>{selectedListing.lengthFt} ft</span>
                <span>·</span>
                <span>{selectedListing.location}, {selectedListing.state}</span>
              </div>
              <div className="flex items-center gap-1">
                <svg className="h-4 w-4 text-emerald-500 fill-emerald-500" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                <span className="font-medium">{selectedListing.rating}</span>
                <span className="text-gray-500">({selectedListing.reviews} reviews)</span>
              </div>
            </div>

            <div className="mt-6 border-t border-gray-200 pt-4">
              <div className="flex items-center gap-4">
                <label className="text-sm font-medium text-gray-700">Nights:</label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setNights((n) => Math.max(1, n - 1))}
                    className="h-8 w-8 rounded-full border border-gray-300 text-lg font-medium hover:bg-gray-100"
                  >
                    −
                  </button>
                  <span className="w-8 text-center font-medium">{nights}</span>
                  <button
                    type="button"
                    onClick={() => setNights((n) => n + 1)}
                    className="h-8 w-8 rounded-full border border-gray-300 text-lg font-medium hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">${selectedListing.pricePerNight} x {nights} nights</span>
                  <span>${selectedListing.pricePerNight * nights}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Service fee</span>
                  <span>${SERVICE_FEE}</span>
                </div>
                <div className="flex justify-between border-t border-gray-200 pt-2 text-base font-bold">
                  <span>Total</span>
                  <span>${selectedListing.pricePerNight * nights + SERVICE_FEE}</span>
                </div>
              </div>

              {bookingConfirmed ? (
                <div className="mt-4 rounded-lg bg-emerald-50 p-4 text-center">
                  <svg className="mx-auto h-10 w-10 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <p className="mt-2 font-semibold text-emerald-700">Reservation Confirmed!</p>
                  <p className="text-sm text-emerald-600">
                    Your trip to {selectedListing.location}, {selectedListing.state} is booked.
                  </p>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={confirmReservation}
                  className="mt-4 w-full rounded-full bg-gray-900 py-3 text-sm font-semibold text-white hover:bg-gray-800 transition-colors"
                >
                  Confirm Reservation
                </button>
              )}
            </div>
          </div>
        </div>
      )}
      {/* List Your RV Modal */}
      {showListRvModal && (
        <ListRvModal
          onClose={() => setShowListRvModal(false)}
          onAddListing={(listing) => {
            window.dispatchEvent(new CustomEvent('wanderlust:addListing', { detail: listing }))
            setShowListRvModal(false)
          }}
        />
      )}
    </div>
  )
}
