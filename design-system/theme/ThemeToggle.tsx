import { Button } from '../components/actions/Button'
import { Icon } from '../components/actions/Icon'
import { useTheme } from './useTheme'

export interface ThemeToggleProps {
  className?: string
}

/** Alterna entre o tema escuro (padrão da marca) e o claro. Feito com o <Button> do sistema. */
export function ThemeToggle({ className }: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme()
  const next = resolvedTheme === 'dark' ? 'light' : 'dark'
  return (
    <Button
      variant="dark"
      size="sm"
      className={className}
      aria-label={next === 'light' ? 'Mudar para o tema claro' : 'Mudar para o tema escuro'}
      icon={<Icon name={next === 'light' ? 'sun' : 'moon'} size={16} />}
      onClick={() => setTheme(next)}
    >
      {next === 'light' ? 'Tema claro' : 'Tema escuro'}
    </Button>
  )
}
