import type { CSSProperties, ReactNode } from 'react'
import { cn } from '../../lib/utils'
import { Cursor } from './Cursor'

export interface SelectionFrameProps {
  /** Título grande dentro do quadro tracejado. */
  title: ReactNode
  /** Pílula "arrastada" da esquerda com o cursor. */
  label?: ReactNode
  labelVariant?: 'cobalt' | 'sand'
  /** dark (bloco tinta, em páginas escuras) · light (bloco cinza, em páginas areia). */
  tone?: 'dark' | 'light'
  className?: string
  style?: CSSProperties
}

/**
 * Abertura de seção no estilo "objeto selecionado numa ferramenta de design".
 * Reserve margem à esquerda para a pílula: token `--frame-reserve` (120px no desktop, 80px no
 * celular); a pílula começa 10px dentro dessa reserva (`--frame-label-offset`).
 */
export function SelectionFrame({
  label,
  labelVariant = 'cobalt',
  title,
  tone = 'dark',
  className,
  style,
}: SelectionFrameProps) {
  return (
    <div
      className={cn(
        'relative inline-block rounded-lg border border-dashed border-selection p-(--frame-pad) font-sans',
        className,
      )}
      style={style}
    >
      <div
        className={cn(
          'rounded-lg p-(--frame-title-pad) text-(length:--fs-frame-title) font-medium leading-(--lh-frame) tracking-kicker',
          tone === 'light' ? 'bg-(image:--grad-tab-light) text-sand-200' : 'bg-(image:--grad-card-dark) text-cream-100',
        )}
      >
        {title}
      </div>
      {label ? (
        <div className="absolute top-1/2 left-(--frame-label-offset) -translate-y-[62%]">
          <span
            className={cn(
              'inline-block rounded-pill py-(--frame-label-pad-y) px-(--frame-label-pad-x) text-(length:--fs-frame-label) leading-none tracking-ui whitespace-nowrap',
              labelVariant === 'cobalt' ? 'bg-accent text-cream-100' : 'bg-pill text-fg-on-pill',
            )}
          >
            {label}
          </span>
          <Cursor className="absolute right-(--frame-cursor-right) bottom-(--frame-cursor-bottom) size-(--frame-cursor-size)" />
        </div>
      ) : null}
    </div>
  )
}
