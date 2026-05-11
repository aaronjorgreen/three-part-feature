import {
  CONSENT_CATEGORIES,
  DEFAULT_CONSENT_STATE,
  type CategoryPreference,
  type ConsentCategoryId,
  type ConsentState,
} from './consentTypes'

const STORAGE_KEY = 'triad-pingloop-consent-v1'
const VALID_PREFERENCES: CategoryPreference[] = ['accepted', 'rejected']

function cloneDefaultState(): ConsentState {
  return {
    customizeOpen: DEFAULT_CONSENT_STATE.customizeOpen,
    categories: { ...DEFAULT_CONSENT_STATE.categories },
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isPreference(value: unknown): value is CategoryPreference {
  return (
    typeof value === 'string' &&
    VALID_PREFERENCES.includes(value as CategoryPreference)
  )
}

function validateConsentState(value: unknown): ConsentState | null {
  if (!isRecord(value) || !isRecord(value.categories)) {
    return null
  }

  const storedCategories = value.categories
  const categories = CONSENT_CATEGORIES.reduce(
    (nextCategories, category) => {
      const storedPreference = storedCategories[category.id]
      nextCategories[category.id] = isPreference(storedPreference)
        ? storedPreference
        : DEFAULT_CONSENT_STATE.categories[category.id]
      return nextCategories
    },
    {} as Record<ConsentCategoryId, CategoryPreference>,
  )

  categories.essential = 'accepted'

  return {
    categories,
    customizeOpen:
      typeof value.customizeOpen === 'boolean'
        ? value.customizeOpen
        : DEFAULT_CONSENT_STATE.customizeOpen,
  }
}

export function loadConsentState(): ConsentState {
  if (typeof window === 'undefined') {
    return cloneDefaultState()
  }

  try {
    const rawState = window.localStorage.getItem(STORAGE_KEY)
    if (!rawState) {
      return cloneDefaultState()
    }

    return validateConsentState(JSON.parse(rawState)) ?? cloneDefaultState()
  } catch {
    return cloneDefaultState()
  }
}

export function saveConsentState(state: ConsentState) {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Ignore quota or private-mode failures; the in-memory UI still works.
  }
}
