import { AccessCodeForm } from './AccessCodeForm'
import { GateHero } from './GateHero'
import { InsiderContent } from './InsiderContent'
import { useGateAccess } from './useGateAccess'

export function GatePanel() {
  const { unlocked, error, submitCode, clearError } = useGateAccess()

  return (
    <div className="space-y-6">
      <GateHero unlocked={unlocked} />

      {unlocked ? (
        <InsiderContent />
      ) : (
        <AccessCodeForm
          error={error}
          onSubmit={submitCode}
          onDismissError={clearError}
        />
      )}

      <p className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-500">
        Unlock state is stored in this browser&apos;s{' '}
        <code className="rounded bg-slate-200/80 px-1 py-0.5 text-[0.7rem] text-slate-800">
          localStorage
        </code>{' '}
        for demo continuity across refresh. Clear site data to reset the gate.
      </p>
    </div>
  )
}
