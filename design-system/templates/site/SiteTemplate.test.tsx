import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { THEME_STORAGE_KEY } from '../../theme/context'
import { ThemeProvider } from '../../theme/ThemeProvider'
import type { SiteContent, SiteProject, SiteSystem } from './content'
import { SiteTemplate } from './SiteTemplate'

/*
 * O jsdom não desenha nada: aqui ficam estrutura, textos, links, foco e estados (SPEC portfolio-site).
 * O movimento (pilha tombando, painel abrindo, vídeo seguindo a rolagem) é conferido no navegador (D9).
 */

let scrollTo: ReturnType<typeof vi.spyOn>

beforeEach(() => {
  // jsdom não implementa rolagem.
  scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined)
})

afterEach(() => {
  vi.unstubAllGlobals()
  document.documentElement.style.overflow = ''
})

const PROJECTS: SiteProject[] = [
  {
    name: 'Alfa',
    type: 'Site institucional',
    year: '2025',
    text: 'Texto do projeto Alfa.',
    url: 'https://www.alfa.com.br/inicio',
    desktop: '/projetos/alfa-desktop.jpg',
    mobile: '/projetos/alfa-mobile.jpg',
  },
  {
    name: 'Beta',
    type: 'Loja online',
    year: '2026',
    status: 'Em desenvolvimento',
    text: 'Texto do projeto Beta.',
    host: 'beta.com.br · nova versão',
  },
]

const SYSTEMS: SiteSystem[] = [
  { device: 'phone', name: 'App Um', label: 'Aplicativo', panel: 'cobalt' },
  {
    device: 'browser',
    name: 'Portal Dois',
    label: 'Sistema interno · 2026',
    text: 'Texto do portal.',
    video: '/videos/portal.mp4',
    ghost: 'Portal',
    demoTitle: 'Pedidos',
    panel: 'green',
  },
]

const BASE: SiteContent = {
  name: 'Fulana Souza',
  tagline: 'Sites, sistemas e aplicativos.',
  about: {
    title: 'Opa!',
    text: 'Sou Fulana. Formada em *Sistemas de Informação.* Faz sites.',
    facts: [
      { label: 'Formação', value: 'Sistemas de Informação' },
      { label: 'Atuação', value: 'Sites e sistemas' },
      { label: 'Processo', value: 'Do zero ao ar' },
    ],
    marquee: 'Sites — Sistemas — Aplicativos',
  },
  projects: PROJECTS,
  systems: SYSTEMS,
  contacts: { email: '', whatsapp: '  ', github: 'fulana' },
  contact: { title: 'Contato', text: 'Disponível para novos projetos e oportunidades.' },
  footer: { copyright: '© 2026 Fulana Souza' },
}

const site = (overrides: Partial<SiteContent> = {}) =>
  render(
    <ThemeProvider>
      <SiteTemplate content={{ ...BASE, ...overrides }} />
    </ThemeProvider>,
  )

/** As telas de trás da pilha ficam com `pointer-events: none`; o teste clica direto. */
const user = () => userEvent.setup({ pointerEventsCheck: 0 })

const sectionIds = (container: HTMLElement) => [...container.querySelectorAll('section[id]')].map((section) => section.id)

describe('SiteTemplate — estrutura', () => {
  it('S-01: as seções vêm na ordem Início, Sobre, Sites, Sistemas e aplicativos, Contato', () => {
    const { container } = site()
    expect(sectionIds(container)).toEqual(['home', 'sobre', 'projetos', 'sistemas', 'contato'])
    expect(screen.getByRole('heading', { level: 2, name: '03 — Sites' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: '04 — Sistemas e aplicativos' })).toBeInTheDocument()
  })

  it('S-21: sem projetos e sem sistemas, as duas seções e os itens do menu somem e a numeração segue', async () => {
    const { container } = site({ projects: [], systems: [] })
    expect(sectionIds(container)).toEqual(['home', 'sobre', 'contato'])
    expect(screen.queryByRole('dialog', { hidden: true })).toBeNull()
    expect(screen.getByText('03 — Contato')).toBeInTheDocument()
    await user().click(screen.getByRole('button', { name: 'Abrir menu' }))
    const nav = screen.getByRole('navigation', { name: 'Seções' })
    expect(within(nav).getAllByRole('link').map((link) => link.textContent)).toEqual(['Início', 'Sobre', 'Contato'])
  })

  it('S-21: um projeto só não mostra marcadores nem "Próximo projeto"', async () => {
    site({ projects: [PROJECTS[0]] })
    expect(screen.queryByRole('button', { name: 'Ir para Alfa' })).toBeNull()
    await user().click(screen.getByRole('button', { name: 'Ver projeto Alfa' }))
    expect(within(screen.getByRole('dialog')).queryByText('Próximo projeto')).toBeNull()
  })
})

