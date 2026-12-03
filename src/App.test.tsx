import { readFileSync } from 'node:fs'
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

describe('Home — portfólio (SPEC portfolio-base)', () => {
  it('CA-01: / mostra o portfólio, com as seções na ordem, e não mais "Em construção"', () => {
    const { container } = render(<App />)
    expect(screen.getByRole('heading', { level: 1, name: SITE.hero.title })).toBeInTheDocument()
    expect(screen.queryByText('Em construção')).toBeNull()
    const ids = [...container.querySelectorAll('section[id]')].map((section) => section.id)
    expect(ids).toEqual(['home', 'sobre', 'projetos', 'contato'])
  })

  it('CA-14: sem stack, especialidades, experiência e formação, a seção Stack e o item do menu somem', () => {
    render(<App />)
    expect(document.getElementById('stack')).toBeNull()
    const nav = screen.getByRole('navigation', { name: 'Seções' })
    expect(within(nav).getAllByRole('button').map((button) => button.textContent)).toEqual(['Sobre', 'Projetos', 'Contato'])
  })

  it('CA-16: nenhum texto conversa com quem lê', () => {
    const { container } = render(<App />)
    const text = (container.textContent ?? '').toLowerCase()
    for (const phrase of ['bem-vindo', 'você', 'aqui você encontra', 'se acompanhou', 'obrigado', 'volte em breve', 'me chama']) {
      expect(text, phrase).not.toContain(phrase)
    }
  })

  it('CA-15: o "Sobre" diz quem é e a formação, sem listar linguagens ou ferramentas', () => {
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

  it('CA-06/07: só os contatos preenchidos viram links', () => {
    render(<App />)
    const filled = Object.values(SITE.contacts).filter((value) => value && value.trim()).length
    const footer = screen.getByRole('contentinfo')
    expect(within(footer).queryAllByRole('link')).toHaveLength(filled)
  })

  it('CA-12: "Pular para o conteúdo" aponta para o <main>', () => {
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
  it.each(['/design-system', '/design-system/'])('%s mostra o showcase completo', (path) => {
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
