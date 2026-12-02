import type { CSSProperties, ReactNode } from 'react'
import { cn } from '../../lib/utils'

const PRESETS = {
  dusk: '[background:var(--glow-dusk),var(--ink-800)]',
  corner: '[background:var(--glow-corner),var(--ink-800)]',
  side: '[background:var(--glow-side),var(--ink-800)]',
} as const

export interface GlowBackgroundProps {
  /** dusk (hero) · corner (páginas de conteúdo) · side (fechamento). Ignorado quando `light`. */
  preset?: keyof typeof PRESETS
  /** Troca para o chão claro (gradiente areia). */
  light?: boolean
  /** Granulado de filme por cima (padrão: sim). */
  grain?: boolean
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

/**
 * Fundo de seção em largura total: tinta + brilhos azul/cinza desfocados + grão, ou areia quando `light`.
 * Também define o escopo de tema dos filhos (`.dark` ou `.light`), então o texto semântico
 * dentro dele sempre contrasta com o chão.
 */
export function GlowBackground({
  preset = 'dusk',
  light = false,
  grain = true,
  children,
  className,
  style,
}: GlowBackgroundProps) {
  return (
    <div
      data-ground={light ? 'light' : preset}
      className={cn(
        'relative isolate overflow-hidden',
        light ? 'light bg-(image:--grad-light-page)' : ['dark', PRESETS[preset]],
        className,
      )}
      style={style}
    >
      {grain ? <div aria-hidden="true" className="mr-grain pointer-events-none absolute inset-0" /> : null}
      <div className="relative z-2 h-full">{children}</div>
    </div>
  )
}
