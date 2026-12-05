import { easeToward } from './math'

/*
 * Movimento só na descida. Fora o Início, o progresso de cada seção só anda para a frente: subindo a
 * página, o que já apareceu fica como está. Quando o Início volta a cobrir a tela, tudo zera e anima de
 * novo na próxima descida.
 *
 * O zero é global (um contador de "voltas ao Início"): as seções longe da tela não rodam a cada
 * quadro, então cada uma percebe a volta na próxima vez que rodar.
 */

let generation = 0

/** Zera o progresso de todas as seções. O Início chama a cada quadro em que cobre a tela inteira. */
export function resetDescent() {
  generation += 1
}

/** Progresso de uma seção que só anda na descida. Crie um por efeito (`createDescent`) e guarde num ref. */
export interface Descent {
  /** Maior progresso visto desde a última volta ao Início. */
  held: number
  /** Progresso suavizado, o que a seção desenha. */
  eased: number
  /** Volta ao Início em que `held` foi medido. */
  generation: number
}

export const createDescent = (): Descent => ({ held: 0, eased: 0, generation: -1 })

/**
 * Recebe o progresso cru deste quadro e devolve o progresso a desenhar: o maior já visto, suavizado
 * (`k` e `step` como em `easeToward`). Depois de uma volta ao Início, recomeça do valor atual sem
 * suavizar, para nada voltar para trás na tela.
 */
export function descend(state: Descent, raw: number, k: number, reduced: boolean, step = 1) {
  if (state.generation !== generation) {
    state.generation = generation
    state.held = raw
    state.eased = raw
    return raw
  }
  if (raw > state.held) state.held = raw
  state.eased = easeToward(state.eased, state.held, k, reduced, step)
  return state.eased
}
