import type { ReactNode } from 'react'

export interface ShowcaseSectionProps {
  id: string
  title: string
  description?: ReactNode
  children: ReactNode
}

/** Bloco do showcase com título âncora. */
export function ShowcaseSection({ id, title, description, children }: ShowcaseSectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-9 flex-col gap-6 border-t border-border-subtle py-8">
      <div className="flex flex-col gap-2">
        <h2 id={`${id}-title`} className="m-0 text-h2 font-medium tracking-heading text-fg-display">
          {title}
        </h2>
        {description ? <p className="m-0 max-w-(--tpl-closing-text-w) text-small text-fg-muted">{description}</p> : null}
      </div>
      {children}
    </section>
  )
}
