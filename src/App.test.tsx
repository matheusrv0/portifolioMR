import { render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from './App'

beforeEach(() => {
  vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined)
})

afterEach(() => {
  window.history.pushState({}, '', '/')
})

describe('App — rotas', () => {
  it('/ mostra a página inicial com link para o design system', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: 'Ver design system' })).toHaveAttribute('href', '/design-system')
  })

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
