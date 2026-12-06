/*
 * Contas do movimento do site. São funções puras: recebem números (progresso da rolagem, posição do
 * mouse, tempo) e devolvem números ou strings de estilo. Os valores são os do protótipo aprovado
 * (Claude Artifact, 2026-12-03; Sites, Sobre e Melhoria da versão 2, 2026-12-04): mexa aqui para ajustar o movimento.
 */

/** Prende `x` entre `min` e `max` (padrão 0–1). */
export const clamp = (x: number, min = 0, max = 1) => Math.min(max, Math.max(min, x))

/** Curva suave 0→1 (começa e termina devagar). Entrada fora de 0–1 é presa. */
export function smoothstep(x: number) {
  const c = clamp(x)
  return c * c * (3 - 2 * c)
}

/** Duração de um quadro a 60 Hz: as frações de suavização (`k`) foram calibradas nela, no protótipo. */
const FRAME_MS = 1000 / 60
/** Maior salto de tempo considerado (em quadros de 60 Hz), para não pular depois de uma aba parada. */
const MAX_STEP = 4

/** Quantos quadros de 60 Hz cabem em `elapsedMs` (0–4). Deixa a suavização igual em 60 e 144 Hz. */
export const frameStep = (elapsedMs: number) => clamp(elapsedMs / FRAME_MS, 0, MAX_STEP)

/**
 * Anda de `current` até `target` a fração `k` por quadro de 60 Hz; `step` diz quantos quadros de 60 Hz
 * se passaram (veja `frameStep`). Muito perto do alvo, encosta nele. Com menos movimento, vai direto.
 */
export function easeToward(current: number, target: number, k: number, reduced: boolean, step = 1) {
  const value = reduced ? target : current + (target - current) * (1 - (1 - k) ** step)
  return Math.abs(target - value) < 0.00005 ? target : value
}

/**
 * Progresso 0–1 de uma seção alta com conteúdo preso na tela (sticky): 0 quando o topo da seção
 * chega ao topo da janela, 1 quando o fim da seção chega ao fim da janela.
 */
export function stickyProgress(top: number, height: number, viewport: number) {
  const travel = height - viewport
  return travel > 0 ? clamp(-top / travel) : 0
}

/** Fração de uma tela de rolagem que a saída do Início leva para apagar o nome e a foto. */
const HERO_EXIT = 0.3

/**
 * Saída do Início (S-03). `bottom` é o fim da seção medido do topo da janela. Enquanto ele não sobe do
 * fim da janela, a tela está presa e nada muda. Depois, o nome e a foto apagam (`fade` 0→1) em 30% de
 * uma tela e descem `lift` px, para subir na metade da velocidade da página: somem antes de chegar ao
 * cabeçalho fixo, em vez de passar por baixo dele.
 */
export function heroExit(bottom: number, viewport: number) {
  const out = Math.max(0, viewport - bottom)
  return { fade: smoothstep(out / (viewport * HERO_EXIT)), lift: out * 0.5 }
}

/** Progresso 0–1 de uma seção que atravessa a janela: 0 entrando por baixo, 1 saindo por cima. */
export function viewportProgress(top: number, height: number, viewport: number) {
  return clamp((viewport - top) / (viewport + height))
}

// ——— Sites: um capítulo de tela inteira por projeto ———

/** Entrada de um capítulo (0–1): 0 com o topo dele no pé da janela, 1 com o topo no topo da janela. */
export const chapterEnter = (top: number, viewport: number) => clamp(1 - top / viewport)

/** Quanto o próximo capítulo já cobriu este (0–1). O último capítulo nunca é coberto. */
export const chapterCover = (nextTop: number, viewport: number) => clamp(1 - nextTop / viewport)

/** Capítulo atual: o último cujo topo já passou do meio da janela (−1 se nenhum passou). */
export function currentChapter(tops: number[], viewport: number) {
  let current = -1
  tops.forEach((top, index) => {
    if (top <= viewport * 0.5) current = index
  })
  return current
}

export interface ChapterPose {
  /** Moldura do navegador: sobe, endireita e cresce ao entrar. */
  frame: string
  /** Print dentro da moldura: começa ampliado e assenta. */
  shot: string
  /** Celular: sobe mais rápido que a moldura e gira de leve. */
  phone: string
  /** Nome: chega do lado de fora. */
  name: string
  /** Texto e botões (opacidade). */
  copy: number
  /** Quanto os números já contaram (0–1). */
  count: number
  /** Capítulo inteiro: recua um pouco quando o próximo cobre. */
  inner: string
  /** Escurecimento por cima quando coberto. */
  dim: number
}

