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

  it('cada quadro diz quanto tempo passou, em quadros de 60 Hz', () => {
    const frames = manualFrames()
    const seen: FrameInfo[] = []
    const unsubscribe = subscribeFrame((frame) => seen.push(frame))
    frames.step()
    frames.step()
    expect(seen[0].step).toBe(1)
    expect(seen[1].step).toBeCloseTo(16 / (1000 / 60))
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

describe('seções longe da tela', () => {
  /** IntersectionObserver de mentira: `set(true/false)` diz se o elemento está perto da tela. */
  function fakeObserver() {
    let notify: ((entries: { isIntersecting: boolean }[]) => void) | null = null
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
          notify = callback
        }
        observe() {}
        disconnect() {}
      },
    )
    return { set: (near: boolean) => notify?.([{ isIntersecting: near }]) }
  }

  it('param de trabalhar e, ao voltar, o primeiro quadro encosta no alvo de uma vez', async () => {
    const { renderHook } = await import('@testing-library/react')
    const { useFrame } = await import('./frame')
    const frames = manualFrames()
    const observer = fakeObserver()
    const target = { current: document.createElement('section') }
    const seen: FrameInfo[] = []
    const { unmount } = renderHook(() => useFrame((frame) => seen.push(frame), target))

    frames.step()
    expect(seen).toHaveLength(1)
    expect(seen[0].reduced).toBe(true)

    frames.step()
    expect(seen[1].reduced).toBe(false)

    observer.set(false)
    frames.step()
    frames.step()
    expect(seen).toHaveLength(2)

    observer.set(true)
    frames.step()
    expect(seen).toHaveLength(3)
    expect(seen[2].reduced).toBe(true)
    unmount()
  })
})

/** Página de mentira: posição da rolagem, `scrollTo` que mexe nela e a altura total. */
function fakePage(height: number) {
  let y = 0
  Object.defineProperty(window, 'scrollY', { configurable: true, get: () => y })
  const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(((options: ScrollToOptions) => {
    y = options.top ?? y
  }) as typeof window.scrollTo)
  Object.defineProperty(document.documentElement, 'scrollHeight', { configurable: true, value: height })
  return {
    get y() {
      return y
    },
    /** Rolagem que não veio da roda (teclado, barra de rolagem, menu). */
    jump(to: number) {
      y = to
    },
    scrollTo,
    restore() {
      scrollTo.mockRestore()
      y = 0
      document.documentElement.style.overflow = ''
    },
  }
}

const wheel = (init: WheelEventInit) => new WheelEvent('wheel', { cancelable: true, bubbles: true, ...init })

