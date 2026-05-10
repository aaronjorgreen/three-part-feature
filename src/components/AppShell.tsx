import { useState } from 'react'
import type { TabId } from '../types/tab'
import { BookPanelPlaceholder } from '../features/book/BookPanelPlaceholder'
import { ConsentPanelPlaceholder } from '../features/consent/ConsentPanelPlaceholder'
import { GatePanelPlaceholder } from '../features/gate/GatePanelPlaceholder'
import { Container } from './Container'
import { FeatureTabList } from './FeatureTabList'

/**
 * Only the active feature panel is mounted so each tab’s local state resets
 * when the user leaves and returns (aligns with Tab 3 “no persistence” and
 * clears selection when leaving that tab in a later phase).
 */
function ActiveFeaturePanel({ tab }: { tab: TabId }) {
  switch (tab) {
    case 'consent':
      return <ConsentPanelPlaceholder />
    case 'gate':
      return <GatePanelPlaceholder />
    case 'book':
      return <BookPanelPlaceholder />
  }
}

export function AppShell() {
  const [activeTab, setActiveTab] = useState<TabId>('consent')

  return (
    <div className="flex min-h-svh flex-col">
      <header className="sticky top-0 z-10 border-b border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-md supports-[backdrop-filter]:bg-white/85">
        <Container className="py-5 sm:py-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal-700">
            Triad Labs
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            UI feature demos
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Fictional product showcases for consent preferences, gated access,
            and studio booking—frontend-only previews for app teams.
          </p>
          <div className="mt-6">
            <FeatureTabList activeTab={activeTab} onTabChange={setActiveTab} />
          </div>
        </Container>
      </header>

      <main className="flex-1" id="main-content">
        <Container className="py-8 sm:py-10">
          <div
            role="tabpanel"
            id={`panel-${activeTab}`}
            aria-labelledby={`tab-${activeTab}`}
            tabIndex={0}
            className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8"
          >
            <ActiveFeaturePanel tab={activeTab} />
          </div>
        </Container>
      </main>
    </div>
  )
}
