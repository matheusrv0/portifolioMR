import { useRef } from 'react'
import { clamp } from './motion/math'
import { useFrame } from './motion/frame'

/** Barra fina no topo com quanto da página já foi rolado (S-17). */
export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null)
  useFrame(({ viewport }) => {
    if (!bar.current) return
    const max = document.documentElement.scrollHeight - viewport
    bar.current.style.transform = `scaleX(${max > 0 ? clamp(window.scrollY / max) : 0})`
  })
  return <div ref={bar} className="site-progress" aria-hidden="true" />
}
