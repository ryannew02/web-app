const states = [
  { name: 'Alabama', code: 'AL', count: 45, image: 'https://images.unsplash.com/photo-1531261260023-7eeffaec20df?w=400&h=250&fit=crop' },
  { name: 'Arizona', code: 'AZ', count: 120, image: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=400&h=250&fit=crop' },
  { name: 'California', code: 'CA', count: 340, image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400&h=250&fit=crop' },
  { name: 'Colorado', code: 'CO', count: 150, image: 'https://images.unsplash.com/photo-1531261260023-7eeffaec20df?w=400&h=250&fit=crop' },
  { name: 'Florida', code: 'FL', count: 280, image: 'https://images.unsplash.com/photo-1531261260023-7eeffaec20df?w=400&h=250&fit=crop' },
  { name: 'Hawaii', code: 'HI', count: 95, image: 'https://images.unsplash.com/photo-1531261260023-7eeffaec20df?w=400&h=250&fit=crop' },
  { name: 'Maine', code: 'ME', count: 65, image: 'https://images.unsplash.com/photo-1531261260023-7eeffaec20df?w=400&h=250&fit=crop' },
  { name: 'Nevada', code: 'NV', count: 110, image: 'https://images.unsplash.com/photo-1531261260023-7eeffaec20df?w=400&h=250&fit=crop' },
  { name: 'New Mexico', code: 'NM', count: 75, image: 'https://images.unsplash.com/photo-1531261260023-7eeffaec20df?w=400&h=250&fit=crop' },
  { name: 'Texas', code: 'TX', count: 190, image: 'https://images.unsplash.com/photo-1531261260023-7eeffaec20df?w=400&h=250&fit=crop' },
  { name: 'Utah', code: 'UT', count: 130, image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=400&h=250&fit=crop' },
  { name: 'Washington', code: 'WA', count: 160, image: 'https://images.unsplash.com/photo-1531261260023-7eeffaec20df?w=400&h=250&fit=crop' },
]

interface StateDirectoryProps {
  onLocationClick: (location: string, state: string) => void
}

export default function StateDirectory({ onLocationClick }: StateDirectoryProps) {
  return (
    <section className="py-12 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 leading-snug">
            Browse RV rentals by state
          </h2>
          <p className="mt-2 text-base text-gray-500 max-w-2xl">
            Explore RV rentals across the United States. From coast to coast, find your perfect adventure.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {states.map((state) => (
            <div
              key={state.code}
              className="group relative rounded-lg overflow-hidden cursor-pointer aspect-[4/3]"
              onClick={() => onLocationClick(state.name, state.code)}
            >
              <img
                src={state.image}
                alt={state.name}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&h=450&fit=crop'
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-2">
                <p className="text-xs font-bold text-white">{state.code}</p>
                <p className="text-[10px] text-white/80">{state.count} rentals</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
