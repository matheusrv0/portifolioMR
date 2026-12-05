import type { ReactNode } from 'react'
import { Icon } from '../../../components/actions/Icon'
import { useKomune } from './context'

export interface KomuneHeaderProps {
  title: string
  subtitle?: string
  /** Botão de voltar (telas empilhadas). */
  back?: boolean
  /** Botões à direita. */
  actions?: ReactNode
}

/** Cabeçalho de tela do app: voltar, título (recebe o foco ao abrir a tela) e subtítulo. */
export function KomuneHeader({ title, subtitle, back, actions }: KomuneHeaderProps) {
  const { dispatch } = useKomune()
  return (
    <header className="kmn-header">
      {back ? (
        <button type="button" className="kmn-round" aria-label="Voltar" onClick={() => dispatch({ type: 'back' })}>
          <Icon name="arrow-left" />
        </button>
      ) : null}
      <div className="kmn-header-text">
        <h2 className="kmn-title" tabIndex={-1} data-autofocus>
          {title}
        </h2>
        {subtitle ? <p className="kmn-subtitle">{subtitle}</p> : null}
      </div>
      {actions ? <div className="kmn-header-actions">{actions}</div> : null}
    </header>
  )
}
