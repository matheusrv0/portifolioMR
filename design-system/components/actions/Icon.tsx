import type { CSSProperties } from 'react'
import { cn } from '../../lib/utils'
import { ICONS, type IconName } from './icons'

export interface IconProps {
  /** Nome kebab-case do Lucide, registrado em `icons.ts`. */
  name: IconName
  /** Tamanho em pixels. Sem valor, usa o token `--icon-size` (20). */
  size?: number
  /** Cor do traço. Padrão: herda a cor do texto (`currentColor`). */
  color?: string
  className?: string
  style?: CSSProperties
}

/**
 * Ícone de linha do Lucide que herda a cor do texto. Decorativo (`aria-hidden`):
 * quando for o único conteúdo de um controle, dê um `aria-label` ao controle.
 * Nome desconhecido (fora da tipagem) vira um espaço vazio do mesmo tamanho — estado "vazio".
 */
export function Icon({ name, size, color = 'currentColor', className, style }: IconProps) {
  const Glyph = ICONS[name]
  const sizing = size === undefined ? 'size-(--icon-size)' : undefined
  const box = size === undefined ? undefined : { width: size, height: size }

  if (!Glyph) {
    return (
      <span
        aria-hidden="true"
        data-icon-missing={name}
        className={cn('inline-block flex-none', sizing, className)}
        style={{ ...box, ...style }}
      />
    )
  }

  return (
    <Glyph
      aria-hidden="true"
      focusable="false"
      data-icon={name}
      color={color}
      className={cn('inline-block flex-none', sizing, className)}
      style={{ ...box, ...style }}
    />
  )
}
