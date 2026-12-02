import { ThemeProvider } from '@ds'
import { DesignSystemPage } from './pages/DesignSystemPage'
import { HomePage } from './pages/HomePage'

/** Rotas por caminho (sem biblioteca de rotas): só existem duas páginas por enquanto. */
export function App() {
  const path = window.location.pathname.replace(/\/+$/, '')
  return <ThemeProvider>{path === '/design-system' ? <DesignSystemPage /> : <HomePage />}</ThemeProvider>
}