describe('SiteTemplate — Início', () => {
  it('S-02 / S-20: o h1 tem o nome legível, a frase aparece e a seta leva ao Sobre', () => {
    site()
    expect(screen.getByRole('heading', { level: 1, name: 'Fulana Souza' })).toBeInTheDocument()
    const hero = document.getElementById('home') as HTMLElement
    expect(hero).toHaveTextContent('Sites, sistemas e aplicativos.')
    expect(screen.getByRole('link', { name: 'Ir para a próxima seção' })).toHaveAttribute('href', '#sobre')
  })

  it('S-02b: sem foto, as pílulas do Início e do Contato mostram a silhueta', () => {
    const { container } = site()
    expect(container.querySelectorAll('.site-pill svg')).toHaveLength(2)
    expect(container.querySelector('.site-pill img')).toBeNull()
  })

  it('S-02b: com foto, as pílulas mostram a foto', () => {
    const { container } = site({ photo: '/foto.jpg' })
    const photos = [...container.querySelectorAll('.site-pill img')]
    expect(photos).toHaveLength(2)
    for (const photo of photos) expect(photo).toHaveAttribute('src', '/foto.jpg')
  })
})

describe('SiteTemplate — Sobre', () => {
  it('S-04: "Opa!", destaques em acento, três informações e a faixa', () => {
    const { container } = site()
    expect(screen.getByRole('heading', { level: 2, name: 'Opa!' })).toBeInTheDocument()
    const accent = [...container.querySelectorAll('.site-word[data-accent]')].map((word) => word.textContent)
    expect(accent).toEqual(['Sistemas', 'de', 'Informação.'])
    // As palavras ficam separadas por espaços reais (leitores de tela e busca leem a frase inteira).
    expect(container.querySelector('.site-statement')).toHaveTextContent('Sou Fulana. Formada em Sistemas de Informação. Faz sites.')
    const about = document.getElementById('sobre') as HTMLElement
    for (const label of ['Formação', 'Atuação', 'Processo']) expect(within(about).getByText(label)).toBeInTheDocument()
    expect(about.querySelector('.site-marquee')).toHaveTextContent('Sites — Sistemas — Aplicativos')
  })
})

describe('SiteTemplate — Sites', () => {
  it('S-05: contador, marcadores e as informações de cada projeto', () => {
    site()
    const sites = document.getElementById('projetos') as HTMLElement
    expect(within(sites).getByText('01 / 02')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Ir para Alfa' })).toHaveAttribute('aria-current', 'true')
    expect(screen.getByRole('button', { name: 'Ir para Beta' })).not.toHaveAttribute('aria-current')
    expect(within(sites).getByRole('heading', { level: 3, name: 'Alfa' })).toBeInTheDocument()
    expect(within(sites).getByText('Em desenvolvimento')).toBeInTheDocument()
    expect(within(sites).getByText('02 · Loja online')).toBeInTheDocument()
  })

  it('S-06: o marcador rola até o projeto', async () => {
    site()
    await user().click(screen.getByRole('button', { name: 'Ir para Beta' }))
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: expect.any(Number) }))
  })

  it('S-07: "Ver projeto" e a tela da pilha abrem a página do projeto', async () => {
    const { container } = site()
    expect(screen.getByRole('dialog', { hidden: true })).toHaveAttribute('aria-hidden', 'true')
    await user().click(screen.getByRole('button', { name: 'Ver projeto Beta' }))
    expect(screen.getByRole('dialog', { name: 'Beta' })).toBeInTheDocument()
    await user().click(screen.getByRole('button', { name: 'Projetos' }))
    const cards = container.querySelectorAll('.site-card')
    await user().click(cards[0])
    expect(screen.getByRole('dialog', { name: 'Alfa' })).toBeInTheDocument()
  })
})

