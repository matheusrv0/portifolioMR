import type { CSSProperties, ReactNode } from 'react'
import { cn } from '../../lib/utils'

export interface FolderTabProps {
  /** light (areia, padrão) · dark (tinta). */
  tone?: 'light' | 'dark'
  /** Selo circular flutuante à direita (ex.: <Icon name="heart" />). */
  icon?: ReactNode
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

/**
 * Rótulo de seção em forma de aba de pasta: chip arredondado com uma borda traseira mais escura
 * deslocada para a direita. Fica acima de um <Card>.
 */
export function FolderTab({ tone = 'light', children, icon, className, style }: FolderTabProps) {
  const light = tone === 'light'
  return (
    <div
      data-tone={tone}
      className={cn('relative inline-flex w-fit items-center self-start gap-(--button-gap)', className)}
      style={style}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute inset-y-0 left-0 w-full translate-x-(--tab-offset) rounded-sm',
          light ? 'bg-sand-500' : 'bg-ink-500',
        )}
      />
      <span
        className={cn(
          'relative rounded-sm py-(--tab-pad-y) px-(--tab-pad-x) font-sans text-body leading-none tracking-ui',
          light ? 'bg-sand-300 text-fg-on-pill' : 'bg-ink-600 text-cream-100',
        )}
      >
        {children}
      </span>
      {icon ? (
        <span
          className={cn(
            'relative ml-(--tab-badge-overlap) grid size-(--tab-badge-size) place-items-center rounded-pill text-heart-500 shadow-pill',
            light ? 'bg-sand-200' : 'bg-ink-600',
          )}
        >
          {icon}
        </span>
      ) : null}
    </div>
  )
}
