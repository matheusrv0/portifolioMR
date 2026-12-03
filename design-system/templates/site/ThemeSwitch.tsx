import { useTheme } from '../../theme/useTheme'

/** Interruptor claro/escuro do site (S-15). Usa o ThemeProvider do sistema, que guarda a escolha. */
export function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme()
  const dark = resolvedTheme === 'dark'
  return (
    <button
      type="button"
      className="site-switch"
      data-dark={dark}
      aria-label={dark ? 'Mudar para o tema claro' : 'Mudar para o tema escuro'}
      onClick={() => setTheme(dark ? 'light' : 'dark')}
    >
      <span className="site-switch-knob" />
    </button>
  )
}
