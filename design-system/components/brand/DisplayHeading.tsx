import type { CSSProperties, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const headingVariants = cva(
  'mr-display-grad m-0 pb-(--heading-pad-bottom) font-semibold leading-tight tracking-display',
  {
    variants: {
      size: {
        hero: 'text-hero',
        display: 'text-display',
        h1: 'text-h1',
      },
    },
    defaultVariants: { size: 'hero' },
  },
)

export interface DisplayHeadingProps extends VariantProps<typeof headingVariants> {
  /** Linha pequena acima do título ("Bem-vindo ao meu"). */
  kicker?: ReactNode
  align?: 'center' | 'left'
  /** Elemento (normalmente um <Sticker>) que sobrepõe a base do título. */
  sticker?: ReactNode
  /** Nível semântico. Padrão `h1`; use `h2` quando já houver um h1 na página. */
  as?: 'h1' | 'h2' | 'p'
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

/**
 * Título enorme com gradiente creme. Um por tela (hero ou fechamento).
 * Tamanhos: hero, display, h1. Alinhamento: center (padrão) ou left.
 */
export function DisplayHeading({
  kicker,
  children,
  size = 'hero',
  align = 'center',
  sticker,
  as: Tag = 'h1',
  className,
  style,
}: DisplayHeadingProps) {
  return (
    <div
      className={cn(
        'relative flex flex-col font-sans',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
      style={style}
    >
      {kicker ? (
        <div className="mb-(--heading-kicker-gap) text-(length:--fs-kicker) tracking-kicker text-fg-display">
          {kicker}
        </div>
      ) : null}
      <Tag className={headingVariants({ size })}>{children}</Tag>
      {sticker ? (
        <div className="absolute bottom-(--heading-sticker-offset) left-1/2 -translate-x-1/2">{sticker}</div>
      ) : null}
    </div>
  )
}
