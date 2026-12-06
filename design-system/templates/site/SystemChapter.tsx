import { useRef, useState, type PointerEvent, type ReactNode } from 'react'
import { BrowserMock } from './BrowserMock'
import type { SiteSystem } from './content'
import type { KomuneOwner } from './komune/data'
import { KomuneApp } from './komune/KomuneApp'
import { KomuneProvider } from './komune/KomuneProvider'
import { KomuneTour } from './komune/KomuneTour'
import { createDescent, descend } from './motion/descent'
import { boxOf, useFrame } from './motion/frame'
import { chapterEnter, clock, PLACEHOLDER_DURATION, stickyProgress, videoTime } from './motion/math'
import { PhoneMock } from './PhoneMock'
import { SiteStats } from './SiteStats'

export interface SystemChapterProps {
  system: SiteSystem
  /** Dono da conta na demonstração clicável (nome e foto do Perfil). */
  owner: KomuneOwner
}

/**
 * Um capítulo de Sistemas e aplicativos (S-10, S-11, S-11b), no mesmo padrão dos capítulos de sites:
 * cartão de tela inteira que sobe por cima do anterior, com o texto à esquerda e o aparelho à direita.
 * O movimento da pilha é escrito pela `SystemsSection`; aqui só anda o que é do aparelho: o vídeo (ou
 * a demonstração) segue a rolagem enquanto o cartão está preso, só na descida.
 *
 * Com `demo`, o celular mostra o app clicável (`KomuneApp`) e a barra de tempo vira a lista de fluxos
 * (`KomuneTour`). Com o mouse em cima do celular, o cartão para de seguir o mouse, para o clique cair
 * onde a pessoa mira.
 */
export function SystemChapter({ system, owner }: SystemChapterProps) {
  const descent = useRef(createDescent())
  /** Progresso desenhado (0–1) enquanto o cartão está preso, lido pela demonstração do aparelho. */
  const progress = useRef(0)
  /** Entrada do cartão (0–1): a abertura do app clicável toca quando ele chega. */
  const entered = useRef(0)
  /** Segundo mostrado no relógio; muda direto no DOM, sem renderizar o capítulo a cada segundo. */
  const second = useRef(0)
  const clockRef = useRef<HTMLSpanElement>(null)
  const [duration, setDuration] = useState(0)
  const [videoFailed, setVideoFailed] = useState(false)
  const demo = system.demo === 'komune' && system.device === 'phone'
  const hasVideo = Boolean(system.video) && !videoFailed && !demo
  const stats = system.stats ?? []
  const chapter = useRef<HTMLDivElement>(null)
  const fill = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)

  useFrame(({ viewport, scrollY, step, reduced }) => {
    if (!chapter.current) return
    const box = boxOf(chapter.current)
    entered.current = chapterEnter(box.top - scrollY, viewport)
    if (demo) return
    progress.current = descend(descent.current, stickyProgress(box.top - scrollY, box.height, viewport), 0.12, reduced, step)
    const ap = progress.current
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
  const hold = (inside: boolean) => (event: PointerEvent) => {
    if (event.pointerType === 'mouse' && chapter.current) chapter.current.dataset.hold = String(inside)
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

  const card: ReactNode = (
    <article className="site-chap-card">
      <div className="site-chap-inner site-system-inner" data-part="inner" data-device={system.device}>
        <div className="site-chap-copy site-system-copy" data-part="copy">
          <div className="site-chap-head">
            <p className="site-label">{system.label}</p>
            <h3 className="site-project-name" data-part="name">
              {system.name}
            </h3>
            {system.text ? <p className="site-project-text site-hide-sm">{system.text}</p> : null}
            {stats.length > 0 ? <SiteStats stats={stats} size="lg" count /> : null}
          </div>
          {demo ? (
            <div className="site-time">
              <KomuneTour />
            </div>
          ) : (
            <div className="site-time" aria-hidden="true">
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

        <div className="site-chap-media site-device-media" data-device={system.device}>
          <div
            className={phone ? 'site-phone' : 'site-screen'}
            data-part="frame"
            data-panel={system.panel}
            data-demo={demo || undefined}
            onPointerEnter={demo ? hold(true) : undefined}
            onPointerLeave={demo ? hold(false) : undefined}
          >
            {phone ? (
              <div className="site-phone-screen">
                {demo ? <KomuneApp progress={entered} owner={owner} /> : (player ?? <PhoneMock title={system.name} progress={progress} />)}
              </div>
            ) : (
              (player ?? <BrowserMock title={system.demoTitle ?? system.name} progress={progress} />)
            )}
          </div>
        </div>
      </div>
      <div className="site-chap-dim" data-part="dim" aria-hidden="true" />
    </article>
  )

  return (
    <div ref={chapter} className="site-chap" data-slow={demo || undefined}>
      {demo ? <KomuneProvider>{card}</KomuneProvider> : card}
    </div>
  )
}
