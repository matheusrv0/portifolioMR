import { Fragment, useRef } from 'react'
import { aboutWords, logoSize, type SiteContent } from './content'
import { createDescent, descend } from './motion/descent'
import { boxOf, setStyle, useFrame } from './motion/frame'
import { clientReveal, litWords, smoothstep, stickyProgress, wordOpacity } from './motion/math'

export interface AboutSectionProps {
  content: SiteContent
}

/**
 * Sobre (S-04): "Opa!" grande, o texto que acende palavra por palavra com a rolagem e, embaixo, a faixa
 * "Clientes" com as logos numa cor só. Tudo anda só na descida.
 */
export function AboutSection({ content }: AboutSectionProps) {
  const words = aboutWords(content.about.text)
  const { clients } = content.about
  const progress = useRef(createDescent())
  const section = useRef<HTMLElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const statement = useRef<HTMLParagraphElement>(null)
  const logos = useRef<HTMLUListElement>(null)

  useFrame(({ viewport, scrollY, step, pointerX: px, pointerY: py, reduced }) => {
    if (!section.current) return
    const box = boxOf(section.current)
    const so = descend(progress.current, stickyProgress(box.top - scrollY, box.height, viewport), 0.12, reduced, step)
    if (title.current) {
      const enter = (1 - smoothstep(so * 3.2)) * 60
      setStyle(title.current, 'transform', `translate3d(${px * 14 - enter}px, ${py * 16}px, 0) rotate(${px * -2}deg)`)
    }
    if (statement.current) {
      const spans = statement.current.querySelectorAll<HTMLElement>('.site-word')
      const lit = litWords(so, spans.length)
      spans.forEach((span, index) => setStyle(span, 'opacity', String(wordOpacity(lit, index))))
    }
    if (logos.current) {
      logos.current.querySelectorAll<HTMLElement>('li').forEach((logo, index) => {
        const shown = clientReveal(so, index)
        setStyle(logo, 'opacity', String(shown))
        setStyle(logo, 'transform', `translate3d(0, ${(1 - shown) * 24}px, 0)`)
      })
    }
  }, section)

  return (
    <section id="sobre" ref={section} className="site-about" aria-labelledby="site-sobre-h">
      <div className="site-sticky">
        <div className="site-about-body">
          <div className="site-about-grid">
            <h2 id="site-sobre-h" ref={title} className="site-opa">
              {content.about.title}
            </h2>
            <p ref={statement} className="site-statement">
              {words.map((item, index) => (
                <Fragment key={index}>
                  {index > 0 ? ' ' : null}
                  <span className="site-word" data-accent={item.accent || undefined}>
                    {item.word}
                  </span>
                </Fragment>
              ))}
            </p>
          </div>
          {clients.length > 0 ? (
            <div className="site-clients">
              <p className="site-label">Clientes</p>
              <ul ref={logos} className="site-logos">
                {clients.map((client) => {
                  const mask = `url("${client.logo}")`
                  return (
                    <li key={client.name}>
                      <span
                        className="site-logo"
                        role="img"
                        aria-label={client.name}
                        style={{ ...logoSize(client.ratio), maskImage: mask, WebkitMaskImage: mask }}
                      />
                    </li>
                  )
                })}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
