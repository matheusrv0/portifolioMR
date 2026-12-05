import { useRef, type MutableRefObject } from 'react'
import { setStyle, useFrame } from './motion/frame'
import { marqueeShift } from './motion/math'

export interface MarqueeProps {
  text: string
  /** Progresso da seção (0–1), atualizado pela seção a cada quadro. */
  progress: MutableRefObject<number>
  /** Quanto a faixa anda por seção rolada. */
  rate: number
  /** Quanto anda sozinha por segundo (0 com menos movimento). */
  speed: number
}

const COPIES = 4
/** O desenho se repete a cada duas cópias (cheia + vazada): metade da faixa. */
const LOOP = 200 / COPIES

/** Faixa com o nome grande, alternando cheio e vazado, que anda com a rolagem e devagar sozinha. Decorativa. */
export function Marquee({ text, progress, rate, speed }: MarqueeProps) {
  const track = useRef<HTMLDivElement>(null)

  useFrame(({ time }) => {
    if (!track.current) return
    const shift = marqueeShift(progress.current, time, rate, speed)
    setStyle(track.current, 'transform', `translate3d(${-shift * LOOP}%, 0, 0)`)
  }, track)

  return (
    <div ref={track} className="site-marquee" aria-hidden="true">
      {Array.from({ length: COPIES }, (_, index) => (
        <span key={index}>{text}</span>
      ))}
    </div>
  )
}
