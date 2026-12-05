import { describe, expect, it } from 'vitest'
import { createGlide, glideFrame, glideWheel, wheelPixels } from './scroll'

/** Roda o deslize quadro a quadro, como o laço faria, e devolve quanto a página andou em cada um. */
function run(glide: ReturnType<typeof createGlide>, from: number, step = 1, limit = 400) {
  let y = from
  const moves: number[] = []
  for (let frame = 0; frame < limit; frame += 1) {
    const next = glideFrame(glide, y, step)
    if (next === null) break
    moves.push(next - y)
    y = next
  }
  return { y, moves }
}

describe('roda do mouse em pixels', () => {
  it('pixels ficam como estão; linhas e páginas viram pixels', () => {
    expect(wheelPixels(100, 0, 800)).toBe(100)
    expect(wheelPixels(3, 1, 800)).toBe(48)
    expect(wheelPixels(-1, 2, 800)).toBe(-800)
  })
})

describe('deslize da roda (S-24)', () => {
  it('um clique da roda vira vários quadros andando, sem salto, e para no alvo', () => {
    const glide = createGlide()
    glideWheel(glide, 100, 0, 5000)
    const { y, moves } = run(glide, 0)
    expect(moves[0]).toBeGreaterThan(0)
    expect(moves[0]).toBeLessThan(20)
    expect(moves.length).toBeGreaterThan(10)
    // Cada quadro anda um pouco menos que o anterior: começa rápido e chega devagar, sem tranco.
    for (let index = 1; index < moves.length - 1; index += 1) expect(moves[index]).toBeLessThanOrEqual(moves[index - 1])
    expect(y).toBe(100)
    expect(glide.active).toBe(false)
  })

  it('cliques seguidos somam no alvo, mesmo com o deslize andando', () => {
    const glide = createGlide()
    glideWheel(glide, 100, 0, 5000)
    const first = glideFrame(glide, 0, 1) ?? 0
    glideWheel(glide, 100, first, 5000)
    expect(run(glide, first).y).toBe(200)
  })

  it('o alvo fica entre o topo e o fim da página', () => {
    const glide = createGlide()
    glideWheel(glide, -500, 40, 5000)
    expect(run(glide, 40).y).toBe(0)
    glideWheel(glide, 900, 4800, 5000)
    expect(run(glide, 4800).y).toBe(5000)
  })

  it('quando alguém rola por fora (teclado, barra, menu), o deslize para e o próximo clique parte de lá', () => {
    const glide = createGlide()
    glideWheel(glide, 300, 0, 5000)
    const first = glideFrame(glide, 0, 1) ?? 0
    expect(glideFrame(glide, first + 900, 1)).toBeNull()
    expect(glide.active).toBe(false)
    glideWheel(glide, 100, 1000, 5000)
    expect(run(glide, 1000).y).toBe(1100)
  })

  it('anda o mesmo em 60 e em 144 quadros por segundo', () => {
    const at60 = createGlide()
    glideWheel(at60, 100, 0, 5000)
    let y60 = 0
    for (let frame = 0; frame < 10; frame += 1) y60 = glideFrame(at60, y60, 1) ?? y60
    const at144 = createGlide()
    glideWheel(at144, 100, 0, 5000)
    let y144 = 0
    for (let frame = 0; frame < 24; frame += 1) y144 = glideFrame(at144, y144, 60 / 144) ?? y144
    expect(y144).toBeCloseTo(y60, 5)
  })

  it('parado, não escreve nada', () => {
    expect(glideFrame(createGlide(), 0, 1)).toBeNull()
  })
})
