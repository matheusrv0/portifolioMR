import type { CSSProperties, ReactNode } from 'react'
import { cn } from '../../lib/utils'
import { Cursor } from './Cursor'

export interface StickerProps {
  /** Inclinação em graus (padrão −6). */
  rotate?: number
  /** Mostra a seta de cursor no canto inferior direito (padrão: sim). */
  cursor?: boolean
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

/**
 * Chip de vidro fosco inclinado que sobrepõe um título grande (ano, tagline). Máximo um por tela.
 */
export function Sticker({ children, rotate = -6, cursor = true, className, style }: StickerProps) {
  return (
    <div
      className={cn('relative inline-block text-(length:--fs-sticker)', className)}
      style={{ rotate: `${rotate}deg`, ...style }}
    >
      <div className="rounded-md bg-(image:--grad-sticker) p-(--sticker-pad) font-sans text-[1em] font-semibold leading-none tracking-ui whitespace-nowrap text-cream-100 shadow-float inset-ring inset-ring-border-glass backdrop-blur-glass">
        {children}
      </div>
      {cursor ? (
        <Cursor
          className="absolute right-(--sticker-cursor-right) bottom-(--sticker-cursor-bottom) size-(--sticker-cursor-size)"
          style={{ rotate: `${-rotate}deg` }}
        />
      ) : null}
    </div>
  )
}
