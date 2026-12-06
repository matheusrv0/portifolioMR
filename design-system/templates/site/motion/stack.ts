import { useRef, type RefObject } from 'react'
import type { SiteStat } from '../content'
import { writeCounts } from './count'
import { createDescent, descend, type Descent } from './descent'
import { boxOf, setStyle, useFrame } from './frame'
import { chapterCover, chapterEnter, chapterPose, easeToward } from './math'

/** Com `data-slow`, o capítulo segue o mouse devagar (o app clicável não foge do clique). */
const SLOW_POINTER = 0.12

/** Partes de um capítulo que o movimento mexe, achadas uma vez pelos `data-part`. */
interface ChapterParts {
  root: HTMLElement
  inner: HTMLElement | null
  copy: HTMLElement | null
  name: HTMLElement | null
  frame: HTMLElement | null
  shot: HTMLElement | null
  phone: HTMLElement | null
  dim: HTMLElement | null
  counts: NodeListOf<HTMLElement>
}

function partsOf(root: HTMLElement): ChapterParts {
  const part = (name: string) => root.querySelector<HTMLElement>(`[data-part="${name}"]`)
  return {
    root,
    inner: part('inner'),
    copy: part('copy'),
    name: part('name'),
    frame: part('frame'),
    shot: part('shot'),
    phone: part('phone'),
    dim: part('dim'),
    counts: root.querySelectorAll<HTMLElement>('[data-count]'),
  }
}

export interface ChapterStackOptions {
  /** Elemento com os capítulos, um filho por capítulo. */
  stack: RefObject<HTMLElement | null>
  /** Seção que liga o laço: longe da tela, nada roda. */
  target: RefObject<HTMLElement | null>
  /** Números de destaque de cada capítulo, na ordem (contam de 0 na entrada). */
  stats: (index: number) => SiteStat[]
  /** O que vem depois e continua a pilha: sobe por cima do último capítulo, que recua e escurece. */
  next?: RefObject<HTMLElement | null>
}

/**
 * Capítulos de tela inteira empilhados (S-05): o próximo sobe por cima do anterior, que recua e
 * escurece. A entrada anda só na descida; o escurecimento acompanha os dois sentidos. Um capítulo com
 * `data-hold="true"` para de seguir o mouse (o app clicável, com o mouse em cima dele).
 */
export function useChapterStack({ stack, target, stats, next }: ChapterStackOptions) {
  const parts = useRef<ChapterParts[]>([])
  const enters = useRef<Descent[]>([])
  const covers = useRef<number[]>([])
  const pointers = useRef<{ x: number; y: number }[]>([])

  useFrame(({ viewport, scrollY, step, pointerX: px, pointerY: py, reduced }) => {
    const list = stack.current
    if (!list) return
    if (parts.current.length !== list.children.length || !parts.current[0]?.root.isConnected) {
      parts.current = Array.from(list.children, (chapter) => partsOf(chapter as HTMLElement))
    }
    const chapters = parts.current
    const tops = chapters.map((chapter) => boxOf(chapter.root).top - scrollY)
    const after = next?.current ? boxOf(next.current).top - scrollY : viewport
    chapters.forEach((chapter, index) => {
      const nextTop = index + 1 < chapters.length ? tops[index + 1] : after
      // Fora da tela (ainda não entrou ou já está todo coberto): nada a fazer.
      if (tops[index] > viewport || nextTop <= 0) return
      enters.current[index] ??= createDescent()
      const enter = descend(enters.current[index], chapterEnter(tops[index], viewport), 0.14, reduced, step)
      const cover = easeToward(covers.current[index] ?? 0, chapterCover(nextTop, viewport), 0.14, reduced, step)
      covers.current[index] = cover
      const pointer = (pointers.current[index] ??= { x: px, y: py })
      if (chapter.root.dataset.hold !== 'true') {
        const k = chapter.root.dataset.slow === 'true' ? SLOW_POINTER : 1
        pointer.x = easeToward(pointer.x, px, k, reduced, step)
        pointer.y = easeToward(pointer.y, py, k, reduced, step)
      }
      const pose = chapterPose(enter, cover, pointer.x, pointer.y)
      if (chapter.inner) setStyle(chapter.inner, 'transform', pose.inner)
      if (chapter.frame) setStyle(chapter.frame, 'transform', pose.frame)
      if (chapter.shot) setStyle(chapter.shot, 'transform', pose.shot)
      if (chapter.phone) setStyle(chapter.phone, 'transform', pose.phone)
      if (chapter.name) setStyle(chapter.name, 'transform', pose.name)
      if (chapter.copy) setStyle(chapter.copy, 'opacity', String(pose.copy))
      if (chapter.dim) setStyle(chapter.dim, 'opacity', String(pose.dim))
      writeCounts(chapter.counts, stats(index), pose.count)
    })
  }, target)
}
