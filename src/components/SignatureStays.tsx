const stays = [
  {
    location: 'Yosemite, CA',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&h=400&fit=crop',
    description: 'Experience the majesty of Yosemite Valley from your own private RV retreat, surrounded by ancient sequoias and granite cliffs.',
    thumbnails: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=100&h=70&fit=crop',
      'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=100&h=70&fit=crop',
      'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=100&h=70&fit=crop',
    ],
  },
  {
    location: 'Banff, Alberta',
    image: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?w=600&h=400&fit=crop',
    description: 'Wake up to turquoise lakes and snow-capped peaks in the heart of the Canadian Rockies.',
    thumbnails: [
      'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=100&h=70&fit=crop',
      'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=100&h=70&fit=crop',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=100&h=70&fit=crop',
    ],
  },
  {
    location: 'Sedona, AZ',
    image: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?w=600&h=400&fit=crop',
    description: 'Sleep under the stars among Sedona\'s iconic red rock formations and vortex energy sites.',
    thumbnails: [
      'https://images.unsplash.com/photo-1446046040813-9420f7de024e?w=100&h=70&fit=crop',
      'https://images.unsplash.com/photo-1446046040813-9420f7de024e?w=100&h=70&fit=crop',
      'https://images.unsplash.com/photo-1444491741275-3747c53c99b4?w=100&h=70&fit=crop',
    ],
  },
]

interface SignatureStaysProps {
  imageOnError: (e: React.SyntheticEvent<HTMLImageElement>) => void
  onLocationClick: (location: string, state: string) => void
}

export default function SignatureStays({ imageOnError, onLocationClick }: SignatureStaysProps) {
  return (
    <section className="py-12 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 leading-snug">
            Book an Outdoorsy signature stay
          </h2>
          <p className="mt-2 text-base text-gray-500 max-w-2xl">
            Experience the outdoors your way: from RV camping to rustic cabins and luxury glamping.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {stays.map((stay) => {
            const parts = stay.location.split(', ')
            return (
              <div
                key={stay.location}
                className="group rounded-xl overflow-hidden border border-gray-200 bg-white transition-all hover:border-gray-300 cursor-pointer"
                onClick={() => onLocationClick(parts[0], parts[1])}
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={stay.image}
                    alt={stay.location}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                    onError={imageOnError}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3">
                    <h3 className="font-serif text-xl font-bold text-white">{stay.location}</h3>
                  </div>
                  <button className="absolute bottom-3 right-3 inline-flex items-center rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-gray-900 hover:bg-gray-100 transition-colors">
                    Book now
                  </button>
                </div>

                {/* Thumbnail strip */}
                <div className="flex gap-2 p-3 border-t border-gray-100">
                  {stay.thumbnails.map((thumb, i) => (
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
                    View all
                  </span>
                </div>

                {/* Description */}
                <div className="px-4 pb-4">
                  <p className="text-sm text-gray-500 leading-relaxed">{stay.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
