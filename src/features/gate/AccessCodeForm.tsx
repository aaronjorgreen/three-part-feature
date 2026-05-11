import { useId, useState } from 'react'

export function AccessCodeForm({
  error,
  onSubmit,
  onDismissError,
}: {
  error: string | null
  onSubmit: (code: string) => void
  onDismissError: () => void
}) {
  const [value, setValue] = useState('')
  const errorId = useId()

  return (
    <section
      aria-labelledby="nexus-access-title"
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="space-y-2">
        <h3
          id="nexus-access-title"
          className="text-base font-semibold text-slate-950"
        >
          Enter access code
        </h3>
        <p className="text-sm leading-relaxed text-slate-600">
          Valid codes are compared after trimming whitespace and ignoring letter
          case—demo UX only; nothing leaves this browser.
        </p>
      </div>

      <form
        className="mt-6 space-y-4"
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit(value)
        }}
        noValidate
      >
        <div className="space-y-2">
          <label
            htmlFor="nexus-access-code"
            className="text-sm font-medium text-slate-800"
          >
            Access code
          </label>
          <input
            id="nexus-access-code"
            name="accessCode"
            type="text"
            autoComplete="off"
            spellCheck={false}
            value={value}
            onChange={(event) => {
              setValue(event.target.value)
              if (error) {
                onDismissError()
              }
            }}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            className={[
              'w-full min-h-11 rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 shadow-inner transition placeholder:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
              error
                ? 'border-red-300 focus-visible:outline-red-600'
                : 'border-slate-200 focus-visible:outline-violet-700',
            ].join(' ')}
            placeholder="Try your invite code"
          />
          {error ? (
            <p
              id={errorId}
              role="alert"
              className="text-sm font-medium text-red-700"
            >
              {error}
            </p>
          ) : null}
        </div>

        <button
          type="submit"
          className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-violet-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-violet-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 sm:w-auto"
        >
          Unlock insider view
        </button>
      </form>
    </section>
  )
}
