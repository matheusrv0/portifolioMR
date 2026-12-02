import { useContext } from 'react'
import { ThemeContext, type ThemeContextValue } from './context'

/** Lê e troca o tema. Precisa estar dentro de <ThemeProvider>. */
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  if (context === null) throw new Error('useTheme precisa estar dentro de <ThemeProvider>.')
  return context
}
