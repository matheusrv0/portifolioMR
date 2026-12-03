import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { CaseView } from './CaseView'
import { contactLinks } from './contacts'
import { EXAMPLE_CONTENT, PROJECTS, type PortfolioContent, type PortfolioProject } from './data'
import { PortfolioTemplate } from './PortfolioTemplate'

let scrollTo: ReturnType<typeof vi.spyOn>

beforeEach(() => {
  // jsdom não implementa rolagem.
  scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined)
})

afterEach(() => {
  vi.unstubAllGlobals()
})

const BASE: PortfolioContent = {
  ...EXAMPLE_CONTENT,
  name: 'Fulana de Tal',
  role: 'Dev Front-end',
  about: { title: 'Olá!', paragraphs: ['Primeiro parágrafo de teste.'], highlight: 'Destaque de teste.' },
  contacts: {},
  experience: [],
  stack: [{ label: 'Svelte' }],
  specialties: [{ label: 'Acessibilidade' }],
  education: [{ label: 'Sistemas de Informação', meta: 'Formada' }],
  projects: [],
  projectsEmpty: 'Projetos em breve.',
}

const SIMPLE_PROJECT: PortfolioProject = {
  id: 'simples',
  name: 'Projeto Simples',
  type: 'Landing page',
  stack: ['Vue'],
  year: '2026',
  text: 'Texto do projeto simples.',
}

const content = (overrides: Partial<PortfolioContent> = {}): PortfolioContent => ({ ...BASE, ...overrides })

describe('PortfolioTemplate — conteúdo de exemplo (CA-13)', () => {
  it('sem content, mostra o exemplo do showcase', () => {
    render(<PortfolioTemplate navPosition="static" />)
    expect(screen.getByRole('heading', { name: 'Portfólio' })).toBeInTheDocument()
    expect(screen.getByText(PROJECTS[0].bold as string)).toBeInTheDocument()
    const nav = screen.getByRole('navigation', { name: 'Seções' })
    expect(within(nav).getAllByRole('button')).toHaveLength(4)
  })

  it('filtro: selecionar um projeto mostra só ele; clicar de novo limpa', async () => {
    render(<PortfolioTemplate navPosition="static" />)
    await userEvent.click(screen.getByRole('button', { name: 'Atlas', pressed: false }))
    expect(screen.getByRole('button', { name: 'Atlas', pressed: true })).toBeInTheDocument()
    expect(screen.queryByText(PROJECTS[1].bold as string)).toBeNull()
    await userEvent.click(screen.getByRole('button', { name: 'Atlas', pressed: true }))
    expect(screen.getByText(PROJECTS[1].bold as string)).toBeInTheDocument()
  })
})

