import { useRef } from 'react'
import { clamp } from './motion/math'
import { pageHeight, setStyle, useFrame } from './motion/frame'

/** Barra fina no topo com quanto da página já foi rolado (S-17). */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null)
  useFrame(({ viewport, scrollY }) => {
    if (!bar.current) return
    const max = pageHeight() - viewport
    setStyle(bar.current, 'transform', `scaleX(${max > 0 ? clamp(scrollY / max) : 0})`)
  })
  return <div ref={bar} className="site-progress" aria-hidden="true" />
}
