import { useState } from 'react'

const tabs = [
  { label: 'Popular', icon: '❤' },
  { label: 'Camper van', icon: '' },
  { label: 'Pets', icon: '' },
  { label: 'Value', icon: '' },
  { label: 'Vintage', icon: '' },
  { label: 'Small trailer', icon: '' },
  { label: 'Cars', icon: '' },
]

export default function FilterTabs() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {tabs.map((tab, i) => (
        <button
          key={tab.label}
          type="button"
          onClick={() => setActiveTab(i)}
          className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
            i === activeTab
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