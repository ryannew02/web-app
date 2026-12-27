import { useState } from 'react'
import FilterTabs from './FilterTabs'

interface ListingCardProps {
  title: string
  type: string
  sleeps: number
  length: string
  location: string
  price: number
  rating: number
  reviewCount: number
  image: string
  badge?: string
}

const ListingCard = ({ title, type, sleeps, length, location, price, rating, reviewCount, image, badge }: ListingCardProps) => {
  const [liked, setLiked] = useState(false)

  return (
    <div className="group rounded-xl overflow-hidden border border-gray-200 bg-white transition-all hover:border-gray-300">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        {badge && (
          <span className="absolute top-3 left-3 rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
            {badge}
          </span>
        )}
        <button
          type="button"
          onClick={() => setLiked(!liked)}
          className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/80 flex items-center justify-center hover:bg-white transition-colors"
          aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg
            className={`h-5 w-5 ${liked ? 'text-red-500 fill-red-500' : 'text-gray-700'}`}
            fill={liked ? 'currentColor' : 'none'}
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={`h-1.5 w-1.5 rounded-full ${i === 0 ? 'bg-white' : 'bg-white/50'}`}
            />
          ))}
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-base text-gray-900 line-clamp-2 leading-tight">{title}</h3>
        <p className="mt-1 text-sm text-gray-500">{type} · Sleeps {sleeps} · {length}</p>
        <p className="mt-0.5 text-sm text-gray-500">{location}</p>
        <div className="mt-3 flex items-center justify-between">
          <div>
            <span className="text-base font-bold text-gray-900">${price}</span>
            <span className="text-sm text-gray-500">/night</span>
          </div>
          <div className="flex items-center gap-1">
            <svg className="h-4 w-4 text-emerald-500 fill-emerald-500" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span className="text-sm font-medium text-gray-900">{rating}</span>
            <span className="text-sm text-gray-500">({reviewCount})</span>
          </div>
        </div>
      </div>
    </div>
  )
}

const listings: ListingCardProps[] = [
  {
    title: 'Luxury 2025 Grand Design Lineage 25ft Class C for Florida Adventures',
    type: 'Class C', sleeps: 3, length: '25 ft', location: 'St. Petersburg, FL',
    price: 335, rating: 5.0, reviewCount: 6,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=450&fit=crop',
    badge: 'Highly rated',
  },
  {
    title: 'Spacious 2024 Winnebago Revel 4x4 Off-Grid Camper Van',
    type: 'Camper Van', sleeps: 2, length: '19 ft', location: 'Boulder, CO',
    price: 249, rating: 4.9, reviewCount: 42,
    image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=600&h=450&fit=crop',
  },
  {
    title: 'Vintage Airstream Travel Trailers — Classic Style, Modern Comfort',
    type: 'Travel Trailer', sleeps: 4, length: '30 ft', location: 'Savannah, GA',
    price: 189, rating: 4.8, reviewCount: 28,
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&h=450&fit=crop',
    badge: 'Super Host',
  },
  {
    title: 'Family-Friendly 2023 Forest River XLR 32ft Fifth Wheel',
    type: 'Fifth Wheel', sleeps: 6, length: '32 ft', location: 'Austin, TX',
    price: 275, rating: 4.7, reviewCount: 15,
    image: 'https://images.unsplash.com/photo-1566974018552-6e0d5e8d9a11?w=600&h=450&fit=crop',
  },
  {
    title: 'Cozy 2022 Thor Sequence 9S Pop-Up Camper for Weekend Getaways',
    type: 'Pop-Up', sleeps: 3, length: '22 ft', location: 'Asheville, NC',
    price: 145, rating: 4.9, reviewCount: 31,
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&h=450&fit=crop',
  },
  {
    title: 'Premium 2025 Jayco Redhawk 31KS Class C Motorhome',
    type: 'Class C', sleeps: 8, length: '33 ft', location: 'San Diego, CA',
    price: 425, rating: 5.0, reviewCount: 9,
    image: 'https://images.unsplash.com/photo-1517856497829-3047e3fffa41?w=600&h=450&fit=crop',
    badge: 'New',
  },
]

export default function ListingCards() {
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
          <FilterTabs />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((item) => (
            <ListingCard key={item.title} {...item} />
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