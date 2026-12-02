import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { DisplayHeading } from './DisplayHeading'
import { GlowBackground } from './GlowBackground'
import { SelectionFrame } from './SelectionFrame'
import { Sticker } from './Sticker'

describe('DisplayHeading', () => {
  it('padrão: h1, tamanho hero, centralizado, gradiente creme', () => {
    render(<DisplayHeading>Portfólio</DisplayHeading>)
    const heading = screen.getByRole('heading', { level: 1, name: 'Portfólio' })
    expect(heading).toHaveClass('text-hero', 'mr-display-grad')
    expect(heading.parentElement).toHaveClass('items-center', 'text-center')
  })

  it.each(['hero', 'display', 'h1'] as const)('tamanho %s', (size) => {
    render(<DisplayHeading size={size}>Título</DisplayHeading>)
    expect(screen.getByRole('heading')).toHaveClass(`text-${size}`)
  })

  it('align left', () => {
    render(<DisplayHeading align="left">Título</DisplayHeading>)
    expect(screen.getByRole('heading').parentElement).toHaveClass('items-start', 'text-left')
  })

  it.each([
    ['h2', 2],
    ['p', null],
  ] as const)('as %s', (as, level) => {
    render(<DisplayHeading as={as}>Título</DisplayHeading>)
    if (level === null) expect(screen.queryByRole('heading')).toBeNull()
    else expect(screen.getByRole('heading', { level })).toBeInTheDocument()
  })

  it('kicker e sticker', () => {
    render(
      <DisplayHeading kicker="Bem-vindo ao meu" sticker={<Sticker>2026</Sticker>}>
        Portfólio
      </DisplayHeading>,
    )
    expect(screen.getByText('Bem-vindo ao meu')).toBeInTheDocument()
    expect(screen.getByText('2026')).toBeInTheDocument()
  })

  it('sem kicker nem sticker, só o título', () => {
    const { container } = render(<DisplayHeading>Portfólio</DisplayHeading>)
    expect(container.firstElementChild?.children).toHaveLength(1)
  })
})

describe('GlowBackground', () => {
  it.each(['dusk', 'corner', 'side'] as const)('preset %s: chão escuro com escopo .dark', (preset) => {
    const { container } = render(<GlowBackground preset={preset}>conteúdo</GlowBackground>)
    const ground = container.firstElementChild
    expect(ground).toHaveAttribute('data-ground', preset)
    expect(ground).toHaveClass('dark')
    expect(ground?.className).toContain(`--glow-${preset}`)
  })

  it('light: chão areia com escopo .light', () => {
    const { container } = render(<GlowBackground light>conteúdo</GlowBackground>)
    const ground = container.firstElementChild
    expect(ground).toHaveAttribute('data-ground', 'light')
    expect(ground).toHaveClass('light')
    expect(ground).not.toHaveClass('dark')
  })

  it('grão ligado por padrão e desligável', () => {
    const { container, rerender } = render(<GlowBackground>conteúdo</GlowBackground>)
    expect(container.querySelector('.mr-grain')).toHaveAttribute('aria-hidden', 'true')
    rerender(<GlowBackground grain={false}>conteúdo</GlowBackground>)
    expect(container.querySelector('.mr-grain')).toBeNull()
  })

  it('renderiza os filhos', () => {
    render(<GlowBackground>conteúdo</GlowBackground>)
    expect(screen.getByText('conteúdo')).toBeInTheDocument()
  })
})

describe('SelectionFrame', () => {
  it('título com pílula cobalto e cursor', () => {
    const { container } = render(<SelectionFrame title="Sobre" label="Experiência" />)
    expect(screen.getByText('Sobre')).toHaveClass('text-cream-100')
    expect(screen.getByText('Experiência')).toHaveClass('bg-accent')
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it('pílula sand', () => {
    render(<SelectionFrame title="Sobre" label="Experiência" labelVariant="sand" />)
    expect(screen.getByText('Experiência')).toHaveClass('bg-pill')
  })

  it('tom light', () => {
    render(<SelectionFrame title="Sobre" tone="light" />)
    expect(screen.getByText('Sobre')).toHaveClass('text-sand-200')
  })

  it('sem label: sem pílula e sem cursor', () => {
    const { container } = render(<SelectionFrame title="Sobre" />)
    expect(container.querySelector('svg')).toBeNull()
    expect(container.querySelector('.rounded-pill')).toBeNull()
  })
})

describe('Sticker', () => {
  it('inclina −6° por padrão e o cursor compensa a inclinação', () => {
    const { container } = render(<Sticker>2026</Sticker>)
    expect((container.firstElementChild as HTMLElement).style.rotate).toBe('-6deg')
    expect(container.querySelector('svg')?.style.rotate).toBe('6deg')
  })

  it('rotate customizado', () => {
    const { container } = render(<Sticker rotate={-12}>2026</Sticker>)
    expect((container.firstElementChild as HTMLElement).style.rotate).toBe('-12deg')
  })

  it('cursor desligável', () => {
    const { container } = render(<Sticker cursor={false}>2026</Sticker>)
    expect(container.querySelector('svg')).toBeNull()
    expect(screen.getByText('2026')).toBeInTheDocument()
  })
})