describe('PortfolioTemplate — conteúdo do site', () => {
  it('CA-02: textos, stack e formação vêm do content', () => {
    render(<PortfolioTemplate content={content()} navPosition="static" />)
    expect(screen.getAllByText('Fulana de Tal').length).toBeGreaterThan(0)
    expect(screen.getByRole('heading', { name: 'Olá!' })).toBeInTheDocument()
    expect(screen.getByText(/Primeiro parágrafo de teste\./)).toBeInTheDocument()
    expect(screen.getByText('Destaque de teste.')).toBeInTheDocument()
    expect(screen.getByText('Svelte')).toBeInTheDocument()
    expect(screen.getByText('Sistemas de Informação')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Dev Front-end' })).toBeInTheDocument()
  })

  it('CA-03: sem projetos, mostra "em breve" sem filtros, cards nem pilha', () => {
    render(<PortfolioTemplate content={content()} navPosition="static" />)
    expect(screen.getByText('Projetos em breve.')).toBeInTheDocument()
    expect(screen.queryAllByRole('button', { pressed: false })).toHaveLength(0)
    expect(screen.queryByRole('button', { name: /^Abrir / })).toBeNull()
    expect(screen.queryByText('screenshot do site')).toBeNull()
  })

  it('borda: sem experiência, o bloco "Experiência" some', () => {
    render(<PortfolioTemplate content={content()} navPosition="static" />)
    expect(screen.queryByText('Experiência')).toBeNull()
    // "Stack" segue aparecendo no menu e na aba do bloco.
    expect(screen.getAllByText('Stack').length).toBeGreaterThan(1)
  })

  it('CA-14: com os quatro blocos vazios, a seção Stack e o item "Stack" do menu somem', () => {
    render(
      <PortfolioTemplate
        content={content({ stack: [], specialties: [], education: [], projects: [SIMPLE_PROJECT] })}
        navPosition="static"
      />,
    )
    expect(document.getElementById('stack')).toBeNull()
    const nav = screen.getByRole('navigation', { name: 'Seções' })
    expect(within(nav).queryByRole('button', { name: 'Stack' })).toBeNull()
    expect(within(nav).getAllByRole('button')).toHaveLength(3)
  })

  it('CA-04: com um projeto, abre o case e volta; um projeto só não tem filtro', async () => {
    render(<PortfolioTemplate content={content({ projects: [SIMPLE_PROJECT] })} navPosition="static" />)
    expect(screen.queryAllByRole('button', { pressed: false })).toHaveLength(0)
    await userEvent.click(screen.getByRole('button', { name: 'Abrir Projeto Simples' }))
    expect(screen.getByRole('heading', { name: 'Projeto Simples' })).toBeInTheDocument()
    expect(screen.getByText('Landing page')).toBeInTheDocument()
    expect(screen.getByText('2026')).toBeInTheDocument()
    expect(screen.getByText('Vue')).toBeInTheDocument()
    expect(screen.getByText('Texto do projeto simples.')).toBeInTheDocument()
    const back = screen.getAllByRole('button', { name: 'Projetos' }).find((button) => !button.closest('nav'))
    await userEvent.click(back as HTMLElement)
    expect(screen.getByRole('button', { name: 'Abrir Projeto Simples' })).toBeInTheDocument()
  })

  it('CA-06: sem contatos, o fechamento mostra só o texto e o crachá não tem linhas', () => {
    render(<PortfolioTemplate content={content()} navPosition="static" />)
    expect(screen.queryAllByRole('link')).toHaveLength(0)
    expect(screen.getByText(EXAMPLE_CONTENT.closing.text)).toBeInTheDocument()
  })

  it('CA-06: só o GitHub preenchido, só ele aparece', () => {
    render(<PortfolioTemplate content={content({ contacts: { github: 'fulana', email: '  ' } })} navPosition="static" />)
    const links = screen.getAllByRole('link')
    expect(links.length).toBeGreaterThan(0)
    for (const link of links) expect(link).toHaveAttribute('href', 'https://github.com/fulana')
  })

  it('CA-08: o menu rola até a seção e marca o item ativo', async () => {
    render(<PortfolioTemplate content={content()} navPosition="static" />)
    const nav = screen.getByRole('navigation', { name: 'Seções' })
    await userEvent.click(within(nav).getByRole('button', { name: 'Stack' }))
    expect(within(nav).getByRole('button', { name: 'Stack' })).toHaveAttribute('aria-current', 'true')
    await vi.waitFor(() => expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: 'smooth' })))
  })

  it('borda: com movimento reduzido, a rolagem não é suave', async () => {
    vi.stubGlobal('matchMedia', (query: string) => ({ matches: query.includes('reduce') }))
    render(<PortfolioTemplate content={content()} navPosition="static" />)
    const nav = screen.getByRole('navigation', { name: 'Seções' })
    await userEvent.click(within(nav).getByRole('button', { name: 'Contato' }))
    await vi.waitFor(() => expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: 'auto' })))
  })

  it('CA-12: como página, tem <main id="conteudo"> e rodapé; embutido, não', () => {
    const { unmount } = render(<PortfolioTemplate content={content()} />)
    expect(screen.getByRole('main')).toHaveAttribute('id', 'conteudo')
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getByRole('banner')).toBeInTheDocument()
    unmount()
    render(<PortfolioTemplate content={content()} navPosition="static" embedded />)
    expect(screen.queryByRole('main')).toBeNull()
    expect(screen.queryByRole('contentinfo')).toBeNull()
  })
})

