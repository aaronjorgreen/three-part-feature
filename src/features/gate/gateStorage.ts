const STORAGE_KEY = 'triad-nexusseed-gate-v1'

type GatePersisted = {
  unlocked: boolean
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function validateGateState(value: unknown): GatePersisted | null {
  if (!isRecord(value)) {
    return null
  }

  if (typeof value.unlocked !== 'boolean') {
    return null
  }

  return { unlocked: value.unlocked }
}

export function loadGateUnlocked(): boolean {
  if (typeof window === 'undefined') {
    return false
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return false
    }

    return validateGateState(JSON.parse(raw))?.unlocked === true
  } catch {
    return false
  }
}

export function saveGateUnlocked(unlocked: boolean) {
  if (typeof window === 'undefined') {
    return
  }

  try {
    const payload: GatePersisted = { unlocked }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  } catch {
    // Ignore quota or private-mode failures; in-memory UI still works.
  }
}
