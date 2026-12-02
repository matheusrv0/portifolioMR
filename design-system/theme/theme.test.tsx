import { render, renderHook, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { THEME_STORAGE_KEY } from './context'
import { ThemeProvider } from './ThemeProvider'
import { ThemeToggle } from './ThemeToggle'
import { useTheme } from './useTheme'

describe('ThemeProvider + ThemeToggle', () => {
  it('padrão: tema escuro aplicado no <html>', () => {
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>,
    )
    expect(document.documentElement).toHaveClass('dark')
    expect(screen.getByRole('button', { name: 'Mudar para o tema claro' })).toBeInTheDocument()
  })

  it('alternar troca a classe do <html> e guarda a escolha', async () => {
    render(
      <ThemeProvider>
        <ThemeToggle />
      </ThemeProvider>,
    )
    await userEvent.click(screen.getByRole('button', { name: 'Mudar para o tema claro' }))
    expect(document.documentElement).toHaveClass('light')
    expect(document.documentElement).not.toHaveClass('dark')
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')
    expect(screen.getByRole('button', { name: 'Mudar para o tema escuro' })).toBeInTheDocument()
  })

  it('lê a escolha guardada', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'light')
    render(<ThemeProvider />)
    expect(document.documentElement).toHaveClass('light')
  })

  it('ignora valor inválido guardado', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'roxo')
    render(<ThemeProvider />)
    expect(document.documentElement).toHaveClass('dark')
  })

  it('erro: useTheme fora do provider', () => {
    // O React registra o erro no console antes de repassá-lo; aqui ele é esperado.
    const log = vi.spyOn(console, 'error').mockImplementation(() => undefined)
    const silence = (event: ErrorEvent) => event.preventDefault()
    window.addEventListener('error', silence)
    expect(() => renderHook(() => useTheme())).toThrow('useTheme precisa estar dentro de <ThemeProvider>.')
    window.removeEventListener('error', silence)
    log.mockRestore()
  })
})
