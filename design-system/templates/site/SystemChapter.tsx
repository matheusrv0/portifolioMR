import { useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { BrowserMock } from './BrowserMock'
import { statValue, type SiteSystem } from './content'
import type { KomuneOwner } from './komune/data'
import { KomuneApp } from './komune/KomuneApp'
import { KomuneProvider } from './komune/KomuneProvider'
import { KomuneTour } from './komune/KomuneTour'
import { writeCounts } from './motion/count'
import { createDescent, descend } from './motion/descent'
import { boxOf, useFrame } from './motion/frame'
import {
  clock,
  easeToward,
  infoReveal,
  panelClip,
  panelOpen,
  PLACEHOLDER_DURATION,
  stickyProgress,
  videoTime,
} from './motion/math'
import { PhoneMock } from './PhoneMock'

export interface SystemChapterProps {
  system: SiteSystem
  /** Dono da conta na demonstração clicável (nome e foto do Perfil). */
  owner: KomuneOwner
}

/** Com o app clicável, o aparelho alcança o mouse devagar (e para enquanto o mouse está em cima). */
const DEMO_TILT_EASE = 0.12

/**
 * Um capítulo de Sistemas e aplicativos (S-10, S-11, S-11b): o painel colorido abre do centro até a
 * tela cheia com o aparelho dentro, e o vídeo (ou a demonstração) anda junto com a rolagem, só na
 * descida. O primeiro número de destaque conta até o valor ao lado do nome.
 *
 * Com `demo`, o celular mostra o app clicável (`KomuneApp`) e a barra de tempo vira a lista de fluxos
 * (`KomuneTour`). Enquanto o mouse está sobre o aparelho, ele para de seguir o mouse, para o clique
 * cair onde a pessoa mira.
 */
export function SystemChapter({ system, owner }: SystemChapterProps) {
  const descent = useRef(createDescent())
  /** Progresso desenhado (0–1), lido também pela demonstração do celular e do navegador. */
  const progress = useRef(0)
  const stat = system.stats?.[0]
  /** Segundo mostrado no relógio; muda direto no DOM, sem renderizar o capítulo a cada segundo. */
  const second = useRef(0)
  const clockRef = useRef<HTMLSpanElement>(null)
  const [duration, setDuration] = useState(0)
  const [videoFailed, setVideoFailed] = useState(false)
  const demo = system.demo === 'komune' && system.device === 'phone'
  const hasVideo = Boolean(system.video) && !videoFailed && !demo
  /** Inclinação seguida pelo aparelho (o mouse suavizado, ou parada com o mouse em cima). */
  const tilt = useRef({ x: 0, y: 0 })
  const hovering = useRef(false)
  const chapter = useRef<HTMLDivElement>(null)
  const ghost = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const device = useRef<HTMLDivElement>(null)
  const info = useRef<HTMLDivElement>(null)
  const counts = useRef<HTMLDivElement>(null)
  const time = useRef<HTMLDivElement>(null)
  const fill = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)

  useFrame(({ viewport, scrollY, step, pointerX: px, pointerY: py, reduced }) => {
    if (!chapter.current) return
    const box = boxOf(chapter.current)
    progress.current = descend(descent.current, stickyProgress(box.top - scrollY, box.height, viewport), 0.12, reduced, step)
    const ap = progress.current
    const open = panelOpen(ap)
    if (panel.current) panel.current.style.clipPath = panelClip(open)
    if (ghost.current) ghost.current.style.transform = `translate3d(${12 - ap * 70}vw, 0, 0)`
    const t = tilt.current
    if (!hovering.current) {
      t.x = easeToward(t.x, px, demo ? DEMO_TILT_EASE : 1, reduced, step)
      t.y = easeToward(t.y, py, demo ? DEMO_TILT_EASE : 1, reduced, step)
    }
    if (device.current) {
      device.current.style.transform = `translate3d(${t.x * 16}px, ${t.y * 12 + (1 - open) * 40}px, 0) rotateY(${t.x * 3}deg) scale(${0.86 + open * 0.14})`
    }
    const reveal = String(infoReveal(open))
    if (info.current) info.current.style.opacity = reveal
    if (counts.current && stat) writeCounts(counts.current.querySelectorAll<HTMLElement>('[data-count]'), [stat], infoReveal(open))
    if (time.current) time.current.style.opacity = reveal
    if (fill.current) fill.current.style.transform = `scaleX(${ap})`

    // Com vídeo, a posição dele segue a rolagem (para frente e para trás).
    let length = PLACEHOLDER_DURATION
    const player = video.current
    if (hasVideo && player && player.duration) {
      length = player.duration
      const target = videoTime(ap, player.duration)
      if (Math.abs(player.currentTime - target) > 0.03) player.currentTime = target
    }
    const current = Math.floor(ap * length)
    const text = clockRef.current?.firstChild
    if (current !== second.current && text) {
      second.current = current
      text.nodeValue = clock(current)
    }
  }, chapter)

  const phone = system.device === 'phone'
  const hover = (inside: boolean) => (event: PointerEvent) => {
    if (event.pointerType === 'mouse') hovering.current = inside
  }
  // Vídeo que falha ao carregar volta para a demonstração (S-11b).
  const player = hasVideo ? (
    <video
      ref={video}
      className="site-video"
      src={system.video}
      muted
      playsInline
      preload="auto"
      aria-label={`Vídeo: ${system.name}`}
      onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
      onError={() => setVideoFailed(true)}
    />
  ) : null

  const sticky: ReactNode = (
    <div className="site-sticky">
      <div ref={ghost} className="site-ghost" aria-hidden="true">
        {system.ghost ?? system.name}
      </div>

      <div ref={panel} className="site-panel" data-panel={system.panel} style={{ clipPath: panelClip(0) }}>
        <div className="site-panel-center" data-device={system.device} data-demo={demo || undefined}>
          <div
            ref={device}
            className={phone ? 'site-phone' : 'site-screen'}
            data-demo={demo || undefined}
            onPointerEnter={demo ? hover(true) : undefined}
            onPointerLeave={demo ? hover(false) : undefined}
          >
            {phone ? (
              <div className="site-phone-screen">
                {demo ? <KomuneApp progress={progress} owner={owner} /> : (player ?? <PhoneMock title={system.name} progress={progress} />)}
              </div>
            ) : (
              (player ?? <BrowserMock title={system.demoTitle ?? system.name} progress={progress} />)
            )}
          </div>
        </div>

        <div ref={info} className="site-chapter-info">
          <p className="site-label">{system.label}</p>
          <h3 className="site-chapter-name">{system.name}</h3>
          {stat ? (
            <div ref={counts} className="site-chapter-stat">
              <span className="site-stat-value" data-count={stat.n !== undefined && !stat.text ? 0 : undefined}>
                {statValue(stat)}
              </span>
              <span className="site-stat-label">{stat.label}</span>
            </div>
          ) : null}
          {system.text ? <p className="site-chapter-text site-hide-sm">{system.text}</p> : null}
        </div>
        {demo ? (
          <div ref={time} className="site-time" data-demo="true">
            <KomuneTour />
          </div>
        ) : (
          <div ref={time} className="site-time" aria-hidden="true">
            <div className="site-time-row">
              <span ref={clockRef}>{clock(0)}</span>
              <span>{clock(duration || PLACEHOLDER_DURATION)}</span>
            </div>
            <div className="site-time-track">
              <div ref={fill} className="site-time-fill" />
            </div>
            {hasVideo ? null : <p className="site-time-note">Vídeo · em gravação</p>}
          </div>
        )}
      </div>
    </div>
  )

  return (
    <div ref={chapter} className="site-chapter">
      {demo ? <KomuneProvider>{sticky}</KomuneProvider> : sticky}
    </div>
  )
}
