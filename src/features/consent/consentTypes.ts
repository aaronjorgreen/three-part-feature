export type ConsentCategoryId =
  | 'essential'
  | 'analytics'
  | 'marketing'
  | 'personalization'

export type CategoryPreference = 'accepted' | 'rejected'

export type ConsentState = {
  categories: Record<ConsentCategoryId, CategoryPreference>
  customizeOpen: boolean
}

export type ConsentCategory = {
  id: ConsentCategoryId
  label: string
  description: string
  examples: string
  locked?: boolean
}

export const CONSENT_CATEGORIES: ConsentCategory[] = [
  {
    id: 'essential',
    label: 'Essential',
    description: 'Required for security, account sessions, and core messaging.',
    examples: 'Login protection, delivery routing, preference storage',
    locked: true,
  },
  {
    id: 'analytics',
    label: 'Analytics',
    description: 'Helps PingLoop understand feature usage and reliability.',
    examples: 'Aggregate screen views, crash signals, funnel health',
  },
  {
    id: 'marketing',
    label: 'Marketing',
    description: 'Allows campaign measurement and promotional message tuning.',
    examples: 'Offer attribution, campaign frequency, audience segments',
  },
  {
    id: 'personalization',
    label: 'Personalization',
    description:
      'Adapts product tips and communication defaults to user habits.',
    examples: 'Suggested channels, reminder timing, saved content themes',
  },
]

export const DEFAULT_CONSENT_STATE: ConsentState = {
  customizeOpen: false,
  categories: {
    essential: 'accepted',
    analytics: 'rejected',
    marketing: 'rejected',
    personalization: 'rejected',
  },
}

export const NON_ESSENTIAL_CATEGORY_IDS = CONSENT_CATEGORIES.filter(
  (category) => !category.locked,
).map((category) => category.id)
