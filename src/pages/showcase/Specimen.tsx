import type { ReactNode } from 'react'
import { cn } from '@ds'

export interface SpecimenProps {
  label: string
  children: ReactNode
  className?: string
}

/** Uma amostra rotulada (ex.: "hover", "disabled"). */
export function Specimen({ label, children, className }: SpecimenProps) {
  return (
    <figure className={cn('m-0 flex flex-col items-start gap-2', className)}>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
      <figcaption className="font-mono text-caption text-fg-muted">{label}</figcaption>
    </figure>
  )
}
