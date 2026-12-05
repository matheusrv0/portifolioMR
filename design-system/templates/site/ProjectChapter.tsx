import { Icon } from '../../components/actions/Icon'
import { hostOf, type SiteProject } from './content'
import { setCursorLabel } from './motion/frame'
import { SiteStats } from './SiteStats'

export interface ProjectChapterProps {
  project: SiteProject
  index: number
  /** Abre a página do projeto (S-07). */
  onOpen: (index: number) => void
}

const pad = (value: number) => String(value).padStart(2, '0')

/**
 * Um projeto em tela inteira (S-05): texto, números, botões, a moldura do navegador com o print e o
 * celular por cima. Presa na tela enquanto o próximo capítulo sobe por cima dela. Os capítulos pares
 * invertem os lados. O movimento é escrito pela `SitesSection`, que acha as partes pelos `data-*`.
 */
export function ProjectChapter({ project, index, onOpen }: ProjectChapterProps) {
  const host = project.host ?? (project.url ? hostOf(project.url) : '')
  const stats = project.stats ?? []

  return (
    <div className="site-chap" data-flip={index % 2 === 1 || undefined}>
      <article className="site-chap-card">
        <div className="site-chap-inner" data-part="inner">
          <div className="site-chap-copy" data-part="copy">
            <p className="site-label">
              {pad(index + 1)} · {project.type}
            </p>
            <h3 className="site-project-name" data-part="name">
              {project.name}
            </h3>
            <p className="site-project-text site-hide-sm">{project.text}</p>
            {stats.length > 0 ? <SiteStats stats={stats} count /> : null}
            <div className="site-info-row">
              <span className="site-num">{project.year}</span>
              {project.status ? <span className="site-chip">{project.status}</span> : null}
            </div>
            <div className="site-chap-actions">
              <button
                type="button"
                className="site-btn"
                aria-label={`Ver projeto ${project.name}`}
                onClick={() => onOpen(index)}
              >
                Ver projeto <Icon name="arrow-right" size={18} />
              </button>
              {project.url ? (
                <a className="site-link" href={project.url} target="_blank" rel="noopener noreferrer">
                  Ver site no ar <Icon name="arrow-up-right" size={18} />
                </a>
              ) : null}
            </div>
          </div>

          <div className="site-chap-media">
            {/* Só para o mouse: o teclado usa o "Ver projeto" ao lado. */}
            <div
              className="site-frame"
              data-part="frame"
              aria-hidden="true"
              onClick={() => onOpen(index)}
              onMouseEnter={() => setCursorLabel('Abrir')}
              onMouseLeave={() => setCursorLabel('')}
            >
              <span className="site-browser-bar">
                <span className="site-browser-dot" />
                <span className="site-browser-dot" />
                <span className="site-browser-dot" />
                <span className="site-browser-host">{host}</span>
              </span>
              <span className="site-frame-view">
                {project.desktop ? (
                  <img
                    className="site-frame-shot"
                    data-part="shot"
                    src={project.desktop}
                    alt=""
                    draggable={false}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className="site-cover site-cover--empty" />
                )}
              </span>
            </div>
            {project.mobile ? (
              <div className="site-chap-phone" data-part="phone" aria-hidden="true">
                <img src={project.mobile} alt="" draggable={false} loading="lazy" decoding="async" />
              </div>
            ) : null}
          </div>
        </div>
        <div className="site-chap-dim" data-part="dim" aria-hidden="true" />
      </article>
    </div>
  )
}
