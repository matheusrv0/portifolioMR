import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from './Button'
import { Icon } from './Icon'

const VARIANTS = ['pill', 'accent', 'dark', 'ghost'] as const
const SIZES = ['sm', 'md', 'lg'] as const

describe('Button', () => {
  it('padrão: <button type="button">, variante pill, tamanho md', () => {
    render(<Button>Enviar</Button>)
    const button = screen.getByRole('button', { name: 'Enviar' })
    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveAttribute('data-variant', 'pill')
    expect(button).toHaveAttribute('data-size', 'md')
    expect(button).toHaveClass('bg-pill', 'rounded-pill')
  })

  it.each(VARIANTS.flatMap((variant) => SIZES.map((size) => [variant, size] as const)))(
    'variante %s × tamanho %s',
    (variant, size) => {
      render(
        <Button variant={variant} size={size}>
          Ok
        </Button>,
      )
      const button = screen.getByRole('button', { name: 'Ok' })
      expect(button).toHaveAttribute('data-variant', variant)
      expect(button).toHaveAttribute('data-size', size)
      expect(button.className).toContain(`--button-pad-x-${size}`)
    },
  )

  it('hover/active/focus: estilos ligados por pseudo-classe ou data-preview-state', () => {
    render(<Button data-preview-state="hover">Ok</Button>)
    const button = screen.getByRole('button')
    expect(button).toHaveAttribute('data-preview-state', 'hover')
    expect(button).toHaveClass('ds-hover:translate-y-(--button-lift)', 'ds-active:scale-(--button-press-scale)')
    expect(button).toHaveClass('ds-focus:outline-selection')
  })

  it('focus: recebe foco pelo teclado', async () => {
    render(<Button>Ok</Button>)
    await userEvent.tab()
    expect(screen.getByRole('button')).toHaveFocus()
  })

  it('clique chama onClick', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Ok</Button>)
    await userEvent.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('disabled: desabilitado e não chama onClick', async () => {
    const onClick = vi.fn()
    render(
      <Button disabled onClick={onClick}>
        Ok
      </Button>,
    )
    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
    await userEvent.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('loading: spinner, aria-busy e clique ignorado', async () => {
    const onClick = vi.fn()
    const { container } = render(
      <Button loading onClick={onClick}>
        Salvando
      </Button>,
    )
    const button = screen.getByRole('button', { name: 'Salvando' })
    expect(button).toHaveAttribute('aria-busy', 'true')
    expect(container.querySelector('[data-icon="loader-circle"]')).toHaveClass('animate-spin')
    await userEvent.click(button)
    expect(onClick).not.toHaveBeenCalled()
  })

  it('selected: pinta como accent e marca aria-pressed', () => {
    render(
      <>
        <Button selected>Atlas</Button>
        <Button selected={false}>Verde</Button>
      </>,
    )
    const on = screen.getByRole('button', { name: 'Atlas' })
    expect(on).toHaveAttribute('aria-pressed', 'true')
    expect(on).toHaveAttribute('data-variant', 'accent')
    expect(on).toHaveClass('bg-accent')
    expect(screen.getByRole('button', { name: 'Verde' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('sem selected não marca aria-pressed', () => {
    render(<Button>Ok</Button>)
    expect(screen.getByRole('button')).not.toHaveAttribute('aria-pressed')
  })

  it('icon e iconRight ficam antes e depois do texto', () => {
    render(
      <Button icon={<Icon name="mail" />} iconRight={<Icon name="arrow-up-right" />}>
        Contato
      </Button>,
    )
    const icons = screen.getByRole('button').querySelectorAll('[data-icon]')
    expect([...icons].map((icon) => icon.getAttribute('data-icon'))).toEqual(['mail', 'arrow-up-right'])
  })

  it('href: vira link com o mesmo visual', () => {
    render(
      <Button href="/design-system" variant="accent">
        Ver
      </Button>,
    )
    const link = screen.getByRole('link', { name: 'Ver' })
    expect(link).toHaveAttribute('href', '/design-system')
    expect(link).toHaveClass('bg-accent')
  })

  it('href + disabled: link inerte, sem href e com aria-disabled', async () => {
    const onClick = vi.fn()
    render(
      <Button href="/x" disabled onClick={onClick}>
        Ver
      </Button>,
    )
    const link = screen.getByRole('link', { name: 'Ver' })
    expect(link).not.toHaveAttribute('href')
    expect(link).toHaveAttribute('aria-disabled', 'true')
    await userEvent.click(link)
    expect(onClick).not.toHaveBeenCalled()
  })
})
