import { useMemo, useReducer, type ReactNode } from 'react'
import { KomuneContext } from './context'
import { initialKomune, komuneReducer, type KomuneState } from './state'

export interface KomuneProviderProps {
  children: ReactNode
  /** Estado inicial diferente do padrão (testes). */
  initial?: Partial<KomuneState>
  /** Sem esperas de pagamento, digitação e abertura (testes). */
  instant?: boolean
}

/**
 * Guarda o estado da demonstração do Komune para o celular (`KomuneApp`) e para a lista de fluxos ao
 * lado (`KomuneTour`), que ficam em lugares diferentes do capítulo.
 */
export function KomuneProvider({ children, initial, instant = false }: KomuneProviderProps) {
  const [state, dispatch] = useReducer(komuneReducer, undefined, () => ({ ...initialKomune(), ...initial }))
  const value = useMemo(() => ({ state, dispatch, instant }), [state, instant])
  return <KomuneContext.Provider value={value}>{children}</KomuneContext.Provider>
}
