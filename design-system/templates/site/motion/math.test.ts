import { describe, expect, it } from 'vitest'
import {
  activeRow,
  barScale,
  clamp,
  clock,
  deckCardPose,
  deckInfoPose,
  deckJumpProgress,
  deckPosition,
  easeToward,
  factReveal,
  frontIndex,
  infoReveal,
  litWords,
  marqueeShift,
  panelClip,
  panelOpen,
  smoothstep,
  stickyProgress,
  videoTime,
  viewportProgress,
  wordOpacity,
} from './math'

describe('básicos', () => {
  it('clamp prende entre 0 e 1 por padrão', () => {
    expect(clamp(-2)).toBe(0)
    expect(clamp(0.4)).toBe(0.4)
    expect(clamp(3)).toBe(1)
    expect(clamp(5, 0, 4)).toBe(4)
  })

  it('smoothstep começa e termina parado e passa pelo meio', () => {
    expect(smoothstep(-1)).toBe(0)
    expect(smoothstep(0.5)).toBe(0.5)
    expect(smoothstep(2)).toBe(1)
    expect(smoothstep(0.25)).toBeLessThan(0.25)
  })

  it('easeToward anda uma fração e encosta no alvo; com menos movimento vai direto', () => {
    expect(easeToward(0, 1, 0.1, false)).toBeCloseTo(0.1)
    expect(easeToward(0.99999, 1, 0.1, false)).toBe(1)
    expect(easeToward(0, 1, 0.1, true)).toBe(1)
  })
})

describe('progresso das seções', () => {
  it('stickyProgress vai de 0 (topo da seção no topo da janela) a 1 (fim da seção no fim da janela)', () => {
    // Seção de 300 de altura numa janela de 100: 200 de percurso.
    expect(stickyProgress(50, 300, 100)).toBe(0)
    expect(stickyProgress(0, 300, 100)).toBe(0)
    expect(stickyProgress(-100, 300, 100)).toBe(0.5)
    expect(stickyProgress(-200, 300, 100)).toBe(1)
    expect(stickyProgress(-900, 300, 100)).toBe(1)
  })

  it('stickyProgress é 0 quando a seção não é mais alta que a janela', () => {
    expect(stickyProgress(-10, 100, 100)).toBe(0)
  })

  it('viewportProgress vai de 0 (seção entrando por baixo) a 1 (saindo por cima)', () => {
    expect(viewportProgress(100, 100, 100)).toBe(0)
    expect(viewportProgress(-100, 100, 100)).toBe(1)
    expect(viewportProgress(0, 100, 100)).toBe(0.5)
  })
})

describe('pilha de sites (S-05, S-06)', () => {
  it('deckPosition começa no primeiro e termina no último projeto', () => {
    expect(deckPosition(0, 5)).toBe(0)
    expect(deckPosition(1, 5)).toBe(4)
  })

  it('deckPosition sem projetos ou com um só fica em 0', () => {
    expect(deckPosition(0.7, 0)).toBe(0)
    expect(deckPosition(0.7, 1)).toBe(0)
  })

  it.each([0, 1, 2, 3, 4])('o marcador %i leva a um ponto em que aquele projeto está parado na frente', (index) => {
    const progress = deckJumpProgress(index, 5)
    expect(progress).toBeGreaterThanOrEqual(0)
    expect(progress).toBeLessThanOrEqual(1)
    expect(deckPosition(progress, 5)).toBeCloseTo(index)
    expect(frontIndex(deckPosition(progress, 5))).toBe(index)
  })

  it('deckPosition nunca anda para trás quando o progresso aumenta', () => {
    let last = 0
    for (let step = 0; step <= 100; step++) {
      const position = deckPosition(step / 100, 5)
      expect(position).toBeGreaterThanOrEqual(last)
      last = position
    }
  })

  it('a tela da frente fica reta, opaca e clicável', () => {
    const pose = deckCardPose(2, 2)
    expect(pose).toMatchObject({ y: 0, z: 0, rotateX: 0, opacity: 1, shade: 0, interactive: true })
  })

  it('as telas de trás sobem, recuam e escurecem; a 5ª da fila some', () => {
    const behind = deckCardPose(3, 2)
    expect(behind.y).toBe(-30)
    expect(behind.z).toBe(-110)
    expect(behind.shade).toBeCloseTo(0.13)
    expect(behind.interactive).toBe(false)
    expect(deckCardPose(7, 2).opacity).toBe(0)
  })

  it('a tela que passou tomba para trás até 90°', () => {
    expect(deckCardPose(1, 1.5).rotateX).toBe(-45)
    expect(deckCardPose(1, 2).rotateX).toBe(-90)
    expect(deckCardPose(0, 2.5).opacity).toBeLessThan(1)
  })

  it('a tela da frente sobe um pouco com o mouse em cima', () => {
    expect(deckCardPose(2, 2, true).y).toBe(-10)
  })

  it('a tela da frente cobre as de trás, e a que está tombando cobre a que ela revela', () => {
    expect(deckCardPose(2, 2).zIndex).toBeGreaterThan(deckCardPose(3, 2).zIndex)
    expect(deckCardPose(1, 1.5).zIndex).toBeGreaterThan(deckCardPose(2, 1.5).zIndex)
  })

  it('só o bloco de informações do projeto da frente aparece', () => {
    expect(deckInfoPose(2, 2)).toMatchObject({ y: 0, opacity: 1, interactive: true })
    expect(deckInfoPose(3, 2).opacity).toBe(0)
    expect(deckInfoPose(3, 2).interactive).toBe(false)
  })
})

