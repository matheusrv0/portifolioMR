import type { SiteSystem } from './content'
import { SystemChapter } from './SystemChapter'

export interface SystemsSectionProps {
  systems: SiteSystem[]
  /** Número da seção no rótulo ("04"). */
  number: string
}

/** Sistemas e aplicativos (S-10, S-11): um capítulo de tela inteira por sistema. */
export function SystemsSection({ systems, number }: SystemsSectionProps) {
  return (
    <section id="sistemas" className="site-systems" aria-labelledby="site-sistemas-h">
      {systems.map((system, index) => (
        <SystemChapter
          key={`${index}-${system.name}`}
          system={system}
          index={index}
          total={systems.length}
          number={number}
          headingId={index === 0 ? 'site-sistemas-h' : undefined}
        />
      ))}
    </section>
  )
}
