import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Icon } from './Icon'
import { ICONS, type IconName } from './icons'

const NAMES = Object.keys(ICONS) as IconName[]

describe('Icon', () => {
  it('registra os 52 ícones usados pelo sistema', () => {
    expect(NAMES).toHaveLength(52)
    // Marcas das linhas de contato (desenhadas à parte: o Lucide não traz ícones de marca).
    for (const name of ['github', 'instagram', 'linkedin', 'whatsapp'] as const) expect(NAMES).toContain(name)
    // Usados pelo site (templates/site): setas, menu e fechar.
    for (const name of ['arrow-right', 'arrow-up', 'arrow-down', 'chevron-down', 'menu', 'x'] as const) expect(NAMES).toContain(name)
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
