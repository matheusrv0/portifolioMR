import { existsSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from './App'
import { SITE } from './content/site'

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined)
})

afterEach(() => {
  window.history.pushState({}, '', '/')
})

describe('Home — o site (SPEC portfolio-site + o que segue valendo da portfolio-base)', () => {
  it('S-01: / mostra Início, Sobre, Sites, Aplicativo, Melhoria de sites e Contato, nessa ordem', () => {
    const { container } = render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'Matheus R. — Portfólio' })).toBeInTheDocument()
    expect(screen.queryByText('Em construção')).toBeNull()
    const ids = [...container.querySelectorAll('section[id]')].map((section) => section.id)
    expect(ids).toEqual(['home', 'sobre', 'projetos', 'sistemas', 'melhoria', 'contato'])
    expect(screen.getByRole('heading', { level: 2, name: 'Aplicativo' })).toBeInTheDocument()
  })

  it('S-21: os projetos e os sistemas da página são os do arquivo de conteúdo', () => {
    render(<App />)
    const sites = document.getElementById('projetos') as HTMLElement
    expect(within(sites).getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)).toEqual(
      SITE.projects.map((project) => project.name),
    )
    const systems = document.getElementById('sistemas') as HTMLElement
    expect(within(systems).getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent)).toEqual(
      SITE.systems.map((system) => system.name),
    )
  })

  it('S-21: todo print, logo de cliente e vídeo citados no conteúdo existem em public/', () => {
    const shots = SITE.projects.flatMap((project) => [project.desktop, project.mobile]).filter(Boolean) as string[]
    const videos = SITE.systems.map((system) => system.video).filter(Boolean) as string[]
    const images = [...shots, ...SITE.about.clients.map((client) => client.logo), ...videos]
    expect(shots.length).toBeGreaterThan(0)
    for (const image of images) {
      expect(existsSync(path.resolve(process.cwd(), 'public', `.${image}`)), image).toBe(true)
    }
  })

  it('CA-16 / S-22: nenhum texto conversa com quem lê', () => {
    const { container } = render(<App />)
    const text = (container.textContent ?? '').toLowerCase()
    for (const phrase of ['bem-vindo', 'você', 'aqui você encontra', 'se acompanhou', 'obrigado', 'volte em breve', 'me chama']) {
      expect(text, phrase).not.toContain(phrase)
    }
  })

  it('CA-15 / S-22: o "Sobre" diz quem é e a formação, sem listar linguagens ou ferramentas', () => {
    const { container } = render(<App />)
    const about = document.getElementById('sobre')
    expect(about).toHaveTextContent('Matheus Rondon')
    expect(about).toHaveTextContent('Tecnologia da Informação')
    const text = container.textContent ?? ''
    for (const tool of ['React', 'TypeScript', 'Tailwind', 'Vite', 'Especialidades']) {
      expect(text, tool).not.toContain(tool)
    }
  })

  it('CA-10: nenhum conteúdo de exemplo (empresa, projeto ou contato inventado) aparece', () => {
    const { container } = render(<App />)
    const text = container.textContent ?? ''
    for (const fake of ['Studio Norte', 'Atlas Studio', 'Verde Café', 'matheusrondon', 'Lighthouse']) {
      expect(text, fake).not.toContain(fake)
    }
  })

  it('CA-06/07 / S-13: só os contatos preenchidos viram linhas no Contato', () => {
    render(<App />)
    const filled = Object.values(SITE.contacts).filter((value) => value && value.trim()).length
    const contact = document.getElementById('contato') as HTMLElement
    expect(within(contact).queryAllByRole('link')).toHaveLength(filled)
    expect(within(contact).getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', 'https://github.com/matheusrv0')
  })

  it('S-12: o rodapé tem só o copyright e "Voltar ao topo"', () => {
    render(<App />)
    const footer = screen.getByRole('contentinfo')
    expect(footer).toHaveTextContent('© 2026 Matheus Rondon')
    expect(within(footer).getByRole('link', { name: 'Voltar ao topo' })).toHaveAttribute('href', '#home')
    expect(footer).not.toHaveTextContent('Sites, sistemas e aplicativos.')
  })

  it('CA-12 / S-20: "Pular para o conteúdo" aponta para o <main>', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: 'Pular para o conteúdo' })).toHaveAttribute('href', '#conteudo')
    expect(screen.getByRole('main')).toHaveAttribute('id', 'conteudo')
    expect(screen.getByRole('banner')).toBeInTheDocument()
  })

  it('CA-11: index.html tem título, descrição e Open Graph em pt-BR', () => {
    const html = readFileSync(path.resolve(process.cwd(), 'index.html'), 'utf8')
    expect(html).toContain('<html lang="pt-BR"')
    expect(html).toMatch(/<title>Matheus Rondon — Portfólio<\/title>/)
    for (const tag of ['name="description"', 'property="og:title"', 'property="og:description"', 'property="og:locale" content="pt_BR"']) {
      expect(html, tag).toContain(tag)
    }
  })
})

describe('App — rotas', () => {
  it.each(['/design-system', '/design-system/'])('S-23: %s mostra o showcase completo', (path) => {
    window.history.pushState({}, '', path)
    render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: 'Design system' })).toBeInTheDocument()

    // Cada entrada do índice aponta para uma seção que existe.
    const toc = screen.getByRole('navigation', { name: 'Índice' })
    const anchors = [...toc.querySelectorAll('a')]
    expect(anchors).toHaveLength(18)
    for (const anchor of anchors) {
      const id = anchor.getAttribute('href')?.slice(1) ?? ''
      expect(document.getElementById(id), `seção #${id}`).not.toBeNull()
    }
  })

  it('o showcase mostra os dois temas lado a lado', () => {
    window.history.pushState({}, '', '/design-system')
    const { container } = render(<App />)
    expect(container.querySelectorAll('.dark').length).toBeGreaterThan(0)
    expect(container.querySelectorAll('.light').length).toBeGreaterThan(0)
  })
})
