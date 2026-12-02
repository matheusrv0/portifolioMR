import type { CSSProperties, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const tagVariants = cva(
  'inline-flex items-center gap-(--tag-gap) rounded-pill font-sans leading-none tracking-ui whitespace-nowrap',
  {
    variants: {
      variant: {
        cobalt: 'bg-accent text-cream-100',
        sand: 'bg-pill text-fg-on-pill',
        glass: 'bg-glass text-fg-display inset-ring inset-ring-border-glass backdrop-blur-glass',
        outline: 'bg-transparent text-fg-body inset-ring inset-ring-outline-soft',
        code: 'bg-cobalt-alpha-18 text-cobalt-300 font-mono inset-ring inset-ring-cobalt-alpha-35',
      },
      size: {
        sm: 'py-(--tag-pad-y-sm) px-(--tag-pad-x-sm) text-(length:--tag-fs-sm)',
        md: 'py-(--tag-pad-y-md) px-(--tag-pad-x-md) text-(length:--tag-fs-md)',
        lg: 'py-(--tag-pad-y-lg) px-(--tag-pad-x-lg) text-(length:--tag-fs-lg)',
      },
    },
    defaultVariants: { variant: 'sand', size: 'md' },
  },
)

export interface TagProps extends VariantProps<typeof tagVariants> {
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

/**
 * Rótulo estático em pílula para categoria, stack e metadados. Não é clicável — para ação use <Button>.
 * Variantes: cobalt, sand (padrão), glass, outline, code (fonte mono, para stack).
 */
export function Tag({ variant = 'sand', size = 'md', children, className, style }: TagProps) {
  return (
    <span
      data-variant={variant}
      data-size={size}
      className={cn(tagVariants({ variant, size }), className)}
      style={style}
    >
      {children}
    </span>
  )
}
