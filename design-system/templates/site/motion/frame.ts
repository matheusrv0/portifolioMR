import { useEffect, useRef, useSyncExternalStore, type RefObject } from 'react'
import { easeToward, frameStep } from './math'
import { createGlide, glideFrame, glideWheel, wheelPixels } from './scroll'

/*
 * Laço único de animação do site. Cada seção se inscreve com `useFrame` e, a cada quadro, lê a
 * rolagem e o mouse e move os próprios elementos direto no DOM (sem renderizar o React). Um laço só
 * mantém tudo em sincronia, como no protótipo.
 */

export interface FrameInfo {
  /** Tempo desde o início, em segundos (0 com menos movimento: nada anda sozinho). */
  time: number
  /** Quantos quadros de 60 Hz se passaram desde o último (1 a 60 Hz, ~0,42 a 144 Hz). Vai para `easeToward`. */
  step: number
  /** Altura da janela. */
  viewport: number
  /** Rolagem da página neste quadro (já com o deslize da roda aplicado). Use com `boxOf`. */
  scrollY: number
  /** Mouse suavizado, de −1 (esquerda/topo) a 1 (direita/baixo). 0 com menos movimento. */
  pointerX: number
  pointerY: number
  /** Posição real do mouse na janela (px) e se ele está sobre a página. */
  clientX: number
  clientY: number
  pointerInside: boolean
  /**
   * O sistema pede menos movimento. Também vem `true` no primeiro quadro de uma seção que acabou de
   * voltar para perto da tela (veja `useFrame`): as suavizações encostam no alvo de uma vez.
   */
  reduced: boolean
}

export type FrameCallback = (frame: FrameInfo) => void

/** Quanto o mouse suavizado anda até o real a cada quadro. */
const POINTER_EASE = 0.07
const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'

/** Margem em volta da tela em que uma seção continua trabalhando: meia tela acima e meia abaixo. */
const NEAR_MARGIN = '50% 0%'

const subscribers = new Set<FrameCallback>()
const state = { raf: 0, last: 0, targetX: 0, targetY: 0, x: 0, y: 0, clientX: 0, clientY: 0, inside: false }
const glide = createGlide()
/** Quantos componentes ligaram a rolagem lisa (`useSmoothScroll`). */
let smoothUsers = 0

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
  const step = state.last ? frameStep(now - state.last) : 1
  state.last = now
  // Primeiro a página desliza; só depois as seções leem a posição, todas no mesmo quadro (S-24).
  const before = window.scrollY
  const next = pageLocked() ? stopGlide() : glideFrame(glide, before, step)
  if (next !== null) window.scrollTo({ top: next, behavior: 'instant' })
  const scrollY = next === null ? before : window.scrollY
  state.x = easeToward(state.x, reduced ? 0 : state.targetX, POINTER_EASE, reduced, step)
  state.y = easeToward(state.y, reduced ? 0 : state.targetY, POINTER_EASE, reduced, step)
  const frame: FrameInfo = {
    time: reduced ? 0 : now / 1000,
    step,
    viewport: window.innerHeight || 1,
    scrollY,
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
  watchBoxes()
  state.raf = window.requestAnimationFrame(tick)
}

