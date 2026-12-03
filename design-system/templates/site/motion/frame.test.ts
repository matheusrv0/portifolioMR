import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { setCursorLabel, subscribeFrame, type FrameInfo } from './frame'

/** rAF manual: cada `step()` roda um quadro. */
function manualFrames() {
  let pending: FrameRequestCallback | null = null
  let now = 0
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => {
    pending = callback
    return 1
  })
  vi.stubGlobal('cancelAnimationFrame', () => {
    pending = null
  })
  return {
    step() {
      const callback = pending
      pending = null
      now += 16
      callback?.(now)
    },
    get running() {
      return pending !== null
    },
  }
}

function setReducedMotion(reduced: boolean) {
  vi.stubGlobal(
    'matchMedia',
    (query: string) =>
      ({ matches: reduced && query.includes('reduce'), addEventListener() {}, removeEventListener() {} }) as unknown as MediaQueryList,
  )
}

beforeEach(() => setReducedMotion(false))
afterEach(() => vi.unstubAllGlobals())

describe('laço de animação', () => {
  it('chama cada inscrito a cada quadro e para quando ninguém mais escuta', () => {
    const frames = manualFrames()
    const seen: FrameInfo[] = []
    const unsubscribe = subscribeFrame((frame) => seen.push(frame))
    frames.step()
    frames.step()
    expect(seen).toHaveLength(2)
    expect(seen[1].time).toBeGreaterThan(seen[0].time)
    unsubscribe()
    expect(frames.running).toBe(false)
  })

  it('o mouse suavizado anda aos poucos até a posição real (S-16)', () => {
    const frames = manualFrames()
    const seen: FrameInfo[] = []
    const unsubscribe = subscribeFrame((frame) => seen.push(frame))
    window.dispatchEvent(new PointerEvent('pointermove', { clientX: window.innerWidth, clientY: 0, pointerType: 'mouse' }))
    frames.step()
    frames.step()
    expect(seen[0].pointerX).toBeGreaterThan(0)
    expect(seen[0].pointerX).toBeLessThan(0.1)
    expect(seen[1].pointerX).toBeGreaterThan(seen[0].pointerX)
    expect(seen[1].pointerInside).toBe(true)
    unsubscribe()
  })

  it('com menos movimento, não há mouse nem tempo correndo (S-18)', () => {
    setReducedMotion(true)
    const frames = manualFrames()
    const seen: FrameInfo[] = []
    const unsubscribe = subscribeFrame((frame) => seen.push(frame))
    window.dispatchEvent(new PointerEvent('pointermove', { clientX: window.innerWidth, clientY: 0, pointerType: 'mouse' }))
    frames.step()
    expect(seen[0]).toMatchObject({ pointerX: 0, time: 0, reduced: true })
    unsubscribe()
  })
})

describe('rótulo do cursor', () => {
  it('só avisa quem escuta quando o rótulo muda', async () => {
    const { renderHook, act } = await import('@testing-library/react')
    const { useCursorLabel } = await import('./frame')
    const { result } = renderHook(() => useCursorLabel())
    expect(result.current).toBe('')
    act(() => setCursorLabel('Abrir'))
    expect(result.current).toBe('Abrir')
    act(() => setCursorLabel(''))
    expect(result.current).toBe('')
  })
})
