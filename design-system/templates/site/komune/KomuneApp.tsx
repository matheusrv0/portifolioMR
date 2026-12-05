import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MutableRefObject } from 'react'
import { useFrame, useReducedMotion } from '../motion/frame'
import { panelOpen } from '../motion/math'
import { useKomune } from './context'
import type { KomuneOwner } from './data'
import { KomuneScreen } from './KomuneScreen'
import { KomuneSheets } from './KomuneSheets'
import { KomuneSplash } from './KomuneSplash'
import { KomuneStatusBar } from './KomuneStatusBar'
import { KomuneTabBar } from './KomuneTabBar'
import { currentRoute, type Route } from './state'
import './komune.css'

export interface KomuneAppProps {
  /** Progresso do capítulo (0–1): a abertura toca quando o painel abre. */
  progress: MutableRefObject<number>
  /** Dono da conta (nome e foto do Perfil). */
  owner: KomuneOwner
}

/** Largura da tela desenhada (px). O `zoom` encaixa essa tela na largura real do aparelho. */
const CANVAS_WIDTH = 360
/** Quanto o painel precisa estar aberto para a abertura tocar. */
const SPLASH_AT = 0.6
const TOAST_MS = 2600

const routeId = (route: Route) => ('id' in route ? `${route.name}:${route.id}` : route.name)

/**
 * O Komune de verdade dentro do celular, clicável: abertura, Início, Descobrir eventos, página do
 * evento com compra de ingresso, Marketplace com contratação e pagamento retido, Komune AI e Perfil.
 * Desenhado numa tela de 360 px e encaixado no aparelho com `zoom` (o texto continua nítido).
 *
 * A roda do mouse só rola o app depois de um clique dentro dele (e volta para a página quando o mouse
 * sai): sem isso, quem só está rolando o site ficaria preso no celular.
 */
export function KomuneApp({ progress, owner }: KomuneAppProps) {
  const { state, dispatch } = useKomune()
  const root = useRef<HTMLDivElement>(null)
  const base = useRef<HTMLDivElement>(null)
  const [scroll, setScroll] = useState(false)
  const [playing, setPlaying] = useState(false)
  const route = currentRoute(state)
  const key = state.stack.map(routeId).join('/')
  const first = useRef(true)
  const reduced = useReducedMotion()

  // Encaixa a tela de 360 px no aparelho, em qualquer tamanho de janela.
  useLayoutEffect(() => {
    const element = root.current
    if (!element) return
    const fit = () => {
      const width = element.clientWidth
      const height = element.clientHeight
      if (!width || !height) return
      const zoom = width / CANVAS_WIDTH
      element.style.setProperty('--kmn-zoom', String(zoom))
      element.style.setProperty('--kmn-canvas-w', `${CANVAS_WIDTH}px`)
      element.style.setProperty('--kmn-canvas-h', `${height / zoom}px`)
    }
    fit()
    if (typeof ResizeObserver !== 'function') return
    const observer = new ResizeObserver(fit)
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  // A abertura toca uma vez, quando o painel do capítulo abre (com menos movimento, pula direto).
  // A preferência vem do sistema: o `reduced` do quadro também vale no primeiro quadro, por outro motivo.
  useFrame(() => {
    if (state.booted || playing || panelOpen(progress.current) < SPLASH_AT) return
    if (reduced) dispatch({ type: 'boot' })
    else setPlaying(true)
  }, root)

  const boot = useCallback(() => dispatch({ type: 'boot' }), [dispatch])

  // Aviso some sozinho.
  const toast = state.toast
  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => dispatch({ type: 'toast-done', id: toast.id }), TOAST_MS)
    return () => window.clearTimeout(timer)
  }, [toast, dispatch])

  // Folha aberta: a tela de trás não recebe clique nem foco.
  useEffect(() => {
    const element = base.current
    if (!element) return
    if (state.sheet) element.setAttribute('inert', '')
    else element.removeAttribute('inert')
  }, [state.sheet, state.booted])

  // Tela nova: o foco vai para o título dela, se estava dentro do app (ou se perdeu com a tela velha).
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const active = document.activeElement
    if (active && active !== document.body && !root.current?.contains(active)) return
    base.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus({ preventScroll: true })
  }, [key])

  const bleed = route.name === 'event' || route.name === 'supplier'

  return (
    <div
      ref={root}
      className="kmn"
      data-scroll={scroll ? 'on' : 'off'}
      role="group"
      aria-roledescription="demonstração"
      aria-label="App Komune, clicável"
      onPointerDown={(event) => {
        if (event.pointerType === 'mouse') setScroll(true)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setScroll(false)
      }}
      onFocus={() => setScroll(true)}
    >
      <div className="kmn-canvas">
        {state.booted ? (
          <>
            <div ref={base} className="kmn-base">
              <div key={key} className="kmn-stage" data-motion={state.motion}>
                <KomuneScreen route={route} owner={owner} />
              </div>
              {bleed ? null : <KomuneTabBar />}
            </div>
            <KomuneSheets owner={owner} />
            {toast ? (
              <p key={toast.id} className="kmn-toast" role="status">
                {toast.text}
              </p>
            ) : null}
          </>
        ) : (
          <KomuneSplash playing={playing} onDone={boot} />
        )}
        <KomuneStatusBar tone={state.booted && bleed && !state.sheet ? 'light' : 'dark'} />
        <span className="kmn-home-indicator" aria-hidden="true" />
      </div>
    </div>
  )
}
