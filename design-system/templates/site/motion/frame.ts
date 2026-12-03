import { useEffect, useRef, useSyncExternalStore } from 'react'
import { easeToward } from './math'

/*
 * Laço único de animação do site. Cada seção se inscreve com `useFrame` e, a cada quadro, lê a
 * rolagem e o mouse e move os próprios elementos direto no DOM (sem renderizar o React). Um laço só
 * mantém tudo em sincronia, como no protótipo.
 */

export interface FrameInfo {
  /** Tempo desde o início, em segundos (0 com menos movimento: nada anda sozinho). */
  time: number
  /** Altura da janela. */
  viewport: number
  /** Mouse suavizado, de −1 (esquerda/topo) a 1 (direita/baixo). 0 com menos movimento. */
  pointerX: number
  pointerY: number
  /** Posição real do mouse na janela (px) e se ele está sobre a página. */
  clientX: number
  clientY: number
  pointerInside: boolean
  /** O sistema pede menos movimento. */
  reduced: boolean
}

export type FrameCallback = (frame: FrameInfo) => void

/** Quanto o mouse suavizado anda até o real a cada quadro. */
const POINTER_EASE = 0.07
const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'

const subscribers = new Set<FrameCallback>()
const state = { raf: 0, targetX: 0, targetY: 0, x: 0, y: 0, clientX: 0, clientY: 0, inside: false }

function reducedMotion() {
  return typeof window !== 'undefined' && (window.matchMedia?.(REDUCED_QUERY).matches ?? false)
}

function onPointerMove(event: PointerEvent) {
  state.targetX = (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1
  state.targetY = (event.clientY / Math.max(1, window.innerHeight)) * 2 - 1
  state.clientX = event.clientX
  state.clientY = event.clientY
  state.inside = event.pointerType === 'mouse'
}

function onPointerLeave() {
  state.targetX = 0
  state.targetY = 0
  state.inside = false
}

function tick(now: number) {
  const reduced = reducedMotion()
  state.x = easeToward(state.x, reduced ? 0 : state.targetX, POINTER_EASE, reduced)
  state.y = easeToward(state.y, reduced ? 0 : state.targetY, POINTER_EASE, reduced)
  const frame: FrameInfo = {
    time: reduced ? 0 : now / 1000,
    viewport: window.innerHeight || 1,
    pointerX: state.x,
    pointerY: state.y,
    clientX: state.clientX,
    clientY: state.clientY,
    pointerInside: state.inside,
    reduced,
  }
  for (const callback of subscribers) callback(frame)
  state.raf = window.requestAnimationFrame(tick)
}

function start() {
  if (state.raf || typeof window === 'undefined' || typeof window.requestAnimationFrame !== 'function') return
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  document.documentElement.addEventListener('pointerleave', onPointerLeave)
  state.raf = window.requestAnimationFrame(tick)
}

function stop() {
  if (!state.raf) return
  window.cancelAnimationFrame(state.raf)
  state.raf = 0
  window.removeEventListener('pointermove', onPointerMove)
  document.documentElement.removeEventListener('pointerleave', onPointerLeave)
}

/** Inscreve uma função no laço. Devolve a função que cancela a inscrição. */
export function subscribeFrame(callback: FrameCallback) {
  subscribers.add(callback)
  start()
  return () => {
    subscribers.delete(callback)
    if (subscribers.size === 0) stop()
  }
}

/** Roda `callback` a cada quadro enquanto o componente estiver na tela. */
export function useFrame(callback: FrameCallback) {
  const latest = useRef(callback)
  useEffect(() => {
    latest.current = callback
  })
  useEffect(() => subscribeFrame((frame) => latest.current(frame)), [])
}

/** O sistema pede menos movimento (reage se a preferência mudar). */
export function useReducedMotion() {
  return useSyncExternalStore(
    (notify) => {
      const query = window.matchMedia?.(REDUCED_QUERY)
      query?.addEventListener('change', notify)
      return () => query?.removeEventListener('change', notify)
    },
    reducedMotion,
    () => false,
  )
}

// ——— Rótulo do cursor ("Abrir" sobre a tela da frente) ———

let cursorLabel = ''
const cursorListeners = new Set<() => void>()

/** Troca o rótulo do cursor em anel ('' = anel vazio). */
export function setCursorLabel(next: string) {
  if (cursorLabel === next) return
  cursorLabel = next
  for (const listener of cursorListeners) listener()
}

export function useCursorLabel() {
  return useSyncExternalStore(
    (notify) => {
      cursorListeners.add(notify)
      return () => cursorListeners.delete(notify)
    },
    () => cursorLabel,
    () => '',
  )
}
