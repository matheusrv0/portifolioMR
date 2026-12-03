import { useRef, type MutableRefObject } from 'react'
import { useFrame } from './motion/frame'
import { marqueeShift } from './motion/math'

export interface MarqueeProps {
  text: string
  /** `outline` = texto vazado (Sobre) · `name` = nome grande alternando cheio e vazado (Contato). */
  variant: 'outline' | 'name'
  /** Progresso da seção (0–1), atualizado pela seção a cada quadro. */
  progress: MutableRefObject<number>
  /** Quanto a faixa anda por seção rolada. */
  rate: number
  /** Quanto anda sozinha por segundo (0 com menos movimento). */
  speed: number
}

const COPIES = 4

/** Faixa de texto em loop que anda com a rolagem e devagar sozinha. Decorativa. */
export function Marquee({ text, variant, progress, rate, speed }: MarqueeProps) {
  const track = useRef<HTMLDivElement>(null)
  // O desenho se repete a cada cópia (vazado) ou a cada duas (cheio + vazado).
  const loop = variant === 'name' ? 200 / COPIES : 100 / COPIES

  useFrame(({ time }) => {
    if (!track.current) return
    const shift = marqueeShift(progress.current, time, rate, speed)
    track.current.style.transform = `translate3d(${-shift * loop}%, 0, 0)`
  })

  return (
    <div ref={track} className={`site-marquee site-marquee--${variant}`} aria-hidden="true">
      {Array.from({ length: COPIES }, (_, index) => (
        <span key={index}>{text}</span>
      ))}
    </div>
  )
}
