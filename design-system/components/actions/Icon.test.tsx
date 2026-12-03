import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Icon } from './Icon'
import { ICONS, type IconName } from './icons'

const NAMES = Object.keys(ICONS) as IconName[]

describe('Icon', () => {
  it('registra os 13 ícones usados pelo sistema', () => {
    expect(NAMES).toHaveLength(13)
    expect(NAMES).toContain('linkedin')
  })

  it.each(NAMES)('%s: desenha um SVG decorativo', (name) => {
    const { container } = render(<Icon name={name} />)
    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('data-icon', name)
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveClass('size-(--icon-size)')
  })

  it('size explícito troca o token por largura/altura', () => {
    const { container } = render(<Icon name="heart" size={32} />)
    const svg = container.querySelector('svg')
    expect(svg).not.toHaveClass('size-(--icon-size)')
    const size = `${32}px`
    expect(svg?.style.width).toBe(size)
    expect(svg?.style.height).toBe(size)
  })

  it('color padrão herda o texto', () => {
    const { container } = render(<Icon name="heart" />)
    expect(container.querySelector('svg')).toHaveAttribute('stroke', 'currentColor')
  })

  it('vazio: nome não registrado vira um espaço do mesmo tamanho', () => {
    const { container } = render(<Icon name={'nao-existe' as IconName} />)
    expect(container.querySelector('svg')).toBeNull()
    const placeholder = container.querySelector('[data-icon-missing="nao-existe"]')
    expect(placeholder).toHaveAttribute('aria-hidden', 'true')
    expect(placeholder).toHaveClass('size-(--icon-size)')
  })
})
