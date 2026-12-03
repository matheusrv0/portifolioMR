import { useRef, useState } from 'react'
import { Icon } from '../../components/actions/Icon'
import type { SiteProject } from './content'
import { setCursorLabel, useFrame } from './motion/frame'
import { deckCardPose, deckInfoPose, deckJumpProgress, deckPosition, easeToward, frontIndex, stickyProgress } from './motion/math'

export interface SitesSectionProps {
  projects: SiteProject[]
  /** Número da seção no rótulo ("03"). */
  number: string
  /** Abre a página do projeto (S-07). */
  onOpen: (index: number) => void
}

const pad = (value: number) => String(value).padStart(2, '0')

/**
 * Sites (S-05, S-06, S-07): pilha 3D de telas; a da frente tomba para trás a cada trecho de rolagem.
 * As telas são só para o mouse (o teclado usa os marcadores e o "Ver projeto" do bloco visível).
 */
export function SitesSection({ projects, number, onOpen }: SitesSectionProps) {
  const count = projects.length
  const [front, setFront] = useState(0)
  const progress = useRef(0)
  const hovered = useRef(-1)
  const section = useRef<HTMLElement>(null)
  const deck = useRef<HTMLDivElement>(null)
  const info = useRef<HTMLDivElement>(null)

  useFrame(({ viewport, pointerX: px, pointerY: py, reduced }) => {
    if (!section.current) return
    const rect = section.current.getBoundingClientRect()
    progress.current = easeToward(progress.current, stickyProgress(rect.top, rect.height, viewport), 0.1, reduced)
    const position = deckPosition(progress.current, count)

    if (deck.current) {
      deck.current.style.transform = `rotateX(${py * -5}deg) rotateY(${px * 9}deg)`
      deck.current.querySelectorAll<HTMLElement>('.site-card').forEach((card, index) => {
        const pose = deckCardPose(index, position, index === hovered.current)
        card.style.transform = `translate3d(0, ${pose.y}px, ${pose.z}px) rotateX(${pose.rotateX}deg)`
        card.style.opacity = String(pose.opacity)
        card.style.zIndex = String(pose.zIndex)
        card.style.visibility = pose.opacity <= 0.01 ? 'hidden' : 'visible'
        card.style.pointerEvents = pose.interactive ? 'auto' : 'none'
        const shade = card.querySelector<HTMLElement>('.site-card-shade')
        if (shade) shade.style.opacity = String(pose.shade)
      })
    }
    if (info.current) {
      info.current.querySelectorAll<HTMLElement>('.site-info').forEach((block, index) => {
        const pose = deckInfoPose(index, position)
        block.style.opacity = String(pose.opacity)
        block.style.transform = `translate3d(0, ${pose.y}px, 0)`
        block.style.visibility = pose.opacity < 0.02 ? 'hidden' : 'visible'
        block.style.pointerEvents = pose.interactive ? 'auto' : 'none'
      })
    }
    const next = frontIndex(position)
    if (next !== front) setFront(next)
  })

  /** Rola até o ponto em que o projeto `index` fica parado na frente (S-06). */
  const jump = (index: number) => {
    if (!section.current) return
    const rect = section.current.getBoundingClientRect()
    const travel = rect.height - window.innerHeight
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    window.scrollTo({
      top: rect.top + window.scrollY + deckJumpProgress(index, count) * travel,
      behavior: reduced ? 'auto' : 'smooth',
    })
  }

  const hover = (index: number) => {
    hovered.current = index
    setCursorLabel(index >= 0 ? 'Abrir' : '')
  }

  return (
    <section id="projetos" ref={section} className="site-sites" aria-labelledby="site-sites-h">
      <div className="site-sticky">
        <div className="site-section-head">
          <h2 id="site-sites-h" className="site-eyebrow">
            {number} — Sites
          </h2>
          {count > 1 ? (
            <div className="site-ticks">
              {projects.map((project, index) => (
                <button
                  key={`${index}-${project.name}`}
                  type="button"
                  className="site-tick"
                  aria-label={`Ir para ${project.name}`}
                  aria-current={index === front ? 'true' : undefined}
                  onClick={() => jump(index)}
                >
                  <span />
                </button>
              ))}
              <span className="site-num">
                {pad(front + 1)} / {pad(count)}
              </span>
            </div>
          ) : null}
        </div>

        <div className="site-sites-grid">
          <div ref={info} className="site-info-stack">
            {projects.map((project, index) => (
              <div key={`${index}-${project.name}`} className="site-info">
                <p className="site-label">
                  {pad(index + 1)} · {project.type}
                </p>
                <h3 className="site-project-name">{project.name}</h3>
                <p className="site-project-text site-hide-sm">{project.text}</p>
                <div className="site-info-row">
                  <span className="site-num">{project.year}</span>
                  {project.status ? <span className="site-chip">{project.status}</span> : null}
                </div>
                <button
                  type="button"
                  className="site-btn"
                  aria-label={`Ver projeto ${project.name}`}
                  onClick={() => onOpen(index)}
                >
                  Ver projeto <Icon name="arrow-right" size={18} />
                </button>
              </div>
            ))}
          </div>

          <div className="site-stage">
            <div ref={deck} className="site-deck">
              {projects.map((project, index) => (
                <div
                  key={`${index}-${project.name}`}
                  className="site-card"
                  aria-hidden="true"
                  onClick={() => onOpen(index)}
                  onMouseEnter={() => hover(index)}
                  onMouseLeave={() => hover(-1)}
                >
                  {project.desktop ? (
                    <img src={project.desktop} alt="" draggable={false} loading="lazy" decoding="async" />
                  ) : (
                    <span className="site-cover site-cover--empty" />
                  )}
                  <span className="site-card-shade" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