describe('rolagem lisa (S-24)', () => {
  it('a roda não salta: a página desliza aos poucos, no começo do quadro, e as seções já recebem a posição nova', async () => {
    const { renderHook } = await import('@testing-library/react')
    const { useSmoothScroll } = await import('./frame')
    const frames = manualFrames()
    const page = fakePage(5000)
    const seen: number[] = []
    const unsubscribe = subscribeFrame((frame) => seen.push(frame.scrollY))
    const { unmount } = renderHook(() => useSmoothScroll())

    const event = wheel({ deltaY: 100 })
    window.dispatchEvent(event)
    expect(event.defaultPrevented).toBe(true)
    expect(page.y).toBe(0)

    frames.step()
    expect(seen[0]).toBeGreaterThan(0)
    expect(seen[0]).toBeLessThan(100)
    // Mesmo quadro: a seção já recebe a posição que a página acabou de ganhar.
    expect(seen[0]).toBe(page.y)
    frames.step()
    expect(seen[1]).toBeGreaterThan(seen[0])
    for (let frame = 0; frame < 300; frame += 1) frames.step()
    expect(page.y).toBe(100)

    unmount()
    unsubscribe()
    page.restore()
  })

  it('rolagem por fora no meio do deslize manda: o deslize para', async () => {
    const { renderHook } = await import('@testing-library/react')
    const { useSmoothScroll } = await import('./frame')
    const frames = manualFrames()
    const page = fakePage(5000)
    const unsubscribe = subscribeFrame(() => {})
    const { unmount } = renderHook(() => useSmoothScroll())

    window.dispatchEvent(wheel({ deltaY: 300 }))
    frames.step()
    page.jump(2000)
    const writes = page.scrollTo.mock.calls.length
    frames.step()
    frames.step()
    expect(page.scrollTo.mock.calls.length).toBe(writes)
    expect(page.y).toBe(2000)

    unmount()
    unsubscribe()
    page.restore()
  })

  it('a roda fica com o navegador: Ctrl (zoom), gesto para os lados, página travada e menos movimento', async () => {
    const { renderHook } = await import('@testing-library/react')
    const { useSmoothScroll } = await import('./frame')
    manualFrames()
    const page = fakePage(5000)
    const { unmount } = renderHook(() => useSmoothScroll())

    const zoom = wheel({ deltaY: 100, ctrlKey: true })
    window.dispatchEvent(zoom)
    expect(zoom.defaultPrevented).toBe(false)

    const sideways = wheel({ deltaY: 10, deltaX: 80 })
    window.dispatchEvent(sideways)
    expect(sideways.defaultPrevented).toBe(false)

    document.documentElement.style.overflow = 'hidden'
    const locked = wheel({ deltaY: 100 })
    window.dispatchEvent(locked)
    expect(locked.defaultPrevented).toBe(false)
    document.documentElement.style.overflow = ''

    setReducedMotion(true)
    const still = wheel({ deltaY: 100 })
    window.dispatchEvent(still)
    expect(still.defaultPrevented).toBe(false)

    unmount()
    page.restore()
  })

  it('sobre algo que rola sozinho, a roda rola só ele', async () => {
    const { renderHook } = await import('@testing-library/react')
    const { useSmoothScroll } = await import('./frame')
    manualFrames()
    const page = fakePage(5000)
    const { unmount } = renderHook(() => useSmoothScroll())
    const box = document.createElement('div')
    box.style.overflowY = 'auto'
    Object.defineProperty(box, 'scrollHeight', { configurable: true, value: 900 })
    Object.defineProperty(box, 'clientHeight', { configurable: true, value: 300 })
    const inner = document.createElement('p')
    box.append(inner)
    document.body.append(box)

    const event = wheel({ deltaY: 100 })
    inner.dispatchEvent(event)
    expect(event.defaultPrevented).toBe(false)

    box.remove()
    unmount()
    page.restore()
  })

  it('sem ninguém ligando a rolagem lisa, a roda é do navegador', () => {
    const event = wheel({ deltaY: 100 })
    window.dispatchEvent(event)
    expect(event.defaultPrevented).toBe(false)
  })
})

describe('boxOf', () => {
  it('mede uma vez por tamanho de página e devolve a posição na página, não na janela', async () => {
    const { boxOf } = await import('./frame')
    const resized = { notify: () => {} }
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: () => void) {
          resized.notify = callback
        }
        observe() {}
        disconnect() {}
      },
    )
    manualFrames()
    const page = fakePage(5000)
    page.jump(100)
    const unsubscribe = subscribeFrame(() => {})
    const element = document.createElement('section')
    let top = 300
    const measure = vi.spyOn(element, 'getBoundingClientRect').mockImplementation(() => ({ top, height: 2000 }) as DOMRect)

    expect(boxOf(element)).toEqual({ top: 400, height: 2000 })
    top = 250
    expect(boxOf(element)).toEqual({ top: 400, height: 2000 })
    expect(measure).toHaveBeenCalledTimes(1)

    resized.notify()
    expect(boxOf(element)).toEqual({ top: 350, height: 2000 })
    expect(measure).toHaveBeenCalledTimes(2)

    window.dispatchEvent(new Event('resize'))
    boxOf(element)
    expect(measure).toHaveBeenCalledTimes(3)

    unsubscribe()
    page.restore()
  })
})

describe('setStyle', () => {
  it('só escreve quando o valor muda', async () => {
    const { setStyle } = await import('./frame')
    const node = document.createElement('div')
    setStyle(node, 'opacity', '0.5')
    expect(node.style.opacity).toBe('0.5')
    // Mexida de fora: repetir o mesmo valor não reescreve (prova que a escrita foi pulada).
    node.style.opacity = '0.9'
    setStyle(node, 'opacity', '0.5')
    expect(node.style.opacity).toBe('0.9')
    setStyle(node, 'opacity', '0.2')
    expect(node.style.opacity).toBe('0.2')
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
