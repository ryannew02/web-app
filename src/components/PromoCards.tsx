const promoCards = [
  {
    image: 'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?w=600&h=400&fit=crop',
    title: 'Less set up. More quality time.',
    subtitle: 'Gear up and hit the road in style.',
    cta: 'Get it delivered',
  },
  {
    image: 'https://images.unsplash.com/photo-1566974018552-6e0d5e8d9a11?w=600&h=400&fit=crop',
    title: 'Pick it up & hit the road',
    subtitle: 'Flexible pickup locations nationwide.',
    cta: 'Pick it up',
  },
  {
    image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&h=400&fit=crop',
    title: 'All New - we have those too.',
    subtitle: 'Explore our latest vehicle arrivals.',
    cta: 'Rent a car',
  },
  {
    image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&h=400&fit=crop',
    title: 'Insurance coverage is here',
    subtitle: 'Travel worry-free with full protection.',
    cta: 'Get covered',
  },
]

interface PromoCardsProps {
  imageOnError: (e: React.SyntheticEvent<HTMLImageElement>) => void
}

export default function PromoCards({ imageOnError }: PromoCardsProps) {
  return (
    <section className="py-8 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {promoCards.map((card) => (
            <div
              key={card.title}
              className="group relative rounded-xl overflow-hidden aspect-[4/3] cursor-pointer"
            >
              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                loading="lazy"
                onError={imageOnError}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                <h3 className="font-serif text-lg sm:text-xl font-bold text-white leading-tight">
                  {card.title}
                </h3>
                <p className="text-sm text-white/80 mt-1">{card.subtitle}</p>
                <button className="mt-3 inline-flex items-center rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-gray-900 hover:bg-gray-100 transition-colors">
                  {card.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
