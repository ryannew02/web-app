interface FilterTabsProps {
  activeFilter: string
  setActiveFilter: (filter: string) => void
  categories: string[]
}

export default function FilterTabs({ activeFilter, setActiveFilter, categories }: FilterTabsProps) {
  const tabs = [
    { label: 'All', icon: '' },
    ...categories.map((c) => ({ label: c, icon: c === 'Popular' ? '❤' : '' })),
  ]

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {tabs.map((tab) => (
        <button
          key={tab.label}
          type="button"
          onClick={() => setActiveFilter(tab.label)}
          className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            activeFilter === tab.label
              ? 'bg-gray-900 text-white'
              : 'bg-transparent border border-gray-300 text-gray-500 hover:border-gray-900 hover:text-gray-900'
          }`}
        >
          {tab.icon && <span className="text-sm">{tab.icon}</span>}
          {tab.label}
        </button>
      ))}
    </div>
  )
}
