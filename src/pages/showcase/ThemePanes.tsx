import type { ReactNode } from 'react'
import { cn } from '@ds'

export interface ThemePanesProps {
  /** Recebe o tema do painel para quem precisar escolher tons explícitos. */
  children: (theme: 'dark' | 'light') => ReactNode
  className?: string
}

/** Renderiza o mesmo conteúdo lado a lado nos dois temas (escopos `.dark` e `.light`). */
export function ThemePanes({ children, className }: ThemePanesProps) {
  return (
    <div className={cn('grid grid-cols-[repeat(auto-fit,minmax(min(100%,var(--tpl-grid-col)),1fr))] gap-4', className)}>
      {(['dark', 'light'] as const).map((theme) => (
        <div
          key={theme}
          data-theme-pane={theme}
          className={cn(theme, 'flex flex-col gap-5 rounded-lg bg-page p-6 text-fg-body inset-ring inset-ring-border-subtle')}
        >
          <span className="font-mono text-caption text-fg-muted">tema {theme === 'dark' ? 'escuro' : 'claro'}</span>
          {children(theme)}
        </div>
      ))}
    </div>
  )
}
