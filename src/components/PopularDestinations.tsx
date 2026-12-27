const destinations = [
  {
    location: 'Austin',
    state: 'TX',
    image: 'https://images.unsplash.com/photo-1531261260023-7eeffaec20df?w=600&h=600&fit=crop',
    count: 145,
  },
  {
    location: 'San Diego',
    state: 'CA',
    image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=600&h=600&fit=crop',
    count: 230,
  },
  {
    location: 'San Antonio',
    state: 'TX',
    image: 'https://images.unsplash.com/photo-1531261260023-7eeffaec20df?w=600&h=600&fit=crop',
    count: 98,
  },
  {
    location: 'Phoenix',
    state: 'AZ',
    image: 'https://images.unsplash.com/photo-1531261260023-7eeffaec20df?w=600&h=600&fit=crop',
    count: 175,
  },
  {
    location: 'Denver',
    state: 'CO',
    image: 'https://images.unsplash.com/photo-1531261260023-7eeffaec20df?w=600&h=600&fit=crop',
    count: 112,
  },
  {
    location: 'Orlando',
    state: 'FL',
    image: 'https://images.unsplash.com/photo-1531261260023-7eeffaec20df?w=600&h=600&fit=crop',
    count: 205,
  },
  {
    location: 'Los Angeles',
    state: 'CA',
    image: 'https://images.unsplash.com/photo-1531261260023-7eeffaec20df?w=600&h=600&fit=crop',
    count: 310,
  },
  {
    location: 'Las Vegas',
    state: 'NV',
    image: 'https://images.unsplash.com/photo-1531261260023-7eeffaec20df?w=600&h=600&fit=crop',
    count: 189,
  },
]

interface PopularDestinationsProps {
  onLocationClick: (location: string, state: string) => void
}

export default function PopularDestinations({ onLocationClick }: PopularDestinationsProps) {
  return (
    <section className="py-12 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 leading-snug">
            Explore popular destinations
          </h2>
          <p className="mt-2 text-base text-gray-500 max-w-2xl">
            Find RV rentals in the most popular travel destinations across the country.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {destinations.map((dest) => (
            <div
              key={dest.location}
              className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer"
              onClick={() => onLocationClick(dest.location, dest.state)}
            >
              <img
                src={dest.image}
                alt={dest.location}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=450&fit=crop'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-white">{dest.location}</h3>
                <p className="text-xs sm:text-sm text-white/80">{dest.count}+ rentals</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
