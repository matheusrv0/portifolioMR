import { useRef, useState } from 'react'
import { BrowserMock } from './BrowserMock'
import type { SiteSystem } from './content'
import { useFrame } from './motion/frame'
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
  index: number
  total: number
  /** Número da seção no rótulo ("04"). */
  number: string
  /** Só o primeiro capítulo leva o título da seção (h2). */
  headingId?: string
}

const pad = (value: number) => String(value).padStart(2, '0')

/**
 * Um capítulo de Sistemas e aplicativos (S-10, S-11, S-11b): o painel colorido abre do centro até a
 * tela cheia com o aparelho dentro, e o vídeo (ou a demonstração) anda junto com a rolagem.
 */
export function SystemChapter({ system, index, total, number, headingId }: SystemChapterProps) {
  const progress = useRef(0)
  const [second, setSecond] = useState(0)
  const [duration, setDuration] = useState(0)
  const [videoFailed, setVideoFailed] = useState(false)
  const hasVideo = Boolean(system.video) && !videoFailed
  const chapter = useRef<HTMLDivElement>(null)
  const ghost = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const device = useRef<HTMLDivElement>(null)
  const info = useRef<HTMLDivElement>(null)
  const time = useRef<HTMLDivElement>(null)
  const fill = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)

  useFrame(({ viewport, pointerX: px, pointerY: py, reduced }) => {
    if (!chapter.current) return
    const rect = chapter.current.getBoundingClientRect()
    progress.current = easeToward(progress.current, stickyProgress(rect.top, rect.height, viewport), 0.12, reduced)
    const ap = progress.current
    const open = panelOpen(ap)
    if (panel.current) panel.current.style.clipPath = panelClip(open)
    if (ghost.current) ghost.current.style.transform = `translate3d(${12 - ap * 70}vw, 0, 0)`
    if (device.current) {
      device.current.style.transform = `translate3d(${px * 16}px, ${py * 12 + (1 - open) * 40}px, 0) rotateY(${px * 3}deg) scale(${0.86 + open * 0.14})`
    }
    const reveal = String(infoReveal(open))
    if (info.current) info.current.style.opacity = reveal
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
    if (current !== second) setSecond(current)
  })

  const Heading = headingId ? 'h2' : 'p'
  const phone = system.device === 'phone'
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

  return (
    <div ref={chapter} className="site-chapter">
      <div className="site-sticky">
        <div className="site-section-head site-section-head--under">
          <Heading id={headingId} className="site-eyebrow">
            {number} — Sistemas e aplicativos
          </Heading>
          <span className="site-num">
            {pad(index + 1)} / {pad(total)}
          </span>
        </div>
        <div ref={ghost} className="site-ghost" aria-hidden="true">
          {system.ghost ?? system.name}
        </div>

        <div ref={panel} className="site-panel" data-panel={system.panel} style={{ clipPath: panelClip(0) }}>
          <div className="site-panel-center" data-device={system.device}>
            <div ref={device} className={phone ? 'site-phone' : 'site-screen'}>
              {phone ? (
                <div className="site-phone-screen">
                  {player ?? <PhoneMock title={system.name} progress={progress} />}
                </div>
              ) : (
                (player ?? <BrowserMock title={system.demoTitle ?? system.name} progress={progress} />)
              )}
            </div>
          </div>

          <div ref={info} className="site-chapter-info">
            <p className="site-label">{system.label}</p>
            <h3 className="site-chapter-name">{system.name}</h3>
            {system.text ? <p className="site-chapter-text site-hide-sm">{system.text}</p> : null}
          </div>
          <div ref={time} className="site-time" aria-hidden="true">
            <div className="site-time-row">
              <span>{clock(second)}</span>
              <span>{clock(duration || PLACEHOLDER_DURATION)}</span>
            </div>
            <div className="site-time-track">
              <div ref={fill} className="site-time-fill" />
            </div>
            {hasVideo ? null : <p className="site-time-note">Vídeo · em gravação</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
