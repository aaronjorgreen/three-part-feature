import { useCallback, useState } from 'react'
import { VALID_ACCESS_CODES } from './nexusConfig'
import { loadGateUnlocked, saveGateUnlocked } from './gateStorage'

function normalizeCode(value: string) {
  return value.trim().toLowerCase()
}

function isValidAccessCode(candidate: string) {
  const normalized = normalizeCode(candidate)
  if (!normalized) {
    return false
  }

  return VALID_ACCESS_CODES.some((code) => normalizeCode(code) === normalized)
}

export function useGateAccess() {
  const [unlocked, setUnlocked] = useState(() => loadGateUnlocked())
  const [error, setError] = useState<string | null>(null)

  const submitCode = useCallback((rawCode: string) => {
    if (isValidAccessCode(rawCode)) {
      setUnlocked(true)
      saveGateUnlocked(true)
      setError(null)
      return
    }

    setError(
      'That access code is not recognized. Check spelling and try again.',
    )
  }, [])

  const clearError = useCallback(() => {
    setError(null)
  }, [])

  return { unlocked, error, submitCode, clearError }
}
