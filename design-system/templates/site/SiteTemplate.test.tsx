import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { THEME_STORAGE_KEY } from '../../theme/context'
import { ThemeProvider } from '../../theme/ThemeProvider'
import type { SiteContent, SiteProject, SiteSystem } from './content'
import { SiteTemplate } from './SiteTemplate'

/*
 * O jsdom não desenha nada: aqui ficam estrutura, textos, links, foco e estados (SPEC portfolio-site).
 * O movimento (capítulos subindo, painel abrindo, vídeo seguindo a rolagem) é conferido no navegador (D9).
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
    stats: [
      { n: 10, suf: ' mil', label: 'acessos por mês' },
      { text: 'Único', label: 'no estado' },
    ],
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
  {
    device: 'phone',
    name: 'App Um',
    label: 'Aplicativo',
    stats: [{ n: 30, pre: '+', suf: ' mil', label: 'usuários no celular' }],
    panel: 'cobalt',
  },
  {
    device: 'browser',
    name: 'Portal Dois',
    label: 'Sistema interno · 2026',
    text: 'Texto do portal.',
    video: '/videos/portal.mp4',
    demoTitle: 'Pedidos',
    panel: 'green',
  },
]

const BASE: SiteContent = {
  name: 'Fulana Souza',
  about: {
    title: 'Opa!',
    text: 'Sou Fulana. Formada em *Sistemas de Informação.* Faz sites.',
    clients: [
      { name: 'Cliente Quadrado', logo: '/clientes/quadrado.png', ratio: 1 },
      { name: 'Cliente Comprido', logo: '/clientes/comprido.png', ratio: 6 },
    ],
  },
  band: ['Sites', 'Sistemas', 'Aplicativos'],
  projects: PROJECTS,
  systemsTitle: 'Sistemas',
  systems: SYSTEMS,
  services: {
    label: 'Melhoria',
    title: 'Melhoria de sites',
    text: 'Para quem já tem site.',
    items: [
      { title: 'SEO', text: 'Aparecer no Google.' },
      { title: 'Suporte', text: 'Ajustes depois do ar.' },
    ],
  },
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

/** O trilho dos projetos fica com `pointer-events: none` fora dos capítulos; o teste clica direto. */
const user = () => userEvent.setup({ pointerEventsCheck: 0 })

const sectionIds = (container: HTMLElement) => [...container.querySelectorAll('section[id]')].map((section) => section.id)

