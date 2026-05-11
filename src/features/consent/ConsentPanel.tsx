import { useEffect, useMemo, useReducer } from 'react'
import { SectionTitle } from '../../components/SectionTitle'
import { loadConsentState, saveConsentState } from './consentStorage'
import {
  CONSENT_CATEGORIES,
  NON_ESSENTIAL_CATEGORY_IDS,
  type CategoryPreference,
  type ConsentCategory,
  type ConsentCategoryId,
  type ConsentState,
} from './consentTypes'

type ConsentAction =
  | { type: 'acceptAll' }
  | { type: 'rejectNonEssential' }
  | { type: 'toggleCustomize' }
  | {
      type: 'setCategory'
      categoryId: ConsentCategoryId
      preference: CategoryPreference
    }

function consentReducer(
  state: ConsentState,
  action: ConsentAction,
): ConsentState {
  switch (action.type) {
    case 'acceptAll':
      return {
        ...state,
        categories: {
          ...state.categories,
          analytics: 'accepted',
          marketing: 'accepted',
          personalization: 'accepted',
        },
      }
    case 'rejectNonEssential': {
      const rejectedCategories: ConsentState['categories'] = {
        ...state.categories,
        essential: 'accepted',
      }
      NON_ESSENTIAL_CATEGORY_IDS.forEach((categoryId) => {
        rejectedCategories[categoryId] = 'rejected'
      })

      return {
        ...state,
        categories: rejectedCategories,
      }
    }
    case 'toggleCustomize':
      return {
        ...state,
        customizeOpen: !state.customizeOpen,
      }
    case 'setCategory':
      if (action.categoryId === 'essential') {
        return state
      }

      return {
        ...state,
        categories: {
          ...state.categories,
          [action.categoryId]: action.preference,
        },
      }
  }
}

function getCategoryPreferenceLabel(preference: CategoryPreference) {
  return preference === 'accepted' ? 'Allowed' : 'Off'
}

function ConsentStatusSummary({ state }: { state: ConsentState }) {
  const allowedCategories = CONSENT_CATEGORIES.filter(
    (category) => state.categories[category.id] === 'accepted',
  )

  return (
    <section
      aria-labelledby="consent-status-title"
      className="rounded-xl border border-teal-200 bg-teal-50/80 p-4 sm:p-5"
    >
      <p
        id="consent-status-title"
        className="text-sm font-semibold text-teal-950"
      >
        Currently allowed
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {allowedCategories.map((category) => (
          <span
            key={category.id}
            className="rounded-full border border-teal-200 bg-white px-3 py-1 text-xs font-medium text-teal-900 shadow-sm"
          >
            {category.label}
          </span>
        ))}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-teal-950/80">
        PingLoop can use {allowedCategories.length} of{' '}
        {CONSENT_CATEGORIES.length} preference categories for this browser.
      </p>
    </section>
  )
}

function ConsentActions({
  customizeOpen,
  onAcceptAll,
  onRejectNonEssential,
  onToggleCustomize,
}: {
  customizeOpen: boolean
  onAcceptAll: () => void
  onRejectNonEssential: () => void
  onToggleCustomize: () => void
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <button
        type="button"
        onClick={onAcceptAll}
        className="inline-flex min-h-11 items-center justify-center rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
      >
        Accept all
      </button>
      <button
        type="button"
        onClick={onRejectNonEssential}
        className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
      >
        Reject non-essential
      </button>
      <button
        type="button"
        aria-expanded={customizeOpen}
        aria-controls="consent-customize"
        onClick={onToggleCustomize}
        className="inline-flex min-h-11 items-center justify-center rounded-lg border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-900 transition hover:border-teal-300 hover:bg-teal-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
      >
        {customizeOpen ? 'Hide category controls' : 'Customize'}
      </button>
    </div>
  )
}

