import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Button } from '../actions/Button'
import { Icon } from '../actions/Icon'
import { Tag } from '../actions/Tag'
import { Card } from './Card'
import { FolderTab } from './FolderTab'
import { InfoList } from './InfoList'
import { ProfileCard } from './ProfileCard'
import { ProjectCard } from './ProjectCard'

describe('Card', () => {
  it.each([
    ['dark', 'dark'],
    ['light', 'light'],
    ['glass', null],
  ] as const)('tom %s', (tone, scope) => {
    render(<Card tone={tone}>conteúdo</Card>)
    const card = screen.getByText('conteúdo')
    expect(card).toHaveAttribute('data-tone', tone)
    if (scope) expect(card).toHaveClass(scope)
    else expect(card).not.toHaveClass('dark', 'light')
  })

  it('padrão: dark, padding e raio por token', () => {
    render(<Card>conteúdo</Card>)
    const card = screen.getByText('conteúdo')
    expect(card).toHaveAttribute('data-tone', 'dark')
    expect(card).toHaveClass('p-(--card-pad)', 'rounded-md')
    expect(card.style.padding).toBe('')
  })

  it('padding e radius sobrescrevem com tokens', () => {
    render(
      <Card padding="var(--space-6)" radius="var(--radius-lg)">
        conteúdo
      </Card>,
    )
    const card = screen.getByText('conteúdo')
    expect(card.style.padding).toBe('var(--space-6)')
    expect(card.style.borderRadius).toBe('var(--radius-lg)')
  })
})

describe('FolderTab', () => {
  it.each([
    ['light', 'bg-sand-300'],
    ['dark', 'bg-ink-600'],
  ] as const)('tom %s', (tone, fill) => {
    render(<FolderTab tone={tone}>Experiência</FolderTab>)
    expect(screen.getByText('Experiência')).toHaveClass(fill)
    expect(screen.getByText('Experiência').parentElement).toHaveAttribute('data-tone', tone)
  })

  it('selo com ícone', () => {
    render(<FolderTab icon={<Icon name="heart" />}>Stack</FolderTab>)
    const badge = screen.getByText('Stack').nextElementSibling
    expect(badge?.querySelector('[data-icon="heart"]')).not.toBeNull()
  })

  it('sem ícone, sem selo', () => {
    render(<FolderTab>Stack</FolderTab>)
    expect(screen.getByText('Stack').nextElementSibling).toBeNull()
  })
})

describe('InfoList', () => {
  const items = [
    { label: 'React', meta: 'Avançado', level: 4 },
    { label: 'Faculdade', meta: '2022–2025' },
  ]

  it('rótulos e metadados', () => {
    render(<InfoList items={items} />)
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('2022–2025')).toBeInTheDocument()
  })

  it('nível desenha 5 bolinhas, preenchidas até o nível', () => {
    render(<InfoList items={items} />)
    const dots = screen.getByRole('img', { name: 'Nível 4 de 5' }).children
    expect(dots).toHaveLength(5)
    expect([...dots].filter((dot) => dot.classList.contains('bg-accent'))).toHaveLength(4)
  })

  it.each([
    ['light', 'text-fg-on-light', 'bg-black-alpha-12'],
    ['dark', 'text-cream-100', 'bg-white-alpha-18'],
  ] as const)('tom %s', (tone, text, emptyDot) => {
    render(<InfoList items={items} tone={tone} />)
    expect(screen.getByText('React')).toHaveClass(text)
    const dots = [...screen.getByRole('img').children]
    expect(dots.at(-1)).toHaveClass(emptyDot)
  })

  it('vazio: mostra o texto padrão', () => {
    render(<InfoList items={[]} />)
    expect(screen.getByText('Nada por aqui ainda.')).toHaveAttribute('data-empty')
  })

  it('vazio: texto customizado', () => {
    render(<InfoList items={[]} emptyLabel="Sem experiência listada." />)
    expect(screen.getByText('Sem experiência listada.')).toBeInTheDocument()
  })
})

describe('ProfileCard', () => {
  it('nome, cargo e contatos em lista', () => {
    render(
      <ProfileCard
        name="Matheus Rondon"
        role="Web Developer"
        contacts={[
          { icon: <Icon name="mail" />, label: 'contato@exemplo.dev' },
          { icon: <Icon name="github" />, label: 'github.com/exemplo' },
        ]}
      />,
    )
    expect(screen.getByText('Matheus Rondon')).toBeInTheDocument()
    expect(screen.getByText('Web Developer')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
  })

  it('com foto: imagem com texto alternativo', () => {
    render(<ProfileCard name="Matheus Rondon" photo="/foto.jpg" />)
    expect(screen.getByRole('img', { name: 'Foto de Matheus Rondon' })).toHaveAttribute('src', '/foto.jpg')
  })

  it('vazio: sem foto mostra o placeholder e sem contatos não mostra lista', () => {
    render(<ProfileCard name="Matheus Rondon" />)
    expect(screen.getByText('foto')).toHaveAttribute('data-empty')
    expect(screen.queryByRole('list')).toBeNull()
  })
})

describe('ProjectCard', () => {
  it('título, descrição, tags e cta', () => {
    render(
      <ProjectCard
        title="Atlas Studio"
        description="Site institucional"
        tags={[
          <Tag key="next" variant="code" size="sm">
            Next.js
          </Tag>,
        ]}
        cta={<Button size="sm">Ver</Button>}
      />,
    )
    expect(screen.getByText('Atlas Studio')).toBeInTheDocument()
    expect(screen.getByText('Site institucional')).toBeInTheDocument()
    expect(screen.getByText('Next.js')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Ver' })).toBeInTheDocument()
  })

  it('vazio: sem imagem mostra o placeholder', () => {
    render(<ProjectCard title="Atlas" />)
    expect(screen.getByText('screenshot do site')).toHaveAttribute('data-empty')
  })

  it('com imagem: screenshot com texto alternativo', () => {
    render(<ProjectCard title="Atlas" image="/atlas.png" />)
    expect(screen.getByRole('img', { name: 'Screenshot de Atlas' })).toBeInTheDocument()
  })

  it('tilt vira a variável --tilt e endireita no hover/foco', () => {
    const { container } = render(<ProjectCard title="Atlas" tilt={-4} />)
    const card = container.firstElementChild as HTMLElement
    expect(card.style.getPropertyValue('--tilt')).toBe('-4deg')
    expect(card).toHaveClass('rotate-(--tilt)', 'ds-hover:rotate-0', 'ds-focus:rotate-0')
  })

  it('estático: sem role de botão e fora da ordem de tab', () => {
    render(<ProjectCard title="Atlas" />)
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('interativo: clique, Enter e Espaço chamam onClick', async () => {
    const onClick = vi.fn()
    render(<ProjectCard title="Atlas" onClick={onClick} />)
    const card = screen.getByRole('button', { name: 'Atlas' })
    expect(card).toHaveAttribute('tabindex', '0')
    await userEvent.click(card)
    card.focus()
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard(' ')
    expect(onClick).toHaveBeenCalledTimes(3)
  })

  it('preview state repassado (hover/focus/active forçados no showcase)', () => {
    const { container } = render(<ProjectCard title="Atlas" data-preview-state="focus" />)
    expect(container.firstElementChild).toHaveAttribute('data-preview-state', 'focus')
  })
})
