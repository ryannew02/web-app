const states = [
  { name: 'Alabama', count: 234 },
  { name: 'Alaska', count: 156 },
  { name: 'Arizona', count: 1102 },
  { name: 'Arkansas', count: 189 },
  { name: 'California', count: 3845 },
  { name: 'Colorado', count: 1567 },
  { name: 'Connecticut', count: 312 },
  { name: 'Florida', count: 2890 },
  { name: 'Georgia', count: 876 },
  { name: 'Hawaii', count: 198 },
  { name: 'Idaho', count: 445 },
  { name: 'Illinois', count: 723 },
  { name: 'Indiana', count: 345 },
  { name: 'Iowa', count: 267 },
  { name: 'Kansas', count: 198 },
  { name: 'Kentucky', count: 234 },
  { name: 'Louisiana', count: 289 },
  { name: 'Maine', count: 678 },
  { name: 'Maryland', count: 312 },
  { name: 'Massachusetts', count: 423 },
  { name: 'Michigan', count: 567 },
  { name: 'Minnesota', count: 445 },
  { name: 'Mississippi', count: 134 },
  { name: 'Missouri', count: 345 },
  { name: 'Montana', count: 534 },
  { name: 'Nebraska', count: 178 },
  { name: 'Nevada', count: 389 },
  { name: 'New Hampshire', count: 234 },
  { name: 'New Jersey', count: 267 },
  { name: 'New Mexico', count: 412 },
  { name: 'New York', count: 1234 },
  { name: 'North Carolina', count: 678 },
  { name: 'North Dakota', count: 89 },
  { name: 'Ohio', count: 456 },
  { name: 'Oklahoma', count: 267 },
  { name: 'Oregon', count: 1023 },
  { name: 'Pennsylvania', count: 534 },
  { name: 'Rhode Island', count: 78 },
  { name: 'South Carolina', count: 345 },
  { name: 'South Dakota', count: 156 },
  { name: 'Tennessee', count: 489 },
  { name: 'Texas', count: 1876 },
  { name: 'Utah', count: 892 },
  { name: 'Vermont', count: 234 },
  { name: 'Virginia', count: 567 },
  { name: 'Washington', count: 1345 },
  { name: 'West Virginia', count: 178 },
  { name: 'Wisconsin', count: 623 },
  { name: 'Wyoming', count: 234 },
  { name: 'District of Columbia', count: 45 },
]

export default function StateDirectory() {
  return (
    <section className="py-12 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900 leading-snug">
          Search RVs by State
        </h2>

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-x-6 gap-y-4">
          {states.map((state) => (
            <a
              key={state.name}
              href="#"
              className="group"
            >
              <p className="text-sm font-medium text-gray-900 group-hover:text-accent transition-colors">
                {state.name}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">
                {state.count.toLocaleString()} RV rentals
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}