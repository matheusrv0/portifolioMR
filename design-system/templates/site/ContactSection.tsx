import { useRef } from 'react'
import { Icon } from '../../components/actions/Icon'
import { externalProps } from '../portfolio/contacts'
import { contactRows, type SiteContent } from './content'
import { Marquee } from './Marquee'
import { createDescent, descend } from './motion/descent'
import { boxOf, setStyle, useFrame } from './motion/frame'
import { viewportProgress } from './motion/math'

export interface ContactSectionProps {
  content: SiteContent
}

/**
 * Contato (S-12, S-13): o nome corre numa faixa grande (só na descida), o título segue o mouse e cada
 * contato preenchido vira uma linha (nome e ícone da rede) que enche de cor no hover. Contato vazio não
 * aparece.
 */
export function ContactSection({ content }: ContactSectionProps) {
  const rows = contactRows(content.contacts)
  const descent = useRef(createDescent())
  const progress = useRef(0)
  const section = useRef<HTMLElement>(null)
  const title = useRef<HTMLHeadingElement>(null)

  useFrame(({ viewport, scrollY, step, pointerX: px, pointerY: py, reduced }) => {
    if (!section.current) return
    const box = boxOf(section.current)
    progress.current = descend(descent.current, viewportProgress(box.top - scrollY, box.height, viewport), 0.12, reduced, step)
    if (title.current) setStyle(title.current, 'transform', `translate3d(${px * -14}px, ${py * -8}px, 0)`)
  }, section)

  return (
    <section id="contato" ref={section} className="site-contact" aria-labelledby="site-contato-h">
      <div className="site-clip">
        <Marquee text={`${content.name} —`} progress={progress} rate={0.8} speed={0.02} />
      </div>

      <div className="site-contact-grid">
        <div className="site-contact-intro">
          <h2 id="site-contato-h" ref={title} className="site-contact-title">
            {content.contact.title}
          </h2>
          {content.contact.text ? <p className="site-contact-text">{content.contact.text}</p> : null}
        </div>

        {rows.length > 0 ? (
          <div className="site-rows">
            {rows.map((row) => (
              <a key={row.kind} className="site-row" href={row.href} {...externalProps(row.external)}>
                <span className="site-row-name">{row.name}</span>
                <Icon name={row.icon} className="site-row-icon" />
                <Icon name="arrow-up-right" size={24} />
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}
