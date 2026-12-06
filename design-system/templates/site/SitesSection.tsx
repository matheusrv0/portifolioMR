import { useRef, type RefObject } from 'react'
import { Icon } from '../../components/actions/Icon'
import type { SiteProject } from './content'
import { ProjectChapter } from './ProjectChapter'
import { ProjectRail } from './ProjectRail'
import { useChapterStack } from './motion/stack'

export interface SitesSectionProps {
  projects: SiteProject[]
  /** Abre a página do projeto (S-07). */
  onOpen: (index: number) => void
  /** O que vem depois e continua a pilha (o capítulo do app sobe por cima do último site). */
  next?: RefObject<HTMLElement | null>
}

const pad = (value: number) => String(value).padStart(2, '0')

/**
 * Sites (S-05, S-06, S-07): o índice "Sites (06)" com uma linha por projeto e, depois, um capítulo de
 * tela inteira por projeto; o próximo sobe por cima do anterior, que recua e escurece. A entrada de cada
 * capítulo anda só na descida; o escurecimento acompanha os dois sentidos. Com `next`, a pilha continua
 * na seção seguinte: o último site fica preso enquanto ela sobe por cima dele.
 */
export function SitesSection({ projects, onOpen, next }: SitesSectionProps) {
  const count = projects.length
  const section = useRef<HTMLElement>(null)
  const stack = useRef<HTMLDivElement>(null)

  useChapterStack({ stack, target: section, stats: (index) => projects[index]?.stats ?? [], next })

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

      <div ref={stack} className="site-stack" data-continued={next ? true : undefined}>
        {projects.map((project, index) => (
          <ProjectChapter key={`${index}-${project.name}`} project={project} index={index} onOpen={onOpen} />
        ))}
      </div>

      {count > 1 ? <ProjectRail projects={projects} stack={stack} after={next} onJump={jump} /> : null}
    </section>
  )
}
