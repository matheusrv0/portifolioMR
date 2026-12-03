import { useRef } from 'react'
import { Icon } from '../../components/actions/Icon'
import { externalProps } from '../portfolio/contacts'
import { contactRows, type SiteContent } from './content'
import { Marquee } from './Marquee'
import { useFrame } from './motion/frame'
import { easeToward, viewportProgress } from './motion/math'
import { PhotoPill } from './PhotoPill'

export interface ContactSectionProps {
  content: SiteContent
  /** Número da seção no rótulo ("05"). */
  number: string
}

/**
 * Contato (S-12, S-13): o nome corre numa faixa grande, título e foto seguem o mouse, e cada contato
 * preenchido vira uma linha que enche de cor no hover. Contato vazio não aparece.
 */
export function ContactSection({ content, number }: ContactSectionProps) {
  const rows = contactRows(content.contacts)
  const progress = useRef(0)
  const section = useRef<HTMLElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const photo = useRef<HTMLDivElement>(null)

  useFrame(({ viewport, pointerX: px, pointerY: py, reduced }) => {
    if (!section.current) return
    const rect = section.current.getBoundingClientRect()
    progress.current = easeToward(progress.current, viewportProgress(rect.top, rect.height, viewport), 0.12, reduced)
    if (title.current) title.current.style.transform = `translate3d(${px * -14}px, ${py * -8}px, 0)`
    if (photo.current) photo.current.style.transform = `translate3d(${px * 18}px, ${py * 12}px, 0) rotate(${px * 6}deg)`
  })

  return (
    <section id="contato" ref={section} className="site-contact" aria-labelledby="site-contato-h">
      <div className="site-clip">
        <Marquee text={`${content.name} —`} variant="name" progress={progress} rate={0.8} speed={0.02} />
      </div>

      <div className="site-contact-grid">
        <div className="site-contact-intro">
          <p className="site-eyebrow">{number} — Contato</p>
          <div className="site-contact-title">
            <h2 id="site-contato-h" ref={title}>
              {content.contact.title}
            </h2>
            <div ref={photo} className="site-contact-photo">
              <div className="site-halo" aria-hidden="true" />
              <PhotoPill photo={content.photo} size="sm" />
            </div>
          </div>
          {content.contact.text ? <p className="site-contact-text">{content.contact.text}</p> : null}
        </div>

        {rows.length > 0 ? (
          <div className="site-rows">
            {rows.map((row) => (
              <a key={row.kind} className="site-row" href={row.href} {...externalProps(row.external)}>
                <span className="site-row-name">{row.name}</span>
                <span className="site-row-value">{row.value}</span>
                <Icon name="arrow-up-right" size={24} />
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}
