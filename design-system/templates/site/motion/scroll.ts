import { clamp } from './math'

/*
 * Rolagem lisa da roda do mouse (S-24). Sem isso, cada clique da roda pula ~100 px num quadro só e a
 * página fica parada nos seguintes: é o tranco. Aqui a roda só move um alvo, e o laço de movimento
 * (`frame.ts`) desliza a página até ele no começo de cada quadro, antes das seções. São contas puras:
 * quem lê e escreve a rolagem de verdade é o `frame.ts`.
 */

/** Altura de uma "linha" quando o navegador conta a roda em linhas (Firefox). */
const LINE_PX = 16
/** Fração do caminho até o alvo andada a cada quadro de 60 Hz. */
const GLIDE_EASE = 0.1
/** Mais perto do alvo que isso (px), o deslize encosta nele e para. */
const SETTLE_PX = 0.5
/**
 * Diferença (px) entre a posição escrita no quadro anterior e a lida agora a partir da qual alguém
 * rolou por fora (teclado, barra de rolagem, menu). Folga para o arredondamento do navegador.
 */
const EXTERNAL_PX = 2

/** Converte o giro da roda em pixels (o navegador pode contar em pixels, linhas ou páginas). */
export function wheelPixels(delta: number, mode: number, viewport: number) {
  if (mode === 1) return delta * LINE_PX
  if (mode === 2) return delta * viewport
  return delta
}

export interface Glide {
  /** Deslizando agora. */
  active: boolean
  /** Última posição escrita na página. */
  current: number
  /** Para onde a roda mandou ir. */
  target: number
}

export const createGlide = (): Glide => ({ active: false, current: 0, target: 0 })

/**
 * Um giro da roda: empurra o alvo, preso entre o topo (0) e o fim da página (`max`). Parado, o deslize
 * começa de onde a página está (`scrollY`).
 */
export function glideWheel(glide: Glide, delta: number, scrollY: number, max: number) {
  if (!glide.active) {
    glide.current = scrollY
    glide.target = scrollY
    glide.active = true
  }
  glide.target = clamp(glide.target + delta, 0, Math.max(0, max))
}

/**
 * Um quadro do deslize: devolve a posição a escrever, ou `null` quando não há o que fazer. `scrollY` é
 * a posição real da página; se ela fugiu da última escrita, alguém rolou por fora e o deslize para.
 * `step` é o de `frameStep`, para andar igual em 60 e 144 Hz.
 */
export function glideFrame(glide: Glide, scrollY: number, step: number): number | null {
  if (!glide.active) return null
  if (Math.abs(scrollY - glide.current) > EXTERNAL_PX) {
    glide.active = false
    return null
  }
  let next = glide.current + (glide.target - glide.current) * (1 - (1 - GLIDE_EASE) ** step)
  if (Math.abs(glide.target - next) < SETTLE_PX) {
    next = glide.target
    glide.active = false
  }
  glide.current = next
  return next
}
