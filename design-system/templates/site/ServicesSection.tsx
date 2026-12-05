import { useRef } from 'react'
import { nameLines, type SiteContent } from './content'
import { createDescent, descend } from './motion/descent'
import { boxOf, setStyle, useFrame } from './motion/frame'
import { serviceReveal, servicesProgress } from './motion/math'

export interface ServicesSectionProps {
  services: SiteContent['services']
}

const pad = (value: number) => String(value).padStart(2, '0')

/**
 * Melhoria de sites: título grande em duas linhas, a frase ao lado e uma linha por serviço (número,
 * nome grande, explicação). As linhas entram uma a uma, só na descida.
 */
export function ServicesSection({ services }: ServicesSectionProps) {
  const [first, rest] = nameLines(services.title)
  const progress = useRef(createDescent())
  const list = useRef<HTMLOListElement>(null)

  useFrame(({ viewport, scrollY, reduced }) => {
    if (!list.current) return
    const box = boxOf(list.current)
    const shown = descend(progress.current, servicesProgress(box.top - scrollY, viewport), 1, reduced)
    list.current.querySelectorAll<HTMLElement>('.site-service').forEach((row, index) => {
      const reveal = reduced ? 1 : serviceReveal(shown, index)
      setStyle(row, 'opacity', String(reveal))
      setStyle(row, 'transform', `translate3d(0, ${(1 - reveal) * 28}px, 0)`)
    })
  }, list)

  return (
    <section id="melhoria" className="site-services" aria-labelledby="site-melhoria-h">
      <div className="site-services-body">
        <div className="site-services-head">
          <h2 id="site-melhoria-h" className="site-services-title">
            <span>{first}</span> <span>{rest}</span>
          </h2>
          {services.text ? <p className="site-services-text">{services.text}</p> : null}
        </div>
        <ol ref={list} className="site-services-list">
          {services.items.map((item, index) => (
            <li key={`${index}-${item.title}`} className="site-service">
              <span className="site-num" aria-hidden="true">
                {pad(index + 1)}
              </span>
              <h3 className="site-service-title">{item.title}</h3>
              <p className="site-service-text">{item.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
