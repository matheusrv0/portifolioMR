import { Fragment, type CSSProperties, type ReactNode } from 'react'
import { cn } from '../../lib/utils'

export interface InfoListItem {
  label: ReactNode
  /** Texto pequeno à direita (ano, nível). */
  meta?: ReactNode
  icon?: ReactNode
  /** 0–5: desenha bolinhas cobalto de nível. */
  level?: number
}

export interface InfoListProps {
  items: InfoListItem[]
  /** light (texto escuro, sobre areia — padrão) · dark (texto creme, sobre tinta). */
  tone?: 'light' | 'dark'
  /** Texto exibido quando `items` está vazio. */
  emptyLabel?: ReactNode
  className?: string
  style?: CSSProperties
}

const LEVELS = [1, 2, 3, 4, 5] as const

/**
 * Lista de duas colunas rótulo/meta para experiência, stack e formação. Fica dentro de um <Card>
 * logo abaixo de uma <FolderTab>.
 */
export function InfoList({ items, tone = 'light', emptyLabel = 'Nada por aqui ainda.', className, style }: InfoListProps) {
  const fg = tone === 'light' ? 'text-fg-on-light' : 'text-cream-100'
  const muted = tone === 'light' ? 'text-fg-on-light-muted' : 'text-fg-muted'

  if (items.length === 0) {
    return (
      <p data-empty="" className={cn('m-0 font-sans text-label', muted, className)} style={style}>
        {emptyLabel}
      </p>
    )
  }

  return (
    <div
      className={cn(
        'grid grid-cols-[auto_1fr] items-baseline gap-x-(--info-col-gap) gap-y-(--info-row-gap) font-sans',
        className,
      )}
      style={style}
    >
      {items.map((item, index) => (
        <Fragment key={index}>
          <div className={cn('flex items-center gap-3 text-title font-medium tracking-title', fg)}>
            {item.icon}
            {item.label}
            {item.level == null ? null : (
              <span role="img" aria-label={`Nível ${item.level} de 5`} className="inline-flex gap-1">
                {LEVELS.map((n) => (
                  <i
                    key={n}
                    className={cn(
                      'size-(--info-dot-size) rounded-pill',
                      n <= (item.level ?? 0) ? 'bg-accent' : tone === 'light' ? 'bg-black-alpha-12' : 'bg-white-alpha-18',
                    )}
                  />
                ))}
              </span>
            )}
          </div>
          <div className={cn('text-label', muted)}>{item.meta}</div>
        </Fragment>
      ))}
    </div>
  )
}
