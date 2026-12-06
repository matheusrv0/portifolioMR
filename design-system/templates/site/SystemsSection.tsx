import { useRef, type RefObject } from 'react'
import type { SiteSystem } from './content'
import type { KomuneOwner } from './komune/data'
import { useChapterStack } from './motion/stack'
import { SystemChapter } from './SystemChapter'

export interface SystemsSectionProps {
  /** Título da seção (lido pelos leitores de tela), ex.: "Aplicativo". */
  title: string
  systems: SiteSystem[]
  /** Dono da conta nas demonstrações clicáveis (nome e foto do Perfil). */
  owner: KomuneOwner
  /** Com sites antes, a seção continua a pilha deles: o primeiro sistema sobe por cima do último site. */
  continues?: boolean
  /** A própria seção, para os sites saberem quando ela começa a cobrir o último deles. */
  sectionRef?: RefObject<HTMLElement>
}

/** Sistemas e aplicativos (S-10, S-11): um capítulo de tela inteira por sistema, como os dos sites. */
export function SystemsSection({ title, systems, owner, continues = false, sectionRef }: SystemsSectionProps) {
  const own = useRef<HTMLElement>(null)
  const section = sectionRef ?? own
  const stack = useRef<HTMLDivElement>(null)

  useChapterStack({ stack, target: section, stats: (index) => systems[index]?.stats ?? [] })

  return (
    <section
      id="sistemas"
      ref={section}
      className="site-systems"
      data-continues={continues || undefined}
      aria-labelledby="site-sistemas-h"
    >
      <h2 id="site-sistemas-h" className="sr-only">
        {title}
      </h2>
      <div ref={stack} className="site-stack">
        {systems.map((system, index) => (
          <SystemChapter key={`${index}-${system.name}`} system={system} owner={owner} />
        ))}
      </div>
    </section>
  )
}
