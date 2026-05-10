import { useRef, type KeyboardEvent } from 'react'
import type { TabId } from '../types/tab'

const TABS: { id: TabId; label: string }[] = [
  { id: 'consent', label: 'Consent' },
  { id: 'gate', label: 'Access' },
  { id: 'book', label: 'Book' },
]

type FeatureTabListProps = {
  activeTab: TabId
  onTabChange: (tab: TabId) => void
}

export function FeatureTabList({
  activeTab,
  onTabChange,
}: FeatureTabListProps) {
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const focusIndex = (index: number) => {
    const n = TABS.length
    const i = ((index % n) + n) % n
    onTabChange(TABS[i].id)
    tabRefs.current[i]?.focus()
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const current = TABS.findIndex((t) => t.id === activeTab)
    if (current < 0) return

    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        e.preventDefault()
        focusIndex(current + 1)
        break
      case 'ArrowLeft':
      case 'ArrowUp':
        e.preventDefault()
        focusIndex(current - 1)
        break
      case 'Home':
        e.preventDefault()
        focusIndex(0)
        break
      case 'End':
        e.preventDefault()
        focusIndex(TABS.length - 1)
        break
      default:
        break
    }
  }

  return (
    <div
      role="tablist"
      aria-label="Feature demos"
      onKeyDown={handleKeyDown}
      className="flex flex-wrap gap-2 sm:gap-1"
    >
      {TABS.map((tab, index) => {
        const selected = activeTab === tab.id
        return (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[index] = el
            }}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={selected}
            aria-controls={`panel-${tab.id}`}
            tabIndex={selected ? 0 : -1}
            className={[
              'min-h-11 min-w-[5.5rem] rounded-lg border px-4 py-2 text-sm font-medium transition-colors duration-150',
              'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600',
              selected
                ? 'border-teal-600 bg-teal-50 text-teal-900 shadow-sm'
                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50',
            ].join(' ')}
            onClick={() => {
              onTabChange(tab.id)
              tabRefs.current[index]?.focus()
            }}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
