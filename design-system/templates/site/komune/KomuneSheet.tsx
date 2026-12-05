import { useEffect, useRef, type ReactNode } from 'react'

export interface KomuneSheetProps {
  /** Nome da folha para leitores de tela. */
  label: string
  onClose: () => void
  children: ReactNode
  /** `orange` = apresentação do Marketplace (topo laranja). */
  tone?: 'plain' | 'orange'
}

/**
 * Folha que sobe de baixo, por cima da tela do app (compra, contratação, criar evento). Recebe o foco
 * ao abrir; Esc ou um toque fora fecham.
 */
export function KomuneSheet({ label, onClose, children, tone = 'plain' }: KomuneSheetProps) {
  const panel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    panel.current?.focus({ preventScroll: true })
  }, [])

  return (
    <div
      className="kmn-sheet-layer"
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return
        event.stopPropagation()
        onClose()
      }}
    >
      <button type="button" className="kmn-scrim" aria-label="Fechar" tabIndex={-1} onClick={onClose} />
      <div ref={panel} className="kmn-sheet" data-tone={tone} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1}>
        <span className="kmn-grabber" aria-hidden="true" />
        {children}
      </div>
    </div>
  )
}
