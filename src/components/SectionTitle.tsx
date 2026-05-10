import type { ReactNode } from 'react'

type SectionTitleProps = {
  children: ReactNode
  id?: string
}

export function SectionTitle({ children, id }: SectionTitleProps) {
  return (
    <h2
      id={id}
      className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl"
    >
      {children}
    </h2>
  )
}
