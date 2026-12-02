import type { CSSProperties } from 'react'
import { MousePointer2 } from 'lucide-react'
import { cn } from '../../lib/utils'

export interface CursorProps {
  className?: string
  style?: CSSProperties
}

/**
 * Seta de cursor preta com halo branco de 1px — o motivo "objeto sendo editado".
 * Peça interna de <Sticker> e <SelectionFrame>; decorativa.
 */
export function Cursor({ className, style }: CursorProps) {
  return (
    <MousePointer2
      aria-hidden="true"
      focusable="false"
      fill="currentColor"
      strokeWidth={1.5}
      className={cn('pointer-events-none text-cursor drop-shadow-(--cursor-halo)', className)}
      style={style}
    />
  )
}
