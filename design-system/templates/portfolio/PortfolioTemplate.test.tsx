import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { CaseView } from './CaseView'
import { PROJECTS } from './data'
import { PortfolioTemplate } from './PortfolioTemplate'

beforeEach(() => {
  // jsdom não implementa rolagem.
  vi.spyOn(window, 'scrollTo').mockImplementation(() => undefined)
})

describe('PortfolioTemplate', () => {
  it('home: hero, seções e navegação', () => {
    render(<PortfolioTemplate navPosition="static" />)
    expect(screen.getByRole('heading', { name: 'Portfólio' })).toBeInTheDocument()
    const nav = screen.getByRole('navigation', { name: 'Seções' })
    expect(within(nav).getAllByRole('button')).toHaveLength(4)
  })

  it('filtro: selecionar um projeto mostra só ele; clicar de novo limpa', async () => {
    render(<PortfolioTemplate navPosition="static" />)
    const filter = screen.getByRole('button', { name: 'Atlas', pressed: false })
    await userEvent.click(filter)
    expect(screen.getByRole('button', { name: 'Atlas', pressed: true })).toBeInTheDocument()
    expect(screen.queryByText(PROJECTS[1].bold)).toBeNull()
    await userEvent.click(screen.getByRole('button', { name: 'Atlas', pressed: true }))
    expect(screen.getByText(PROJECTS[1].bold)).toBeInTheDocument()
  })

  it('abrir um projeto mostra o case; voltar retorna à home', async () => {
    render(<PortfolioTemplate navPosition="static" />)
    const openButtons = screen.getAllByRole('button', { name: 'Verde' }).filter((b) => !b.hasAttribute('aria-pressed'))
    await userEvent.click(openButtons[0])
    expect(screen.getByRole('heading', { name: 'Verde Café' })).toBeInTheDocument()
    const back = screen.getAllByRole('button', { name: 'Projetos' }).find((button) => !button.closest('nav'))
    expect(back).toBeDefined()
    await userEvent.click(back as HTMLElement)
    expect(screen.getByRole('heading', { name: 'Portfólio' })).toBeInTheDocument()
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
})