describe('SiteTemplate — página do projeto', () => {
  it('S-08: com link, mostra Tipo, Ano, a moldura com o endereço e "Ver site no ar" em nova aba', async () => {
    site()
    await user().click(screen.getByRole('button', { name: 'Ver projeto Alfa' }))
    const dialog = screen.getByRole('dialog', { name: 'Alfa' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(within(dialog).getByText('01 · Site institucional · 2025')).toBeInTheDocument()
    expect(within(dialog).getByText('Tipo')).toBeInTheDocument()
    expect(within(dialog).getByText('Ano')).toBeInTheDocument()
    expect(within(dialog).queryByText('Status')).toBeNull()
    expect(within(dialog).getByText('alfa.com.br')).toBeInTheDocument()
    expect(within(dialog).getByRole('img', { name: 'Alfa: tela inicial no computador' })).toBeInTheDocument()
    expect(within(dialog).getByRole('img', { name: 'Alfa: tela no celular' })).toBeInTheDocument()
    const live = within(dialog).getByRole('link', { name: 'Ver site no ar' })
    expect(live).toHaveAttribute('href', 'https://www.alfa.com.br/inicio')
    expect(live).toHaveAttribute('target', '_blank')
    expect(live).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('S-08: sem link, sem "Ver site no ar"; o Status aparece quando existe', async () => {
    site()
    await user().click(screen.getByRole('button', { name: 'Ver projeto Beta' }))
    const dialog = screen.getByRole('dialog', { name: 'Beta' })
    expect(within(dialog).queryByRole('link', { name: 'Ver site no ar' })).toBeNull()
    expect(within(dialog).getByText('Status')).toBeInTheDocument()
    expect(within(dialog).getByText('beta.com.br · nova versão')).toBeInTheDocument()
    expect(within(dialog).queryByRole('img')).toBeNull()
  })

  it('S-09: "Próximo projeto" avança e, depois do último, volta ao primeiro', async () => {
    const u = user()
    site()
    await u.click(screen.getByRole('button', { name: 'Ver projeto Alfa' }))
    await u.click(within(screen.getByRole('dialog')).getByRole('button', { name: /Próximo projeto/ }))
    expect(screen.getByRole('dialog', { name: 'Beta' })).toBeInTheDocument()
    await u.click(within(screen.getByRole('dialog')).getByRole('button', { name: /Próximo projeto/ }))
    expect(screen.getByRole('dialog', { name: 'Alfa' })).toBeInTheDocument()
  })

  it('S-09b / S-20: o foco entra no diálogo, o site atrás fica inerte e Esc fecha devolvendo o foco', async () => {
    const u = user()
    const { container } = site()
    const origin = screen.getByRole('button', { name: 'Ver projeto Alfa' })
    await u.click(origin)
    const close = within(screen.getByRole('dialog')).getByRole('button', { name: 'Projetos' })
    await waitFor(() => expect(close).toHaveFocus())
    const page = container.querySelector('main')?.parentElement as HTMLElement
    expect(page).toHaveAttribute('inert')
    expect(page).toContainElement(screen.getByRole('link', { name: 'Pular para o conteúdo' }))
    expect(document.documentElement.style.overflow).toBe('hidden')

    await u.keyboard('{Escape}')
    expect(screen.getByRole('dialog', { hidden: true })).toHaveAttribute('aria-hidden', 'true')
    expect(page).not.toHaveAttribute('inert')
    expect(document.documentElement.style.overflow).toBe('')
    await waitFor(() => expect(origin).toHaveFocus())
  })

  it('S-09b: o botão "Projetos" também fecha', async () => {
    site()
    await user().click(screen.getByRole('button', { name: 'Ver projeto Beta' }))
    await user().click(screen.getByRole('button', { name: 'Projetos' }))
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})

describe('SiteTemplate — Sistemas e aplicativos', () => {
  it('S-10: cada sistema tem o rótulo, o nome, o texto e a barra de tempo', () => {
    site()
    const systems = document.getElementById('sistemas') as HTMLElement
    expect(within(systems).getByRole('heading', { level: 3, name: 'App Um' })).toBeInTheDocument()
    expect(within(systems).getByRole('heading', { level: 3, name: 'Portal Dois' })).toBeInTheDocument()
    expect(within(systems).getByText('Sistema interno · 2026')).toBeInTheDocument()
    expect(within(systems).getByText('Texto do portal.')).toBeInTheDocument()
    expect(within(systems).getByText('01 / 02')).toBeInTheDocument()
    expect(systems.querySelectorAll('.site-time-track')).toHaveLength(2)
  })

  it('S-11: com vídeo, o aparelho mostra o vídeo (sem a legenda "em gravação")', () => {
    site()
    const systems = document.getElementById('sistemas') as HTMLElement
    const video = systems.querySelector('video') as HTMLVideoElement
    expect(video).toHaveAttribute('src', '/videos/portal.mp4')
    expect(video.muted).toBe(true)
    expect(systems.querySelectorAll('.site-time-note')).toHaveLength(1)
  })

  it('S-11b: sem vídeo, ou se o vídeo falhar, aparece a demonstração com "Vídeo · em gravação"', () => {
    const { container } = site()
    const systems = document.getElementById('sistemas') as HTMLElement
    expect(container.querySelector('.mock-feed')).not.toBeNull()
    expect(within(systems).getAllByText('Vídeo · em gravação')).toHaveLength(1)

    fireEvent.error(systems.querySelector('video') as HTMLVideoElement)
    expect(systems.querySelector('video')).toBeNull()
    expect(container.querySelector('.mock-browser')).toHaveTextContent('Pedidos')
    expect(within(systems).getAllByText('Vídeo · em gravação')).toHaveLength(2)
  })
})

describe('SiteTemplate — Contato e rodapé', () => {
  it('S-12: título, frase, faixa com o nome e o rodapé', () => {
    site()
    const contact = document.getElementById('contato') as HTMLElement
    expect(within(contact).getByRole('heading', { level: 2, name: 'Contato' })).toBeInTheDocument()
    expect(within(contact).getByText('Disponível para novos projetos e oportunidades.')).toBeInTheDocument()
    expect(contact.querySelector('.site-marquee')).toHaveTextContent('Fulana Souza —')
    const footer = screen.getByRole('contentinfo')
    expect(footer).toHaveTextContent('© 2026 Fulana Souza')
    expect(footer).toHaveTextContent('Sites, sistemas e aplicativos.')
    expect(within(footer).getByRole('link', { name: 'Voltar ao topo' })).toHaveAttribute('href', '#home')
  })

  it('S-13: só os contatos preenchidos viram linha, cada uma com o destino certo', () => {
    site()
    const contact = document.getElementById('contato') as HTMLElement
    const links = within(contact).getAllByRole('link')
    expect(links).toHaveLength(1)
    expect(links[0]).toHaveTextContent('GitHubfulana')
    expect(links[0]).toHaveAttribute('href', 'https://github.com/fulana')
    expect(links[0]).toHaveAttribute('target', '_blank')
  })
})

describe('SiteTemplate — casca', () => {
  it('S-14: o menu lista as seções, rola até a escolhida e fecha', async () => {
    const u = user()
    site()
    const toggle = screen.getByRole('button', { name: 'Abrir menu' })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    await u.click(toggle)
    const nav = screen.getByRole('navigation', { name: 'Seções' })
    expect(within(nav).getAllByRole('link').map((link) => link.textContent)).toEqual([
      'Início',
      'Sobre',
      'Projetos',
      'Sistemas',
      'Contato',
    ])
    const current = within(nav)
      .getAllByRole('link')
      .filter((link) => link.getAttribute('aria-current') === 'true')
    expect(current).toHaveLength(1)
    await u.click(within(nav).getByRole('link', { name: 'Contato' }))
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: 'smooth' }))
    expect(screen.queryByRole('navigation', { name: 'Seções' })).toBeNull()
    expect(screen.getByRole('button', { name: 'Abrir menu' })).toHaveAttribute('aria-expanded', 'false')
  })

  it('S-14: Esc fecha o menu', async () => {
    const u = user()
    site()
    await u.click(screen.getByRole('button', { name: 'Abrir menu' }))
    await u.keyboard('{Escape}')
    expect(screen.queryByRole('navigation', { name: 'Seções' })).toBeNull()
  })

  it('S-15: o interruptor troca o tema do site inteiro e guarda a escolha', async () => {
    site()
    expect(document.documentElement).toHaveClass('dark')
    await user().click(screen.getByRole('button', { name: 'Mudar para o tema claro' }))
    expect(document.documentElement).toHaveClass('light')
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
    expect(screen.getByRole('button', { name: 'Mudar para o tema escuro' })).toBeInTheDocument()
  })

  it('S-16 / S-17: o cursor e a barra de progresso existem e são decorativos', () => {
    const { container } = site()
    expect(container.querySelector('.site-cursor')).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelector('.site-progress')).toHaveAttribute('aria-hidden', 'true')
  })

  it('S-18: com menos movimento, o Início já aparece pronto e o menu rola sem animação', async () => {
    vi.stubGlobal(
      'matchMedia',
      (query: string) =>
        ({
          matches: query.includes('reduce'),
          media: query,
          addEventListener: () => undefined,
          removeEventListener: () => undefined,
        }) as unknown as MediaQueryList,
    )
    const u = user()
    site()
    expect(document.getElementById('home')).toHaveAttribute('data-shown', 'true')
    await u.click(screen.getByRole('button', { name: 'Abrir menu' }))
    await u.click(screen.getByRole('link', { name: 'Sobre' }))
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ behavior: 'auto' }))
  })
})