describe('CaseView', () => {
  it('erro: id desconhecido mostra "Projeto não encontrado"', async () => {
    const onBack = vi.fn()
    render(<CaseView id="nao-existe" onBack={onBack} />)
    expect(screen.getByRole('alert')).toHaveTextContent('Projeto não encontrado.')
    await userEvent.click(screen.getByRole('button', { name: 'Projetos' }))
    expect(onBack).toHaveBeenCalledTimes(1)
  })

  it('CA-05: sem imagens, paleta, métricas, link e crédito, nenhum desses blocos aparece', () => {
    const { container } = render(<CaseView id="simples" projects={[SIMPLE_PROJECT]} onBack={() => undefined} />)
    expect(container.querySelector('[data-empty]')).toBeNull()
    expect(screen.queryByRole('img', { name: 'Paleta do cliente' })).toBeNull()
    expect(container.querySelector('dl')).toBeNull()
    expect(screen.queryByRole('link')).toBeNull()
  })

  it('CA-05: com imagem, link e métricas, mostra cada um', () => {
    const project: PortfolioProject = {
      ...SIMPLE_PROJECT,
      link: 'https://exemplo.com',
      images: [{ src: '/projetos/x.jpg', alt: 'Home do projeto' }],
      metrics: [{ label: 'Lighthouse', value: '100' }],
    }
    render(<CaseView id="simples" projects={[project]} onBack={() => undefined} />)
    expect(screen.getByRole('img', { name: 'Home do projeto' })).toHaveAttribute('src', '/projetos/x.jpg')
    expect(screen.getByText('100')).toBeInTheDocument()
    const link = screen.getByRole('link', { name: 'Ver site no ar' })
    expect(link).toHaveAttribute('href', 'https://exemplo.com')
    expect(link).toHaveAttribute('target', '_blank')
  })
})

describe('contactLinks (CA-07)', () => {
  it('monta cada destino; redes abrem em nova aba', () => {
    const links = contactLinks({
      email: ' eu@exemplo.com ',
      whatsapp: '+55 (11) 91234-5678',
      github: 'eu',
      linkedin: 'eu-mesmo',
      instagram: '@eu.insta',
    })
    expect(links.map((link) => [link.kind, link.href, link.external])).toEqual([
      ['email', 'mailto:eu@exemplo.com', false],
      ['whatsapp', 'https://wa.me/5511912345678', true],
      ['github', 'https://github.com/eu', true],
      ['linkedin', 'https://www.linkedin.com/in/eu-mesmo', true],
      ['instagram', 'https://www.instagram.com/eu.insta', true],
    ])
    expect(links.find((link) => link.kind === 'instagram')?.label).toBe('@eu.insta')
  })

  it('vazio: campos vazios ou só com espaços ficam de fora', () => {
    expect(contactLinks({ email: '', whatsapp: '  ', github: undefined })).toEqual([])
  })

  it('o fechamento usa os links: e-mail é o CTA, redes em nova aba', () => {
    render(
      <PortfolioTemplate
        content={content({ contacts: { email: 'eu@exemplo.com', instagram: 'eu' } })}
        navPosition="static"
      />,
    )
    const footer = screen.getByRole('contentinfo')
    expect(within(footer).getByRole('link', { name: /Iniciar projeto/ })).toHaveAttribute('href', 'mailto:eu@exemplo.com')
    const instagram = within(footer).getByRole('link', { name: /Instagram/ })
    expect(instagram).toHaveAttribute('href', 'https://www.instagram.com/eu')
    expect(instagram).toHaveAttribute('rel', 'noopener noreferrer')
  })
})
