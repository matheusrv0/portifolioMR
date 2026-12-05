import { describe, expect, it } from 'vitest'
import {
  activeRow,
  barScale,
  chapterCover,
  chapterEnter,
  chapterPose,
  clamp,
  clientReveal,
  clock,
  currentChapter,
  easeToward,
  frameStep,
  infoReveal,
  litWords,
  marqueeShift,
  panelClip,
  panelOpen,
  serviceReveal,
  servicesProgress,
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

  it('easeToward conta tempo: dois meios passos andam o mesmo que um passo inteiro', () => {
    const twoHalves = easeToward(easeToward(0, 1, 0.12, false, 0.5), 1, 0.12, false, 0.5)
    expect(twoHalves).toBeCloseTo(easeToward(0, 1, 0.12, false, 1))
    expect(easeToward(0, 1, 0.12, false, 0)).toBe(0)
  })

  it('frameStep diz quantos quadros de 60 Hz se passaram e limita saltos grandes', () => {
    expect(frameStep(1000 / 60)).toBeCloseTo(1)
    expect(frameStep(1000 / 144)).toBeCloseTo(60 / 144)
    expect(frameStep(-5)).toBe(0)
    expect(frameStep(5000)).toBe(4)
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

describe('Sites: capítulos (S-05, S-06)', () => {
  it('a entrada vai de 0 (topo do capítulo no pé da janela) a 1 (topo no topo da janela)', () => {
    expect(chapterEnter(900, 900)).toBe(0)
    expect(chapterEnter(450, 900)).toBe(0.5)
    expect(chapterEnter(0, 900)).toBe(1)
    expect(chapterEnter(-300, 900)).toBe(1)
  })

  it('a cobertura segue o próximo capítulo; sem próximo (topo = altura da janela), fica em 0', () => {
    expect(chapterCover(900, 900)).toBe(0)
    expect(chapterCover(225, 900)).toBe(0.75)
  })

  it('o capítulo atual é o último que passou do meio da janela', () => {
    expect(currentChapter([600, 1500], 900)).toBe(-1)
    expect(currentChapter([-200, 400, 1300], 900)).toBe(1)
    expect(currentChapter([-1800, -900, 0], 900)).toBe(2)
  })

  it('fora da tela, a moldura está baixa e inclinada e o texto apagado; dentro, tudo assenta', () => {
    const out = chapterPose(0, 0, 0, 0, 1)
    expect(out.frame).toBe(`translate3d(${0}px, ${140}px, 0) rotateX(16deg) scale(0.9)`)
    expect(out.copy).toBe(0)
    expect(out.count).toBe(0)
    const shown = chapterPose(1, 0, 0, 0, 1)
    expect(shown.frame).toBe(`translate3d(${0}px, ${0}px, 0) rotateX(0deg) scale(1)`)
    expect(shown.shot).toBe('scale(1)')
    expect(shown.copy).toBe(1)
    expect(shown.count).toBe(1)
    expect(shown.dim).toBe(0)
  })

  it('os capítulos alternam o lado de onde o nome e o celular chegam', () => {
    expect(chapterPose(0, 0, 0, 0, 1).name).toBe('translate3d(-8vw, 0, 0)')
    expect(chapterPose(0, 0, 0, 0, -1).name).toBe('translate3d(8vw, 0, 0)')
  })

  it('coberto pelo próximo, o capítulo recua e escurece', () => {
    const covered = chapterPose(1, 1, 0, 0, 1)
    expect(covered.inner).toBe('scale(0.94)')
    expect(covered.dim).toBe(0.6)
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

  it('as logos dos clientes aparecem depois do texto, uma após a outra', () => {
    expect(clientReveal(0.5, 0)).toBe(0)
    expect(clientReveal(0.66, 0)).toBe(1)
    expect(clientReveal(0.6, 0)).toBeGreaterThan(clientReveal(0.6, 2))
  })

  it('a faixa anda em loop entre 0 e 1', () => {
    expect(marqueeShift(0, 0, 0.9, 0.018)).toBe(0)
    const shift = marqueeShift(0.99, 1000, 0.9, 0.018)
    expect(shift).toBeGreaterThanOrEqual(0)
    expect(shift).toBeLessThan(1)
  })
})

describe('Melhoria de sites', () => {
  it('a lista começa com o topo no pé da janela e completa a 70% da janela acima', () => {
    expect(servicesProgress(900, 900)).toBe(0)
    expect(servicesProgress(270, 900)).toBeCloseTo(1)
  })

  it('as linhas entram uma depois da outra', () => {
    expect(serviceReveal(0, 0)).toBe(0)
    expect(serviceReveal(0.45, 0)).toBe(1)
    expect(serviceReveal(0.3, 0)).toBeGreaterThan(serviceReveal(0.3, 1))
    expect(serviceReveal(0.87, 3)).toBe(1)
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