describe('SiteTemplate — estrutura', () => {
  it('S-01: as seções vêm na ordem Início, Sobre, Sites, Sistemas, Melhoria de sites, Contato', () => {
    const { container } = site()
    expect(sectionIds(container)).toEqual(['home', 'sobre', 'projetos', 'sistemas', 'melhoria', 'contato'])
    expect(screen.getByRole('heading', { level: 2, name: 'Sites' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Sistemas' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: 'Melhoria de sites' })).toBeInTheDocument()
    // A faixa de palavras fica entre o Sobre e os Sites.
    const band = container.querySelector('.site-band') as HTMLElement
    expect(band.previousElementSibling?.id).toBe('sobre')
    expect(band.nextElementSibling?.id).toBe('projetos')
  })

  it('S-21: sem projetos, sistemas, serviços e faixa, essas partes e os itens do menu somem', async () => {
    const { container } = site({
      projects: [],
      systems: [],
      band: [],
      services: { ...BASE.services, items: [] },
    })
    expect(sectionIds(container)).toEqual(['home', 'sobre', 'contato'])
    expect(container.querySelector('.site-band')).toBeNull()
    expect(screen.queryByRole('dialog', { hidden: true })).toBeNull()
    await user().click(screen.getByRole('button', { name: 'Abrir menu' }))
    const nav = screen.getByRole('navigation', { name: 'Seções' })
    expect(within(nav).getAllByRole('link').map((link) => link.textContent)).toEqual(['Início', 'Sobre', 'Contato'])
  })

  it('S-21: um projeto só não mostra o trilho lateral nem "Próximo projeto"', async () => {
    const { container } = site({ projects: [PROJECTS[0]] })
    expect(container.querySelector('.site-rail')).toBeNull()
    await user().click(screen.getByRole('button', { name: 'Ver projeto Alfa' }))
    expect(within(screen.getByRole('dialog')).queryByText('Próximo projeto')).toBeNull()
  })
})

describe('SiteTemplate — Início', () => {
  it('S-02 / S-20: o h1 tem o nome legível, a seta leva ao Sobre e não há frase de efeito', () => {
    site()
    expect(screen.getByRole('heading', { level: 1, name: 'Fulana Souza' })).toBeInTheDocument()
    const hero = document.getElementById('home') as HTMLElement
    // Só o nome (repetido nas camadas do efeito); nenhuma outra frase.
    expect(hero.textContent?.replace(/Fulana|Souza|\s/g, '')).toBe('')
    expect(screen.getByRole('link', { name: 'Ir para a próxima seção' })).toHaveAttribute('href', '#sobre')
  })

  it('S-02: com as duas linhas do conteúdo, o h1 lê as duas e o espaço entre as palavras não some', () => {
    site({ heroLines: ['Fulana S.', 'Portfólio'] })
    expect(screen.getByRole('heading', { level: 1, name: 'Fulana S. — Portfólio' })).toBeInTheDocument()
    const hero = document.getElementById('home') as HTMLElement
    expect(hero.textContent).toContain('Fulana\u00A0S.')
    expect(hero.textContent).not.toContain('Souza')
  })

  it('S-02b: sem foto, a pílula do Início mostra a silhueta', () => {
    const { container } = site()
    expect(container.querySelectorAll('.site-pill svg')).toHaveLength(1)
    expect(container.querySelector('.site-pill img')).toBeNull()
  })

  it('S-02b: com foto, a pílula mostra a foto (o Contato não tem foto)', () => {
    const { container } = site({ photo: '/foto.jpg' })
    const photos = [...container.querySelectorAll('.site-pill img')]
    expect(photos).toHaveLength(1)
    expect(photos[0]).toHaveAttribute('src', '/foto.jpg')
    expect(document.getElementById('contato')?.querySelector('img')).toBeNull()
  })
})

describe('SiteTemplate — Sobre', () => {
  it('S-04: "Opa!", destaques em acento e a frase inteira legível', () => {
    const { container } = site()
    expect(screen.getByRole('heading', { level: 2, name: 'Opa!' })).toBeInTheDocument()
    const accent = [...container.querySelectorAll('.site-word[data-accent]')].map((word) => word.textContent)
    expect(accent).toEqual(['Sistemas', 'de', 'Informação.'])
    // As palavras ficam separadas por espaços reais (leitores de tela e busca leem a frase inteira).
    expect(container.querySelector('.site-statement')).toHaveTextContent('Sou Fulana. Formada em Sistemas de Informação. Faz sites.')
  })

  it('S-04: a faixa "Clientes" tem uma logo por cliente, com o nome para leitores de tela e o tamanho ótico', () => {
    site()
    const about = document.getElementById('sobre') as HTMLElement
    expect(within(about).getByText('Clientes')).toBeInTheDocument()
    const square = within(about).getByRole('img', { name: 'Cliente Quadrado' })
    const long = within(about).getByRole('img', { name: 'Cliente Comprido' })
    expect(square).toHaveStyle({ width: '2.90em', height: '2.90em' })
    expect(parseFloat(long.style.height)).toBeLessThan(parseFloat(square.style.height))
  })

  it('S-04: sem clientes, sem a faixa "Clientes"', () => {
    site({ about: { ...BASE.about, clients: [] } })
    expect(within(document.getElementById('sobre') as HTMLElement).queryByText('Clientes')).toBeNull()
  })

  it('a faixa entre o Sobre e os Sites é decorativa e alterna palavra cheia e vazada', () => {
    const { container } = site()
    const band = container.querySelector('.site-band') as HTMLElement
    expect(band).toHaveAttribute('aria-hidden', 'true')
    const words = [...band.querySelectorAll('.site-band-copy')][0].querySelectorAll('.site-band-word')
    expect([...words].map((word) => [word.textContent, word.hasAttribute('data-outline')])).toEqual([
      ['Sites', false],
      ['Sistemas', true],
      ['Aplicativos', false],
    ])
  })
})

describe('SiteTemplate — Sites', () => {
  it('S-05: o índice tem o total e uma linha por projeto; cada capítulo tem as informações do projeto', () => {
    site()
    const sites = document.getElementById('projetos') as HTMLElement
    expect(within(sites).getByText('(02)')).toBeInTheDocument()
    const index = within(sites).getByRole('list', { name: 'Índice dos sites' })
    expect(within(index).getAllByRole('button').map((row) => row.getAttribute('aria-label'))).toEqual([
      'Ir para Alfa',
      'Ir para Beta',
    ])
    expect(within(sites).getByRole('heading', { level: 3, name: 'Alfa' })).toBeInTheDocument()
    expect(within(sites).getByText('Em desenvolvimento')).toBeInTheDocument()
    expect(within(sites).getByText('02 · Loja online')).toBeInTheDocument()
  })

  it('S-05: números de destaque com legenda; "Ver site no ar" só com link', () => {
    site()
    const sites = document.getElementById('projetos') as HTMLElement
    expect(within(sites).getByText('acessos por mês')).toBeInTheDocument()
    expect(within(sites).getByText('Único')).toBeInTheDocument()
    const live = within(sites).getAllByRole('link', { name: 'Ver site no ar' })
    expect(live).toHaveLength(1)
    expect(live[0]).toHaveAttribute('href', 'https://www.alfa.com.br/inicio')
    expect(live[0]).toHaveAttribute('target', '_blank')
  })

  it('S-05: o trilho lateral é atalho só do mouse, com o contador', () => {
    const { container } = site()
    const rail = container.querySelector('.site-rail') as HTMLElement
    expect(rail).toHaveAttribute('aria-hidden', 'true')
    expect(rail).toHaveTextContent('01 / 02')
    for (const bar of rail.querySelectorAll('button')) expect(bar).toHaveAttribute('tabindex', '-1')
  })

  it('S-06: a linha do índice e a barra do trilho rolam até o projeto', async () => {
    const { container } = site()
    await user().click(screen.getByRole('button', { name: 'Ir para Beta' }))
    expect(scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: expect.any(Number) }))
    scrollTo.mockClear()
    await user().click(container.querySelectorAll('.site-rail-bar')[1])
    expect(scrollTo).toHaveBeenCalledTimes(1)
  })

  it('S-07: "Ver projeto" e a moldura do navegador abrem a página do projeto', async () => {
    const { container } = site()
    expect(screen.getByRole('dialog', { hidden: true })).toHaveAttribute('aria-hidden', 'true')
    await user().click(screen.getByRole('button', { name: 'Ver projeto Beta' }))
    expect(screen.getByRole('dialog', { name: 'Beta' })).toBeInTheDocument()
    await user().click(screen.getByRole('button', { name: 'Projetos' }))
    const frames = container.querySelectorAll('.site-frame')
    await user().click(frames[0])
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
    expect(within(dialog).getByText('10 mil')).toBeInTheDocument()
    expect(within(dialog).getByText('acessos por mês')).toBeInTheDocument()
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
    expect(dialog.querySelector('.site-case-stats')).toBeNull()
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
  it('S-10: cada sistema tem o rótulo, o nome, o número de destaque, o texto e a barra de tempo', () => {
    site()
    const systems = document.getElementById('sistemas') as HTMLElement
    expect(within(systems).getByRole('heading', { level: 3, name: 'App Um' })).toBeInTheDocument()
    expect(within(systems).getByRole('heading', { level: 3, name: 'Portal Dois' })).toBeInTheDocument()
    expect(within(systems).getByText('Sistema interno · 2026')).toBeInTheDocument()
    expect(within(systems).getByText('Texto do portal.')).toBeInTheDocument()
    expect(within(systems).getByText('usuários no celular')).toBeInTheDocument()
    expect(systems.querySelectorAll('.site-stats')).toHaveLength(1)
    expect(systems.querySelectorAll('.site-time-track')).toHaveLength(2)
  })

  it('continua a pilha dos sites: cada sistema é um cartão que sobe por cima do último site', () => {
    site()
    const sites = document.getElementById('projetos') as HTMLElement
    const systems = document.getElementById('sistemas') as HTMLElement
    expect(sites.querySelector('.site-stack')).toHaveAttribute('data-continued', 'true')
    expect(systems).toHaveAttribute('data-continues', 'true')
    expect(systems.querySelectorAll('.site-chap-card')).toHaveLength(2)
  })

  it('sites e apps no mesmo padrão: texto à esquerda e mídia à direita em todos, sem inverter', () => {
    const { container } = site()
    const chapters = Array.from(container.querySelectorAll('.site-chap'))
    expect(chapters).toHaveLength(PROJECTS.length + SYSTEMS.length)
    for (const chapter of chapters) {
      expect(chapter).not.toHaveAttribute('data-flip')
      const [first, second] = Array.from(chapter.querySelector('.site-chap-inner')?.children ?? [])
      expect(first).toHaveClass('site-chap-copy')
      expect(second).toHaveClass('site-chap-media')
    }
  })

  it('sem sites antes, a seção de sistemas começa a própria pilha', () => {
    site({ projects: [] })
    const systems = document.getElementById('sistemas') as HTMLElement
    expect(systems).not.toHaveAttribute('data-continues')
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

  it('demonstração clicável: com demo, o celular mostra o app e a barra de tempo vira a lista de fluxos', async () => {
    site({ systems: [{ ...SYSTEMS[0], demo: 'komune', video: '/videos/ignorado.mp4' }] })
    const systems = document.getElementById('sistemas') as HTMLElement
    expect(systems.querySelector('video')).toBeNull()
    expect(within(systems).queryByText('Vídeo · em gravação')).not.toBeInTheDocument()
    expect(within(systems).getByRole('group', { name: 'App Komune, clicável' })).toBeInTheDocument()
    expect(systems.querySelector('.site-phone')).toHaveAttribute('data-demo', 'true')

    // A lista e o app dividem o mesmo estado: o atalho abre o fluxo dentro do celular.
    await user().click(within(systems).getByRole('button', { name: /Planejar com a Komune AI/ }))
    expect(within(systems).getByRole('heading', { name: 'Komune AI' })).toBeInTheDocument()
  })
})

describe('SiteTemplate — Melhoria de sites', () => {
  it('título em duas linhas, a frase e uma linha numerada por serviço', () => {
    site()
    const services = document.getElementById('melhoria') as HTMLElement
    expect(within(services).getByText('Para quem já tem site.')).toBeInTheDocument()
    expect(within(services).getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)).toEqual([
      'SEO',
      'Suporte',
    ])
    expect(within(services).getByText('Aparecer no Google.')).toBeInTheDocument()
    expect(within(services).getByRole('list')).toHaveTextContent('01SEO')
  })
})

describe('SiteTemplate — Contato e rodapé', () => {
  it('S-12: título, frase, faixa com o nome e o rodapé só com copyright e "Voltar ao topo"', () => {
    site()
    const contact = document.getElementById('contato') as HTMLElement
    expect(within(contact).getByRole('heading', { level: 2, name: 'Contato' })).toBeInTheDocument()
    expect(within(contact).getByText('Disponível para novos projetos e oportunidades.')).toBeInTheDocument()
    expect(contact.querySelector('.site-marquee')).toHaveTextContent('Fulana Souza —')
    const footer = screen.getByRole('contentinfo')
    expect(footer).toHaveTextContent('© 2026 Fulana Souza')
    expect(within(footer).getByRole('link', { name: 'Voltar ao topo' })).toHaveAttribute('href', '#home')
    expect(footer.textContent?.replace('© 2026 Fulana Souza', '').replace('Voltar ao topo', '').trim()).toBe('')
  })

  it('S-13: só os contatos preenchidos viram linha, cada uma com o destino certo', () => {
    site()
    const contact = document.getElementById('contato') as HTMLElement
    const links = within(contact).getAllByRole('link')
    expect(links).toHaveLength(1)
    expect(links[0]).toHaveAttribute('href', 'https://github.com/fulana')
    expect(links[0]).toHaveAttribute('target', '_blank')
  })

  it('S-13: a linha mostra o nome e o ícone da rede, sem o usuário, o número ou o endereço', () => {
    site({ contacts: { email: 'fulana@exemplo.com', whatsapp: '5584912345678', github: 'fulana', instagram: 'fulana' } })
    const contact = document.getElementById('contato') as HTMLElement
    const links = within(contact).getAllByRole('link')
    expect(links.map((link) => link.textContent)).toEqual(['E-mail', 'WhatsApp', 'GitHub', 'Instagram'])
    expect(links.map((link) => link.querySelector('.site-row-icon')?.getAttribute('data-icon'))).toEqual([
      'mail',
      'whatsapp',
      'github',
      'instagram',
    ])
    expect(links[0]).toHaveAttribute('href', 'mailto:fulana@exemplo.com')
    expect(contact).not.toHaveTextContent('fulana')
    expect(contact).not.toHaveTextContent('91234')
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
      'Melhoria',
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
