import { useRef } from 'react'
import { Icon } from '../../components/actions/Icon'
import type { SiteProject } from './content'
import { ProjectChapter } from './ProjectChapter'
import { ProjectRail } from './ProjectRail'
import { writeCounts } from './motion/count'
import { createDescent, descend, type Descent } from './motion/descent'
import { boxOf, setStyle, useFrame } from './motion/frame'
import { chapterCover, chapterEnter, chapterPose, easeToward } from './motion/math'

export interface SitesSectionProps {
  projects: SiteProject[]
  /** Abre a página do projeto (S-07). */
  onOpen: (index: number) => void
}

const pad = (value: number) => String(value).padStart(2, '0')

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

/**
 * Sites (S-05, S-06, S-07): o índice "Sites (06)" com uma linha por projeto e, depois, um capítulo de
 * tela inteira por projeto; o próximo sobe por cima do anterior, que recua e escurece. A entrada de cada
 * capítulo anda só na descida; o escurecimento acompanha os dois sentidos.
 */
export function SitesSection({ projects, onOpen }: SitesSectionProps) {
  const count = projects.length
  const section = useRef<HTMLElement>(null)
  const stack = useRef<HTMLDivElement>(null)
  const parts = useRef<ChapterParts[]>([])
  const enters = useRef<Descent[]>([])
  const covers = useRef<number[]>([])

  useFrame(({ viewport, scrollY, step, pointerX: px, pointerY: py, reduced }) => {
    const list = stack.current
    if (!list) return
    if (parts.current.length !== list.children.length || !parts.current[0]?.root.isConnected) {
      parts.current = Array.from(list.children, (chapter) => partsOf(chapter as HTMLElement))
    }
    const chapters = parts.current
    const tops = chapters.map((chapter) => boxOf(chapter.root).top - scrollY)
    chapters.forEach((chapter, index) => {
      const nextTop = index + 1 < chapters.length ? tops[index + 1] : viewport
      // Fora da tela (ainda não entrou ou já está todo coberto): nada a fazer.
      if (tops[index] > viewport || nextTop <= 0) return
      enters.current[index] ??= createDescent()
      const enter = descend(enters.current[index], chapterEnter(tops[index], viewport), 0.14, reduced, step)
      const cover = easeToward(covers.current[index] ?? 0, chapterCover(nextTop, viewport), 0.14, reduced, step)
      covers.current[index] = cover
      const pose = chapterPose(enter, cover, px, py, index % 2 ? -1 : 1)
      if (chapter.inner) setStyle(chapter.inner, 'transform', pose.inner)
      if (chapter.frame) setStyle(chapter.frame, 'transform', pose.frame)
      if (chapter.shot) setStyle(chapter.shot, 'transform', pose.shot)
      if (chapter.phone) setStyle(chapter.phone, 'transform', pose.phone)
      if (chapter.name) setStyle(chapter.name, 'transform', pose.name)
      if (chapter.copy) setStyle(chapter.copy, 'opacity', String(pose.copy))
      if (chapter.dim) setStyle(chapter.dim, 'opacity', String(pose.dim))
      writeCounts(chapter.counts, projects[index]?.stats ?? [], pose.count)
    })
  }, section)

  /** Rola até o ponto em que o capítulo do projeto cobre a tela (S-06). */
  const jump = (index: number) => {
    const chapter = stack.current?.children[index]
    if (!chapter) return
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    window.scrollTo({
      top: chapter.getBoundingClientRect().top + window.scrollY,
      behavior: reduced ? 'auto' : 'smooth',
    })
  }

  return (
    <section id="projetos" ref={section} className="site-sites" aria-labelledby="site-sites-h">
      <div className="site-index">
        <div className="site-index-head">
          <h2 id="site-sites-h" className="site-index-title">
            Sites
          </h2>
          <span className="site-index-count">({pad(count)})</span>
        </div>
        <ul className="site-index-list" aria-label="Índice dos sites">
          {projects.map((project, index) => (
            <li key={`${index}-${project.name}`}>
              <button
                type="button"
                className="site-index-row"
                aria-label={`Ir para ${project.name}`}
                onClick={() => jump(index)}
              >
                <span className="site-index-sub" aria-hidden="true">
                  {pad(index + 1)}
                </span>
                <span className="site-index-name">{project.name}</span>
                <span className="site-index-sub site-hide-sm">{project.type}</span>
                <span className="site-index-sub site-index-year site-hide-sm">{project.year}</span>
                <Icon name="arrow-down" size={24} />
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div ref={stack} className="site-stack">
        {projects.map((project, index) => (
          <ProjectChapter key={`${index}-${project.name}`} project={project} index={index} onOpen={onOpen} />
        ))}
      </div>

      {count > 1 ? <ProjectRail projects={projects} stack={stack} onJump={jump} /> : null}
    </section>
  )
}