function ConsentCategoryRow({
  category,
  preference,
  onPreferenceChange,
}: {
  category: ConsentCategory
  preference: CategoryPreference
  onPreferenceChange: (
    categoryId: ConsentCategoryId,
    preference: CategoryPreference,
  ) => void
}) {
  const statusLabel = category.locked
    ? 'Always allowed'
    : getCategoryPreferenceLabel(preference)

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="gap-4 sm:flex sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-sm font-semibold text-slate-950">
              {category.label}
            </h3>
            <span
              className={[
                'rounded-full px-2.5 py-1 text-xs font-semibold',
                preference === 'accepted'
                  ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                  : 'bg-slate-100 text-slate-600 ring-1 ring-slate-200',
              ].join(' ')}
            >
              {statusLabel}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {category.description}
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-500">
            Examples: {category.examples}
          </p>
        </div>

        <div className="mt-4 flex shrink-0 gap-2 sm:mt-0">
          <button
            type="button"
            disabled={category.locked}
            aria-pressed={preference === 'accepted'}
            onClick={() => onPreferenceChange(category.id, 'accepted')}
            className={[
              'min-h-10 rounded-lg px-3 py-2 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700',
              preference === 'accepted'
                ? 'bg-teal-700 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
              category.locked ? 'cursor-not-allowed opacity-70' : '',
            ].join(' ')}
          >
            Allow
          </button>
          <button
            type="button"
            disabled={category.locked}
            aria-pressed={preference === 'rejected'}
            onClick={() => onPreferenceChange(category.id, 'rejected')}
            className={[
              'min-h-10 rounded-lg px-3 py-2 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700',
              preference === 'rejected'
                ? 'bg-slate-800 text-white shadow-sm'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50',
              category.locked ? 'cursor-not-allowed opacity-70' : '',
            ].join(' ')}
          >
            Turn off
          </button>
        </div>
      </div>
    </article>
  )
}

export function ConsentPanel() {
  const [state, dispatch] = useReducer(consentReducer, undefined, () =>
    loadConsentState(),
  )

  useEffect(() => {
    saveConsentState(state)
  }, [state])

  const acceptedNonEssentialCount = useMemo(
    () =>
      NON_ESSENTIAL_CATEGORY_IDS.filter(
        (categoryId) => state.categories[categoryId] === 'accepted',
      ).length,
    [state.categories],
  )

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <div className="space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-700">
            PingLoop
          </p>
          <div className="space-y-3">
            <SectionTitle>Smart consent preferences</SectionTitle>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600">
              Choose how this fictional messaging product can use browser data
              for insights, campaigns, and tailored communication defaults.
              Essential settings stay on so the demo can function.
            </p>
          </div>
          <ConsentActions
            customizeOpen={state.customizeOpen}
            onAcceptAll={() => dispatch({ type: 'acceptAll' })}
            onRejectNonEssential={() =>
              dispatch({ type: 'rejectNonEssential' })
            }
            onToggleCustomize={() => dispatch({ type: 'toggleCustomize' })}
          />
        </div>

        <ConsentStatusSummary state={state} />
      </div>

      <div
        id="consent-customize"
        className={state.customizeOpen ? 'space-y-3' : 'hidden'}
      >
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-slate-950">
              Category controls
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              {acceptedNonEssentialCount} of{' '}
              {NON_ESSENTIAL_CATEGORY_IDS.length} optional categories are
              currently allowed.
            </p>
          </div>
        </div>

        <div className="grid gap-3">
          {CONSENT_CATEGORIES.map((category) => (
            <ConsentCategoryRow
              key={category.id}
              category={category}
              preference={state.categories[category.id]}
              onPreferenceChange={(categoryId, preference) =>
                dispatch({ type: 'setCategory', categoryId, preference })
              }
            />
          ))}
        </div>
      </div>

      <p className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-500">
        Demo-only consent experience for product UI exploration. It is not
        legal advice and should not be used as a compliance template.
      </p>
    </div>
  )
}
