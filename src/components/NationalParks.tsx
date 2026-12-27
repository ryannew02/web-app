const parks = [
  {
    name: 'Acadia',
    state: 'Maine',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&h=400&fit=crop',
    thumbnails: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=100&h=70&fit=crop',
      'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=100&h=70&fit=crop',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=100&h=70&fit=crop',
    ],
  },
  {
    name: 'Grand Canyon',
    state: 'Arizona',
    image: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=600&h=400&fit=crop',
    thumbnails: [
      'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=100&h=70&fit=crop',
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=100&h=70&fit=crop',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=100&h=70&fit=crop',
    ],
  },
  {
    name: 'Zion',
    state: 'Utah',
    image: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=600&h=400&fit=crop',
    thumbnails: [
      'https://images.unsplash.com/photo-1446046040813-9420f7de024e?w=100&h=70&fit=crop',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=100&h=70&fit=crop',
      'https://images.unsplash.com/photo-1444491741275-3747c53c99b4?w=100&h=70&fit=crop',
    ],
  },
]

interface NationalParksProps {
  imageOnError: (e: React.SyntheticEvent<HTMLImageElement>) => void
  onLocationClick: (location: string, state: string) => void
}

export default function NationalParks({ imageOnError, onLocationClick }: NationalParksProps) {
  return (
    <section id="parks" className="py-12 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 leading-snug">
            Explore rentals near National Parks
          </h2>
          <p className="mt-2 text-base text-gray-500 max-w-2xl">
            Cruise to epic locations in the comfort of an RV rental. From $45/night
          </p>
        </div>

        {/* Horizontal carousel */}
        <div className="relative group">
          {/* Left arrow */}
          <button
            type="button"
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-50"
            aria-label="Scroll left"
          >
            <svg className="h-5 w-5 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory">
            {parks.map((park) => (
              <div
                key={park.name}
                className="snap-start shrink-0 w-80 sm:w-96 rounded-xl overflow-hidden relative group/card cursor-pointer"
                onClick={() => onLocationClick(park.name, park.state)}
              >
                <div className="aspect-[3/4] relative">
                  <img
                    src={park.image}
                    alt={park.name}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover/card:scale-105"
                    loading="lazy"
                    onError={imageOnError}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <h3 className="font-serif text-2xl font-bold text-white">{park.name}</h3>
                    <p className="text-sm text-white/80">{park.state}</p>
                    <button className="mt-3 inline-flex items-center rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-gray-900 hover:bg-gray-100 transition-colors">
                      Book now
                    </button>
                  </div>
                </div>
                {/* Thumbnail strip */}
                <div className="flex gap-2 p-3 bg-white">
                  {park.thumbnails.map((thumb, i) => (
                    <img
                      key={i}
                      src={thumb}
                      alt=""
                      className="h-12 w-16 rounded-md object-cover"
                      loading="lazy"
                      onError={imageOnError}
                    />
                  ))}
                  <span className="h-12 flex items-center rounded-md bg-gray-100 px-2.5 text-xs font-medium text-gray-600 shrink-0">
                    +78
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Right arrow */}
          <button
            type="button"
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 h-10 w-10 rounded-full bg-white shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-gray-50"
            aria-label="Scroll right"
          >
            <svg className="h-5 w-5 text-gray-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
