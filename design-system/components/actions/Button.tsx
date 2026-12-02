import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  CSSProperties,
  MouseEvent,
  ReactNode,
} from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn, type PreviewStateProps } from '../../lib/utils'
import { Icon } from './Icon'

const buttonVariants = cva(
  [
    'relative inline-flex items-center justify-center gap-(--button-gap) border-0 rounded-pill',
    'font-sans font-regular tracking-ui leading-none whitespace-nowrap no-underline cursor-pointer select-none',
    '[transition:translate_var(--dur-fast)_var(--ease-out),scale_var(--dur-fast)_var(--ease-out),filter_var(--dur-fast),box-shadow_var(--dur-base)]',
    'ds-hover:translate-y-(--button-lift) ds-hover:brightness-(--button-hover-brightness)',
    'ds-active:translate-y-0 ds-active:scale-(--button-press-scale)',
    'ds-focus:outline-2 ds-focus:outline-offset-2 ds-focus:outline-selection',
    'disabled:cursor-not-allowed disabled:opacity-(--button-disabled-opacity)',
    'aria-disabled:cursor-not-allowed aria-disabled:opacity-(--button-disabled-opacity)',
    'aria-busy:cursor-progress',
  ],
  {
    variants: {
      variant: {
        pill: 'bg-pill text-fg-on-pill ds-hover:shadow-pill',
        accent: 'bg-accent text-cream-100 ds-hover:shadow-pill',
        dark: 'bg-card-raised text-fg-display inset-ring inset-ring-border-subtle ds-hover:shadow-pill',
        ghost: 'bg-transparent text-fg-display inset-ring inset-ring-outline-strong',
      },
      size: {
        sm: 'py-(--button-pad-y-sm) px-(--button-pad-x-sm) text-(length:--button-fs-sm)',
        md: 'py-(--button-pad-y-md) px-(--button-pad-x-md) text-(length:--button-fs-md)',
        lg: 'py-(--button-pad-y-lg) px-(--button-pad-x-lg) text-(length:--button-fs-lg)',
      },
    },
    defaultVariants: { variant: 'pill', size: 'md' },
  },
)

type ButtonVariant = NonNullable<VariantProps<typeof buttonVariants>['variant']>
type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>['size']>

interface ButtonOwnProps extends PreviewStateProps {
  /** pill (areia, padrão) · accent (cobalto — um CTA principal por tela) · dark · ghost. */
  variant?: ButtonVariant
  size?: ButtonSize
  /** Ícone antes do texto. */
  icon?: ReactNode
  /** Ícone depois do texto. */
  iconRight?: ReactNode
  disabled?: boolean
  /** Ocupado: mostra spinner, marca `aria-busy` e ignora cliques. */
  loading?: boolean
  /** Selecionado (botão de alternância): pinta como `accent` e marca `aria-pressed`. */
  selected?: boolean
  onClick?: (event: MouseEvent<HTMLElement>) => void
  children?: ReactNode
  className?: string
  style?: CSSProperties
}

type NativeButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonOwnProps>
type NativeAnchorProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonOwnProps>

export type ButtonProps =
  | (ButtonOwnProps & NativeButtonProps & { href?: undefined })
  | (ButtonOwnProps & NativeAnchorProps & { href: string })

/**
 * Botão em pílula. Com `href` vira link (`<a>`), mantendo o mesmo visual.
 * Estados: hover (sobe 2px + brilho + sombra), active (escala .97), focus (contorno cobalto),
 * disabled, loading e selected.
 */
export function Button(props: ButtonProps) {
  const {
    variant = 'pill',
    size = 'md',
    icon,
    iconRight,
    disabled = false,
    loading = false,
    selected,
    onClick,
    children,
    className,
    style,
    ...rest
  } = props
  const inert = disabled || loading
  const classes = cn(buttonVariants({ variant: selected ? 'accent' : variant, size }), className)
  const content = (
    <>
      {loading ? <Icon name="loader-circle" className="animate-spin" /> : icon}
      {children}
      {iconRight}
    </>
  )
  const handleClick = (event: MouseEvent<HTMLElement>) => {
    if (inert) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }
  const stateAttrs = {
    'aria-busy': loading || undefined,
    'aria-pressed': selected === undefined ? undefined : selected,
    'data-variant': selected ? 'accent' : variant,
    'data-size': size,
  }

  if (rest.href !== undefined) {
    const { href, ...anchorRest } = rest as NativeAnchorProps & { href: string }
    return (
      <a
        {...anchorRest}
        {...stateAttrs}
        href={inert ? undefined : href}
        aria-disabled={inert || undefined}
        role={inert ? 'link' : undefined}
        onClick={handleClick}
        className={classes}
        style={style}
      >
        {content}
      </a>
    )
  }

  const { type = 'button', ...buttonRest } = rest as NativeButtonProps
  return (
    <button
      {...buttonRest}
      {...stateAttrs}
      type={type}
      disabled={disabled}
      onClick={handleClick}
      className={classes}
      style={style}
    >
      {content}
    </button>
  )
}
