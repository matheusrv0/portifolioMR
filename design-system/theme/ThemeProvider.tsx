import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { THEME_STORAGE_KEY, ThemeContext, type ResolvedTheme, type Theme } from './context'

export interface ThemeProviderProps {
  children?: ReactNode
  /** Padrão "dark": o chão escuro é a cara da marca. */
  defaultTheme?: Theme
  storageKey?: string
}

const isTheme = (value: string | null): value is Theme =>
  value === 'dark' || value === 'light' || value === 'system'

const systemTheme = (): ResolvedTheme =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark'

/**
 * Aplica `.dark` ou `.light` no <html> e guarda a escolha no localStorage.
 * Mesmo padrão do ThemeProvider de Vite da documentação do shadcn/ui, com o escuro como padrão.
 */
export function ThemeProvider({ children, defaultTheme = 'dark', storageKey = THEME_STORAGE_KEY }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(() => {
    const stored = typeof window === 'undefined' ? null : window.localStorage.getItem(storageKey)
    return isTheme(stored) ? stored : defaultTheme
  })
  const resolvedTheme: ResolvedTheme = theme === 'system' ? systemTheme() : theme

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove('dark', 'light')
    root.classList.add(resolvedTheme)
  }, [resolvedTheme])

  const value = useMemo(
    () => ({
      theme,
      resolvedTheme,
      setTheme: (next: Theme) => {
        window.localStorage.setItem(storageKey, next)
        setThemeState(next)
      },
    }),
    [theme, resolvedTheme, storageKey],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
