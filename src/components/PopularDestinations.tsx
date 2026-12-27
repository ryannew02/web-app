const destinations = [
  { name: 'Atlanta, GA', count: 751 },
  { name: 'Denver, CO', count: 1278 },
  { name: 'San Francisco, CA', count: 1447 },
  { name: 'Austin, TX', count: 523 },
  { name: 'Nashville, TN', count: 389 },
  { name: 'Seattle, WA', count: 912 },
  { name: 'Portland, OR', count: 834 },
  { name: 'Chicago, IL', count: 678 },
  { name: 'Phoenix, AZ', count: 445 },
  { name: 'Miami, FL', count: 567 },
  { name: 'New Orleans, LA', count: 312 },
  { name: 'Salt Lake City, UT', count: 689 },
]

export default function PopularDestinations() {
  return (
    <section className="py-12 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 leading-snug">
          Popular RV Rental Destinations
        </h2>
        <p className="mt-2 text-base text-gray-500 max-w-2xl">
          Discover the most popular locations for RV rentals across the country.
        </p>

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-6 gap-y-4">
          {destinations.map((dest) => (
            <a
              key={dest.name}
              href="#"
              className="group"
            >
              <p className="text-sm font-medium text-gray-900 group-hover:text-accent transition-colors">
                {dest.name}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                {dest.count.toLocaleString()} RV rentals
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}