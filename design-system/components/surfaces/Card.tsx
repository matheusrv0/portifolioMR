import type { CSSProperties, ReactNode } from 'react'
import { cn } from '../../lib/utils'

const TONES = {
  dark: 'dark bg-(image:--grad-card-dark) text-fg-body',
  light: 'light bg-card-light text-fg-on-light',
  glass: 'bg-glass text-fg-body inset-ring inset-ring-border-glass backdrop-blur-glass',
} as const

export interface CardProps {
  /** dark (gradiente sutil, padrão) · light (areia) · glass (desfocado com fio cobalto). */
  tone?: keyof typeof TONES
  /** Espaçamento interno. Passe um token (ex.: `var(--space-6)`); padrão `--card-pad` (56px). */
  padding?: number | string
  /** Raio. Passe um token (ex.: `var(--radius-lg)`); padrão `--radius-md`. */
  radius?: string
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

/**
 * Contêiner sem borda e sem sombra. O tom separa o card da página; `dark` e `light` também
 * definem o escopo de tema dos filhos.
 */
export function Card({ tone = 'dark', padding, radius, children, className, style }: CardProps) {
  return (
    <div
      data-tone={tone}
      className={cn('box-border rounded-md p-(--card-pad) font-sans', TONES[tone], className)}
      style={{
        ...(padding === undefined ? null : { padding }),
        ...(radius === undefined ? null : { borderRadius: radius }),
        ...style,
      }}
    >
      {children}
    </div>
  )
}
