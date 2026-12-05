import { createContext, useContext, type Dispatch } from 'react'
import type { KomuneAction, KomuneState } from './state'

export interface KomuneContextValue {
  state: KomuneState
  dispatch: Dispatch<KomuneAction>
  /** Sem esperas (pagamento, digitação da IA, abertura): usado nos testes. */
  instant: boolean
}

export const KomuneContext = createContext<KomuneContextValue | null>(null)

/** Estado da demonstração do Komune. Só dentro do `KomuneProvider`. */
export function useKomune() {
  const value = useContext(KomuneContext)
  if (!value) throw new Error('useKomune precisa estar dentro de <KomuneProvider>.')
  return value
}

/** Espera em ms, ou 0 no modo instantâneo. */
export const wait = (instant: boolean, ms: number) => (instant ? 0 : ms)