describe('Sobre (S-04)', () => {
  it('as palavras acendem em ordem com a rolagem', () => {
    expect(litWords(0, 21)).toBe(0)
    expect(litWords(0.64, 21)).toBe(21)
    const lit = litWords(0.34, 21)
    expect(wordOpacity(lit, 0)).toBe(1)
    expect(wordOpacity(lit, 20)).toBeCloseTo(0.14)
  })

  it('as três informações aparecem depois do texto, uma após a outra', () => {
    expect(factReveal(0.5, 0)).toBe(0)
    expect(factReveal(0.8, 0)).toBe(1)
    expect(factReveal(0.7, 0)).toBeGreaterThan(factReveal(0.7, 2))
  })

  it('a faixa anda em loop entre 0 e 1', () => {
    expect(marqueeShift(0, 0, 0.9, 0.018)).toBe(0)
    const shift = marqueeShift(0.99, 1000, 0.9, 0.018)
    expect(shift).toBeGreaterThanOrEqual(0)
    expect(shift).toBeLessThan(1)
  })
})

describe('Sistemas e aplicativos (S-10, S-11)', () => {
  it('o painel está fechado no começo e aberto a partir de 38% do capítulo', () => {
    expect(panelOpen(0)).toBe(0)
    expect(panelOpen(0.38)).toBe(1)
    expect(panelOpen(0.9)).toBe(1)
  })

  it('o recorte do painel vai do retângulo arredondado central à tela cheia', () => {
    const closedRadius = 36
    expect(panelClip(0)).toBe(`inset(15% 21% 15% 21% round ${closedRadius}px)`)
    expect(panelClip(1)).toBe(`inset(0% 0% 0% 0% round ${0}px)`)
  })

  it('as informações aparecem só com o painel quase aberto', () => {
    expect(infoReveal(0.5)).toBe(0)
    expect(infoReveal(1)).toBe(1)
  })

  it('o tempo do vídeo segue o progresso e não passa do fim', () => {
    expect(videoTime(0, 10)).toBe(0)
    expect(videoTime(0.5, 10)).toBeCloseTo(4.975)
    expect(videoTime(1, 10)).toBeCloseTo(9.95)
    expect(videoTime(1, 0)).toBe(0)
  })

  it('a linha destacada do painel de demonstração anda com a rolagem', () => {
    expect(activeRow(0, 6)).toBe(0)
    expect(activeRow(0.5, 6)).toBe(3)
    expect(activeRow(1, 6)).toBe(5)
  })

  it('as barras do gráfico crescem com a rolagem, a primeira antes', () => {
    expect(barScale(0, 0)).toBeCloseTo(0.08)
    expect(barScale(1, 0)).toBe(1)
    expect(barScale(0.3, 0)).toBeGreaterThan(barScale(0.3, 7))
  })

  it('clock mostra minutos e segundos com dois dígitos', () => {
    expect(clock(0)).toBe('00:00')
    expect(clock(12)).toBe('00:12')
    expect(clock(75.9)).toBe('01:15')
  })
})
