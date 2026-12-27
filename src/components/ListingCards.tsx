import { type Listing } from '../data/listings'
import FilterTabs from './FilterTabs'

interface ListingCardsProps {
  filteredListings: Listing[]
  activeFilter: string
  setActiveFilter: (filter: string) => void
  categories: string[]
  favorites: number[]
  toggleFavorite: (id: number) => void
  onOpenModal: (listing: Listing) => void
  imageOnError: (e: React.SyntheticEvent<HTMLImageElement>) => void
  resultCount: number
  userListings: number[]
  onRemoveListing?: (id: number) => void
}

export default function ListingCards({
  filteredListings,
  activeFilter,
  setActiveFilter,
  categories,
  favorites,
  toggleFavorite,
  onOpenModal,
  imageOnError,
  resultCount,
  userListings,
  onRemoveListing,
}: ListingCardsProps) {
  return (
    <section id="listings" className="py-12 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 leading-snug">
            Find the best RV rentals near you
          </h2>
          <p className="mt-2 text-base text-gray-500 max-w-2xl">
            Browse top-rated rentals with flexible cancellation and instant booking.
          </p>
        </div>
        <div className="mb-6">
          <FilterTabs
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
            categories={categories}
          />
        </div>
        {resultCount === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No listings found. Try a different search or filter.</p>
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map((item) => (
            <div
              key={item.id}
              className="group rounded-xl overflow-hidden border border-gray-200 bg-white transition-all hover:border-gray-300 cursor-pointer"
              onClick={() => onOpenModal(item)}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                  onError={imageOnError}
                />
                {item.rating >= 5.0 && (
                  <span className="absolute top-3 left-3 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
                    {item.reviews === 0 ? 'New' : 'Highly rated'}
                  </span>
                )}
                {userListings.includes(item.id) && (
                  <span className="absolute top-3 left-3 rounded-full bg-blue-500 px-2.5 py-0.5 text-xs font-medium text-white">
                    Your Listing
                  </span>
                )}
                {userListings.includes(item.id) && onRemoveListing ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onRemoveListing(item.id)
                    }}
                    className="absolute top-3 right-3 h-8 w-8 rounded-full bg-red-500/80 flex items-center justify-center hover:bg-red-500 transition-colors"
                    aria-label="Remove listing"
                  >
                    <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleFavorite(item.id)
                    }}
                    className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/80 flex items-center justify-center hover:bg-white transition-colors"
                    aria-label={favorites.includes(item.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    <svg
                      className={`h-5 w-5 ${favorites.includes(item.id) ? 'text-red-500 fill-red-500' : 'text-gray-700'}`}
                      fill={favorites.includes(item.id) ? 'currentColor' : 'none'}
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-bold text-base text-gray-900 line-clamp-2 leading-tight">{item.title}</h3>
                <p className="mt-1 text-sm text-gray-500">{item.category} · Sleeps {item.sleeps} · {item.lengthFt} ft</p>
                <p className="mt-0.5 text-sm text-gray-500">{item.location}, {item.state}</p>
                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <span className="text-base font-bold text-gray-900">${item.pricePerNight}</span>
                    <span className="text-sm text-gray-500">/night</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <svg className="h-4 w-4 text-emerald-500 fill-emerald-500" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    <span className="text-sm font-medium text-gray-900">{item.rating}</span>
                    <span className="text-sm text-gray-500">({item.reviews})</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <button className="inline-flex items-center rounded-full bg-gray-900 px-8 py-3 text-sm font-semibold text-white hover:bg-gray-800 transition-colors">
            View all rentals
          </button>
        </div>
      </div>
    </section>
  )
}
