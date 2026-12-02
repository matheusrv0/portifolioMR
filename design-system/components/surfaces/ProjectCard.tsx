import type { CSSProperties, KeyboardEvent, ReactNode } from 'react'
import { cn, type PreviewStateProps } from '../../lib/utils'

export interface ProjectCardProps extends PreviewStateProps {
  title: string
  description?: string
  /** URL do screenshot. Sem imagem, mostra o placeholder "screenshot do site". */
  image?: string
  /** Normalmente <Tag variant="code" size="sm">. */
  tags?: ReactNode[]
  /** Inclinação de repouso em graus (−4…4 no grid; até ±14 em pilhas). Endireita no hover. */
  tilt?: number
  /** Elemento à direita do título (ex.: um <Button size="sm">). */
  cta?: ReactNode
  /** Torna o card inteiro clicável (teclado: Enter ou Espaço). */
  onClick?: () => void
  className?: string
  style?: CSSProperties
}

/**
 * Card de projeto: screenshot, título, resumo e tags de stack. Inclinado em repouso, endireita e
 * sobe 6px no hover/foco. Com `onClick` vira um controle acessível (role="button").
 */
export function ProjectCard({
  title,
  description,
  image,
  tags = [],
  tilt = 0,
  onClick,
  cta,
  className,
  style,
  ...rest
}: ProjectCardProps) {
  const interactive = onClick !== undefined
  const handleKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!interactive) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onClick()
    }
  }

  return (
    <div
      {...rest}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={interactive ? title : undefined}
      onClick={onClick}
      onKeyDown={handleKey}
      className={cn(
        'group/project overflow-hidden rounded-lg bg-card font-sans rotate-(--tilt)',
        '[transition:rotate_var(--dur-base)_var(--ease-out),translate_var(--dur-base)_var(--ease-out),box-shadow_var(--dur-base)]',
        'ds-hover:rotate-0 ds-hover:translate-y-(--project-lift) ds-hover:shadow-float',
        'ds-focus:rotate-0 ds-focus:translate-y-(--project-lift) ds-focus:shadow-float ds-focus:outline-2 ds-focus:outline-offset-2 ds-focus:outline-selection',
        interactive ? 'cursor-pointer ds-active:scale-(--button-press-scale)' : 'cursor-default',
        className,
      )}
      style={{ '--tilt': `${tilt}deg`, ...style } as CSSProperties}
    >
      {image ? (
        <img src={image} alt={`Screenshot de ${title}`} className="block aspect-[4/3] w-full object-cover" />
      ) : (
        <div
          data-empty=""
          className="grid aspect-[4/3] place-items-center bg-(image:--grad-placeholder) font-mono text-caption text-placeholder"
        >
          screenshot do site
        </div>
      )}
      <div className="flex flex-col gap-3 p-(--project-body-pad)">
        <div className="flex items-center justify-between gap-3">
          <span className="text-title-lg font-medium tracking-heading text-fg-display">{title}</span>
          {cta}
        </div>
        {description ? (
          <p className="m-0 text-small leading-body text-pretty text-fg-muted">{description}</p>
        ) : null}
        {tags.length > 0 ? <div className="flex flex-wrap gap-2">{tags}</div> : null}
      </div>
    </div>
  )
}
