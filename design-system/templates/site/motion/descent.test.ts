import { describe, expect, it } from 'vitest'
import { createDescent, descend, resetDescent } from './descent'

describe('movimento só na descida', () => {
  it('o primeiro quadro começa no progresso atual, sem suavizar', () => {
    expect(descend(createDescent(), 0.4, 0.12, false)).toBe(0.4)
  })

  it('descendo, o progresso anda até o novo valor, suavizado', () => {
    const state = createDescent()
    descend(state, 0, 0.5, false)
    expect(descend(state, 1, 0.5, false)).toBe(0.5)
    expect(descend(state, 1, 0.5, false)).toBe(0.75)
  })

  it('subindo, o progresso fica onde estava', () => {
    const state = createDescent()
    descend(state, 0.8, 0.12, true)
    expect(descend(state, 0.3, 0.12, true)).toBe(0.8)
    expect(descend(state, 0, 0.12, false)).toBe(0.8)
  })

  it('de volta ao Início, tudo recomeça do progresso atual (sem voltar animando)', () => {
    const state = createDescent()
    descend(state, 0.9, 0.12, true)
    resetDescent()
    expect(descend(state, 0, 0.12, false)).toBe(0)
    expect(descend(state, 0.2, 1, false)).toBe(0.2)
  })

  it('com menos movimento, vai direto ao maior valor', () => {
    const state = createDescent()
    descend(state, 0, 0.12, true)
    expect(descend(state, 0.6, 0.12, true)).toBe(0.6)
  })
})
