import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Icon } from '../../components/actions/Icon'
import { hostOf, type SiteProject } from './content'
import { useFrame } from './motion/frame'
import { SiteStats } from './SiteStats'

export interface CaseDialogProps {
  projects: SiteProject[]
  /** Projeto mostrado (continua desenhado enquanto a página desce, ao fechar). */
  index: number
  open: boolean
  onClose: () => void
  onNext: () => void
}

const pad = (value: number) => String(value).padStart(2, '0')

/** Atraso para a entrada (título e textos) começar depois que a página começou a subir (ms). */
const ENTER_DELAY = 80

/**
 * Página do projeto (S-08, S-09, S-09b, S-20): sobe por cima do site, como diálogo, com os números do
 * projeto em tamanho grande. O foco entra no botão "Projetos"; Esc ou "Projetos" fecham. Fechada, fica
 * `inert` e escondida dos leitores de tela.
 */
export function CaseDialog({ projects, index, open, onClose, onNext }: CaseDialogProps) {
  const project = projects[index] ?? projects[0]
  const next = projects[(index + 1) % projects.length]
  const host = project.host ?? (project.url ? hostOf(project.url) : '')
  // Projeto cuja entrada (título e textos) já rodou. Trocar de projeto ou fechar refaz a entrada.
  const [enteredIndex, setEnteredIndex] = useState<number | null>(null)
  const shown = open && enteredIndex === index
  const dialog = useRef<HTMLDivElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const frames = useRef<HTMLDivElement>(null)
  const phone = useRef<HTMLDivElement>(null)

  // A cada abertura ou troca de projeto: volta ao topo e, logo depois, faz a entrada.
  useEffect(() => {
    if (!open) return
    if (dialog.current) dialog.current.scrollTop = 0
    const timer = window.setTimeout(() => {
      setEnteredIndex(index)
      closeButton.current?.focus({ preventScroll: true })
    }, ENTER_DELAY)
    return () => window.clearTimeout(timer)
  }, [open, index])

  const close = () => {
    setEnteredIndex(null)
    onClose()
  }

  useEffect(() => {
    if (open) dialog.current?.removeAttribute('inert')
    else dialog.current?.setAttribute('inert', '')
  }, [open])

  // O celular sobe mais rápido que a tela do computador; os dois seguem o mouse de leve.
  useFrame(({ pointerX: px, pointerY: py }) => {
    if (!open || !dialog.current) return
    const scrolled = dialog.current.scrollTop
    if (phone.current) phone.current.style.transform = `translate3d(${px * -14}px, ${-scrolled * 0.16 + py * -10}px, 0)`
    if (frames.current) frames.current.style.transform = `translate3d(${px * 8}px, ${py * 6}px, 0)`
  })

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.stopPropagation()
      close()
    }
  }

  return (
    <div
      ref={dialog}
      className="site-case"
      role="dialog"
      aria-modal="true"
      aria-labelledby="site-case-title"
      aria-hidden={!open}
      data-open={open}
      data-shown={shown}
      onKeyDown={onKeyDown}
    >
      <div className="site-case-bar">
        <button ref={closeButton} type="button" className="site-btn" onClick={close}>
          <Icon name="arrow-left" size={18} /> Projetos
        </button>
        <span className="site-num">
          {pad(index + 1)} / {pad(projects.length)}
        </span>
      </div>

      <article className="site-case-article">
        <p className="site-label">
          {pad(index + 1)} · {project.type} · {project.year}
        </p>
        <h2 id="site-case-title" className="site-case-title">
          <span>{project.name}</span>
        </h2>

        <div className="site-case-top">
          <p className="site-case-lead">{project.text}</p>
          <div className="site-meta">
            <div className="site-meta-row">
              <span>Tipo</span>
              <span>{project.type}</span>
            </div>
            <div className="site-meta-row">
              <span>Ano</span>
              <span>{project.year}</span>
            </div>
            {project.status ? (
              <div className="site-meta-row">
                <span>Status</span>
                <span>{project.status}</span>
              </div>
            ) : null}
            <div className="site-meta-cta">
              {project.url ? (
                <a className="site-btn site-btn--solid" href={project.url} target="_blank" rel="noopener noreferrer">
                  Ver site no ar <Icon name="arrow-up-right" size={18} />
                </a>
              ) : null}
            </div>
          </div>
        </div>

        {project.stats && project.stats.length > 0 ? (
          <div className="site-case-stats">
            <SiteStats stats={project.stats} size="lg" />
          </div>
        ) : null}

        <div className="site-case-media">
          <div ref={frames} className="site-case-frames">
            <div className="site-browser">
              <div className="site-browser-bar">
                <span className="site-browser-dot" />
                <span className="site-browser-dot" />
                <span className="site-browser-dot" />
                <span className="site-browser-host">{host}</span>
              </div>
              <div className="site-browser-view">
                {project.desktop ? (
                  <img className="site-cover" src={project.desktop} alt={`${project.name}: tela inicial no computador`} />
                ) : (
                  <span className="site-cover site-cover--empty" />
                )}
              </div>
            </div>
            {project.mobile ? (
              <div ref={phone} className="site-case-phone">
                <img src={project.mobile} alt={`${project.name}: tela no celular`} />
              </div>
            ) : null}
          </div>
        </div>

        {projects.length > 1 ? (
          <button type="button" className="site-next" onClick={onNext}>
            <span className="site-label">Próximo projeto</span>
            <span className="site-next-row">
              <span className="site-next-name">{next.name}</span>
              <Icon name="arrow-right" size={48} />
            </span>
          </button>
        ) : null}
      </article>
    </div>
  )
}