function stop() {
  if (!state.raf) return
  window.cancelAnimationFrame(state.raf)
  state.raf = 0
  state.last = 0
  window.removeEventListener('pointermove', onPointerMove)
  document.documentElement.removeEventListener('pointerleave', onPointerLeave)
  unwatchBoxes()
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

/**
 * Roda `callback` a cada quadro enquanto o componente estiver montado. Com `target`, só enquanto esse
 * elemento estiver perto da tela (meia tela de margem): longe dela, a seção não gasta nada. No primeiro
 * quadro e sempre que volta para perto, o quadro vem com `reduced: true`, para as suavizações
 * encostarem no alvo ainda fora da vista.
 */
export function useFrame(callback: FrameCallback, target?: RefObject<Element | null>) {
  const latest = useRef(callback)
  useEffect(() => {
    latest.current = callback
  })
  useEffect(() => {
    let near = true
    let fresh = Boolean(target)
    const element = target?.current
    const observer =
      element && typeof IntersectionObserver === 'function'
        ? new IntersectionObserver(
            (entries) => {
              const now = entries[entries.length - 1]?.isIntersecting ?? near
              if (now && !near) fresh = true
              near = now
            },
            { rootMargin: NEAR_MARGIN },
          )
        : undefined
    if (element) observer?.observe(element)
    const unsubscribe = subscribeFrame((frame) => {
      if (!near) return
      latest.current(fresh ? { ...frame, reduced: true } : frame)
      fresh = false
    })
    return () => {
      unsubscribe()
      observer?.disconnect()
    }
  }, [target])
}

// ——— Rolagem lisa da roda (S-24) ———

/** A página está travada (ex.: página do projeto aberta, que trava o `html` com `overflow: hidden`). */
function pageLocked() {
  const locks = [document.documentElement.style, document.body?.style]
  return locks.some((style) => style?.overflow === 'hidden' || style?.overflowY === 'hidden')
}

function stopGlide() {
  glide.active = false
  return null
}

const SCROLLS = /(auto|scroll|overlay)/

/** Entre o alvo do evento e a página existe algo que rola sozinho (a roda deve rolar só ele). */
function insideScroller(target: EventTarget | null) {
  for (let node = target instanceof Element ? target : null; node; node = node.parentElement) {
    if (node === document.body || node === document.documentElement) return false
    if (node.scrollHeight > node.clientHeight && SCROLLS.test(getComputedStyle(node).overflowY)) return true
  }
  return false
}

function onWheel(event: WheelEvent) {
  if (event.defaultPrevented || event.ctrlKey || event.shiftKey || event.deltaY === 0) return
  if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return
  if (reducedMotion() || pageLocked() || insideScroller(event.target)) return
  const max = pageHeight() - window.innerHeight
  if (max <= 0) return
  event.preventDefault()
  // Parado, interrompe qualquer rolagem suave do próprio navegador (menu, marcador) antes de assumir.
  if (!glide.active) window.scrollTo({ top: window.scrollY, behavior: 'instant' })
  glideWheel(glide, wheelPixels(event.deltaY, event.deltaMode, window.innerHeight), window.scrollY, max)
}

const idle = () => {}

/**
 * Liga a rolagem lisa da roda do mouse enquanto o componente estiver montado (S-24). Teclado, barra de
 * rolagem, menu, links e tela de toque continuam com o navegador; com menos movimento (S-18), a roda
 * também. Mantém o laço rodando, porque é ele que desliza a página.
 */
export function useSmoothScroll() {
  useEffect(() => {
    smoothUsers += 1
    if (smoothUsers === 1) window.addEventListener('wheel', onWheel, { passive: false })
    const unsubscribe = subscribeFrame(idle)
    return () => {
      unsubscribe()
      smoothUsers -= 1
      if (smoothUsers === 0) {
        window.removeEventListener('wheel', onWheel)
        glide.active = false
      }
    }
  }, [])
}

// ——— Medidas das seções ———

export interface Box {
  /** Topo do elemento na página (não na janela): `top - scrollY` dá a posição na janela. */
  top: number
  height: number
}

let boxes = new WeakMap<Element, Box>()
let page = 0
let watching = false
let resizeObserver: ResizeObserver | undefined

function forgetBoxes() {
  boxes = new WeakMap()
  page = 0
}

function watchBoxes() {
  forgetBoxes()
  watching = true
  window.addEventListener('resize', forgetBoxes)
  if (typeof ResizeObserver === 'function') {
    resizeObserver = new ResizeObserver(forgetBoxes)
    resizeObserver.observe(document.body)
  }
}

function unwatchBoxes() {
  watching = false
  window.removeEventListener('resize', forgetBoxes)
  resizeObserver?.disconnect()
  resizeObserver = undefined
  forgetBoxes()
}

/**
 * Posição e altura de um elemento na página. Mede uma vez e guarda até a página mudar de tamanho: medir
 * a cada quadro, entre uma escrita de estilo e outra, força o navegador a recalcular o estilo várias
 * vezes por quadro. Só para elementos que o movimento não desloca (as seções, não o que está dentro delas).
 */
export function boxOf(element: Element): Box {
  const saved = boxes.get(element)
  if (saved) return saved
  const rect = element.getBoundingClientRect()
  const box = { top: rect.top + window.scrollY, height: rect.height }
  if (watching) boxes.set(element, box)
  return box
}

/** Altura total da página (guardada como em `boxOf`). */
export function pageHeight() {
  if (page && watching) return page
  page = document.documentElement.scrollHeight
  return page
}

type StyleProperty = 'opacity' | 'transform' | 'visibility' | 'pointerEvents' | 'zIndex'
const written = new WeakMap<HTMLElement, Partial<Record<StyleProperty, string>>>()

/**
 * Escreve um estilo só quando o valor muda. Usado nas listas (palavras, telas da pilha): parado, o
 * quadro não mexe em nada e o navegador não recalcula estilo à toa. Só para elementos cujo `style`
 * o React não controla.
 */
export function setStyle(node: HTMLElement, property: StyleProperty, value: string) {
  const last = written.get(node) ?? {}
  if (last[property] === value) return
  last[property] = value
  written.set(node, last)
  node.style[property] = value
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
