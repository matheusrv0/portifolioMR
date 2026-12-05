import { Fragment, useRef } from 'react'
import { createDescent, descend } from './motion/descent'
import { boxOf, setStyle, useFrame } from './motion/frame'
import { marqueeShift, viewportProgress } from './motion/math'

export interface SiteBandProps {
  /** Palavras em sequência; alternam cheia e vazada. */
  words: string[]
}

/** Cópias da sequência na faixa: o desenho se repete a cada uma (25% da faixa). */
const COPIES = 4

/**
 * Faixa entre o Sobre e os Sites: "Sites · Sistemas · Aplicativos" em letra grande, andando com a
 * rolagem (só na descida) e devagar sozinha. Decorativa: o conteúdo de verdade está nas seções.
 */
export function SiteBand({ words }: SiteBandProps) {
  const band = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const progress = useRef(createDescent())

  useFrame(({ viewport, scrollY, step, time, reduced }) => {
    if (!band.current || !track.current) return
    const box = boxOf(band.current)
    const q = descend(progress.current, viewportProgress(box.top - scrollY, box.height, viewport), 0.12, reduced, step)
    const shift = marqueeShift(q, time, 0.7, 0.016)
    setStyle(track.current, 'transform', `translate3d(${-shift * (100 / COPIES)}%, 0, 0)`)
  }, band)

  return (
    <div ref={band} className="site-band" aria-hidden="true">
      <div ref={track} className="site-band-track">
        {Array.from({ length: COPIES }, (_, copy) => (
          <span key={copy} className="site-band-copy">
            {words.map((word, index) => (
              <Fragment key={index}>
                <span className="site-band-word" data-outline={index % 2 === 1 || undefined}>
                  {word}
                </span>
                <span className="site-band-dot" />
              </Fragment>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}
