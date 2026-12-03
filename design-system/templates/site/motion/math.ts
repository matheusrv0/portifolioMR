/*
 * Contas do movimento do site. São funções puras: recebem números (progresso da rolagem, posição do
 * mouse, tempo) e devolvem números ou strings de estilo. Os valores são os do protótipo aprovado
 * (Claude Artifact, 2026-12-03): mexa aqui para ajustar o movimento.
 */

/** Prende `x` entre `min` e `max` (padrão 0–1). */
export const clamp = (x: number, min = 0, max = 1) => Math.min(max, Math.max(min, x))

/** Curva suave 0→1 (começa e termina devagar). Entrada fora de 0–1 é presa. */
export function smoothstep(x: number) {
  const c = clamp(x)
  return c * c * (3 - 2 * c)
}

/**
 * Anda uma fração `k` de `current` até `target` (suavização por quadro). Muito perto do alvo,
 * encosta nele. Com menos movimento, vai direto.
 */
export function easeToward(current: number, target: number, k: number, reduced: boolean) {
  const value = reduced ? target : current + (target - current) * k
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

/** Progresso 0–1 de uma seção que atravessa a janela: 0 entrando por baixo, 1 saindo por cima. */
export function viewportProgress(top: number, height: number, viewport: number) {
  return clamp((viewport - top) / (viewport + height))
}

// ——— Sites: pilha 3D ———

/** Trecho extra da rolagem: um pouco parado no primeiro e no último projeto. */
const DECK_SLACK = 0.6
const DECK_LEAD = 0.3
/** Parte de cada trecho em que a tela fica parada antes de tombar. */
const DECK_HOLD = 0.15
const DECK_TURN = 0.7

/**
 * Posição contínua da pilha (0 … n−1) a partir do progresso da seção: a parte inteira é o projeto
 * da frente, a fração é o quanto ele já tombou.
 */
export function deckPosition(progress: number, count: number) {
  if (count <= 1) return 0
  const last = count - 1
  const raw = clamp(progress * (last + DECK_SLACK) - DECK_LEAD, 0, last)
  const base = Math.min(Math.floor(raw), last)
  return base >= last ? last : base + smoothstep((raw - base - DECK_HOLD) / DECK_TURN)
}

/** Projeto da frente para uma posição da pilha. */
export const frontIndex = (position: number) => Math.round(position)

/** Progresso da seção em que o projeto `index` fica parado na frente (marcadores, S-06). */
export function deckJumpProgress(index: number, count: number) {
  if (count <= 1) return 0
  return (index + DECK_LEAD + 0.05) / (count - 1 + DECK_SLACK)
}

export interface CardPose {
  /** Deslocamento vertical (px). */
  y: number
  /** Profundidade (px; negativo = mais longe). */
  z: number
  /** Giro em torno da borda de baixo (graus; −90 = deitada para trás). */
  rotateX: number
  opacity: number
  /** Escurecimento por cima da imagem (0–1). */
  shade: number
  zIndex: number
  /** Só a tela da frente recebe clique. */
  interactive: boolean
}

/** Pose de cada tela da pilha. `position` vem de `deckPosition`. */
export function deckCardPose(index: number, position: number, hovered = false): CardPose {
  const d = index - position
  const zIndex = 200 - Math.round(d * 20)
  const interactive = Math.abs(d) < 0.35
  if (d >= 0) {
    // Na fila: cada tela de trás sobe 30px, recua 110px e escurece um pouco.
    const lift = hovered && d < 0.5 ? 10 : 0
    return {
      y: 0 - d * 30 - lift,
      z: 0 - d * 110,
      rotateX: 0,
      opacity: clamp(4.2 - d),
      shade: Math.min(0.5, d * 0.13),
      zIndex,
      interactive,
    }
  }
  if (d >= -1) {
    // Tombando para trás em torno da borda de baixo.
    const turn = smoothstep(-d)
    return { y: 0, z: 0, rotateX: -turn * 90, opacity: 1, shade: turn * 0.55, zIndex, interactive }
  }
  // Já tombou: desce, recua e some.
  const gone = -d - 1
  return {
    y: gone * 220,
    z: gone * 140,
    rotateX: -90,
    opacity: clamp(1 - gone * 1.4),
    shade: 0.55,
    zIndex,
    interactive,
  }
}

/** Bloco de informações de cada projeto: só o da frente aparece; os vizinhos deslizam. */
export function deckInfoPose(index: number, position: number) {
  const dist = index - position
  const opacity = clamp(1 - Math.abs(dist) * 2.2)
  return { y: 0 + dist * 40, opacity, interactive: opacity > 0.6 }
}

// ——— Sobre ———

/** Quantas palavras já acenderam (contínuo, 0 … count). */
export const litWords = (progress: number, count: number) => clamp((progress - 0.04) / 0.6) * count

/** Opacidade de cada palavra: apagada (.14) até a vez dela. */
export const wordOpacity = (lit: number, index: number) => 0.14 + 0.86 * clamp(lit - index)

/** Entrada das três informações do Sobre, uma depois da outra. */
export const factReveal = (progress: number, index: number) => smoothstep((progress - 0.55 - index * 0.06) / 0.18)

/**
 * Deslocamento 0–1 de uma faixa em loop: anda com a rolagem (`rate`) e sozinha com o tempo
 * (`speed` por segundo).
 */
export function marqueeShift(progress: number, time: number, rate: number, speed: number) {
  return (((progress * rate + time * speed) % 1) + 1) % 1
}

// ——— Sistemas e aplicativos ———

const PANEL_INSET_Y = 15
const PANEL_INSET_X = 21
const PANEL_RADIUS = 36

/** Abertura do painel (0 fechado, 1 tela cheia): completa em 38% do capítulo. */
export const panelOpen = (progress: number) => smoothstep(progress / 0.38)

/** Recorte do painel: retângulo arredondado no centro → tela cheia. */
export function panelClip(open: number) {
  const y = (1 - open) * PANEL_INSET_Y
  const x = (1 - open) * PANEL_INSET_X
  const r = (1 - open) * PANEL_RADIUS
  return `inset(${y}% ${x}% ${y}% ${x}% round ${r}px)`
}

/** Entrada do texto e da barra de tempo: só com o painel quase aberto. */
export const infoReveal = (open: number) => smoothstep((open - 0.55) / 0.45)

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