/**
 * Pose de um capítulo. `enter` já vem suavizado (0–1), `cover` é o quanto o próximo cobriu, `px`/`py`
 * é o mouse (−1 a 1). Todos os capítulos têm o texto à esquerda: o nome chega da esquerda e o celular
 * gira para o mesmo lado.
 */
export function chapterPose(enter: number, cover: number, px: number, py: number): ChapterPose {
  const en = smoothstep(enter)
  const out = 1 - en
  return {
    frame: `translate3d(${px * 14}px, ${out * 140 + py * 10}px, 0) rotateX(${out * 16}deg) scale(${1 - out * 0.1})`,
    shot: `scale(${1 + out * 0.16 + cover * 0.04})`,
    phone: `translate3d(${px * -22}px, ${out * 340 + py * -14 - cover * 80}px, 0) rotate(${out * 8}deg)`,
    name: `translate3d(${out * -8}vw, 0, 0)`,
    copy: smoothstep((en - 0.3) / 0.6),
    count: smoothstep((en - 0.4) / 0.5),
    inner: `scale(${1 - cover * 0.06})`,
    dim: cover * 0.6,
  }
}

// ——— Sobre ———

/**
 * Pose do "Opa!" (S-04). Entra deslizando da esquerda por uma margem lateral inteira (`--site-gutter`,
 * 16px no celular, 56px no computador) e assenta no primeiro terço da rolagem presa; o mouse o empurra
 * ±14px. O `max()` segura o deslocamento na margem: a letra pode encostar na borda da tela, nunca sair
 * dela (a seção corta o que passa da tela).
 */
export function opaPose(progress: number, px: number, py: number) {
  const enter = Number((1 - smoothstep(progress * 3.2)).toFixed(4))
  const x = `max(${px * 14}px - ${enter} * var(--site-gutter), -1 * var(--site-gutter))`
  return `translate3d(${x}, ${py * 16}px, 0) rotate(${px * -2}deg)`
}

/** Quantas palavras já acenderam (contínuo, 0 … count). */
export const litWords = (progress: number, count: number) => clamp((progress - 0.04) / 0.6) * count

/** Opacidade de cada palavra: apagada (.14) até a vez dela. */
export const wordOpacity = (lit: number, index: number) => 0.14 + 0.86 * clamp(lit - index)

/** Entrada das logos dos clientes, uma logo depois da outra, quando o texto já acendeu. */
export const clientReveal = (progress: number, index: number) => smoothstep((progress - 0.5 - index * 0.04) / 0.16)

/**
 * Deslocamento 0–1 de uma faixa em loop: anda com a rolagem (`rate`) e sozinha com o tempo
 * (`speed` por segundo).
 */
export function marqueeShift(progress: number, time: number, rate: number, speed: number) {
  return (((progress * rate + time * speed) % 1) + 1) % 1
}

// ——— Melhoria de sites ———

/** Progresso da lista (0–1): começa com o topo dela no pé da janela e termina a 70% da janela acima. */
export const servicesProgress = (top: number, viewport: number) => clamp((viewport - top) / (viewport * 0.7))

/** Entrada de cada linha, uma depois da outra. */
export const serviceReveal = (progress: number, index: number) => smoothstep((progress - index * 0.14) / 0.45)

// ——— Sistemas e aplicativos ———

/** Tempo do vídeo para um progresso, sem encostar no último quadro. */
export const videoTime = (progress: number, duration: number) => progress * Math.max(0, duration - 0.05)

/** Linha destacada do painel de demonstração. */
export const activeRow = (progress: number, rows: number) => Math.min(rows - 1, Math.floor(progress * rows))

/** Altura de cada barra do gráfico de demonstração (0.08 – 1). */
export const barScale = (progress: number, index: number) => 0.08 + 0.92 * smoothstep(progress * 1.6 - index * 0.09)

/** Duração usada pela barra de tempo enquanto não há vídeo (segundos). */
export const PLACEHOLDER_DURATION = 12

const pad = (value: number) => String(value).padStart(2, '0')

/** Relógio mm:ss. */
export const clock = (seconds: number) => `${pad(Math.floor(seconds / 60))}:${pad(Math.floor(seconds % 60))}`
