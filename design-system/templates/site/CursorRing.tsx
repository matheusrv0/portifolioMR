import { useRef } from 'react'
import { useCursorLabel, useFrame } from './motion/frame'

/** Quanto o anel anda até o mouse a cada quadro (atraso visível, mas curto). */
const RING_EASE = 0.18

/**
 * Cursor em anel que segue o mouse com atraso e vira um círculo com rótulo ("Abrir") sobre a tela
 * da frente da pilha (S-16). Some em tela de toque (CSS) e com menos movimento.
 */
export function CursorRing() {
  const box = useRef<HTMLDivElement>(null)
  const position = useRef({ x: 0, y: 0, placed: false })
  const label = useCursorLabel()

  useFrame(({ clientX, clientY, pointerInside, reduced }) => {
    const element = box.current
    if (!element) return
    const p = position.current
    if (!p.placed && pointerInside) {
      p.x = clientX
      p.y = clientY
      p.placed = true
    }
    p.x += (clientX - p.x) * RING_EASE
    p.y += (clientY - p.y) * RING_EASE
    element.style.transform = `translate3d(${p.x}px, ${p.y}px, 0)`
    element.style.opacity = pointerInside && !reduced ? '1' : '0'
  })

  return (
    <div ref={box} className="site-cursor" aria-hidden="true">
      <div className="site-cursor-ring" data-open={label !== ''}>
        {label}
      </div>
    </div>
  )
}
