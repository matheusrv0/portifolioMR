import { Fragment, useRef } from 'react'
import { aboutWords, type SiteContent } from './content'
import { Marquee } from './Marquee'
import { useFrame } from './motion/frame'
import { easeToward, factReveal, litWords, smoothstep, stickyProgress, wordOpacity } from './motion/math'

export interface AboutSectionProps {
  content: SiteContent
  /** Número da seção no rótulo ("02"). */
  number: string
}

/**
 * Sobre (S-04): "Opa!" grande, o texto que acende palavra por palavra com a rolagem, as três
 * informações e a faixa no pé da seção.
 */
export function AboutSection({ content, number }: AboutSectionProps) {
  const words = aboutWords(content.about.text)
  const progress = useRef(0)
  const section = useRef<HTMLElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const statement = useRef<HTMLParagraphElement>(null)
  const facts = useRef<HTMLDivElement>(null)

  useFrame(({ viewport, pointerX: px, pointerY: py, reduced }) => {
    if (!section.current) return
    const rect = section.current.getBoundingClientRect()
    progress.current = easeToward(progress.current, stickyProgress(rect.top, rect.height, viewport), 0.12, reduced)
    const so = progress.current
    if (title.current) {
      const enter = (1 - smoothstep(so * 3.2)) * 60
      title.current.style.transform = `translate3d(${px * 26 - enter}px, ${py * 16}px, 0) rotate(${px * -2}deg)`
    }
    if (statement.current) {
      const spans = statement.current.querySelectorAll<HTMLElement>('.site-word')
      const lit = litWords(so, spans.length)
      spans.forEach((span, index) => {
        span.style.opacity = String(wordOpacity(lit, index))
      })
    }
    if (facts.current) {
      facts.current.querySelectorAll<HTMLElement>('.site-fact').forEach((fact, index) => {
        const shown = factReveal(so, index)
        fact.style.opacity = String(shown)
        fact.style.transform = `translate3d(0, ${(1 - shown) * 24}px, 0)`
      })
    }
  })

  return (
    <section id="sobre" ref={section} className="site-about" aria-labelledby="site-sobre-h">
      <div className="site-sticky">
        <div className="site-about-body">
          <p className="site-eyebrow">{number} — Sobre</p>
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
          <div ref={facts} className="site-facts">
            {content.about.facts.map((fact) => (
              <div key={fact.label} className="site-fact">
                <p className="site-label">{fact.label}</p>
                <p className="site-fact-value">{fact.value}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="site-band">
          <Marquee text={content.about.marquee} variant="outline" progress={progress} rate={0.9} speed={0.018} />
        </div>
      </div>
    </section>
  )
}
