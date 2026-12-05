import type { SiteSystem } from './content'
import type { KomuneOwner } from './komune/data'
import { SystemChapter } from './SystemChapter'

export interface SystemsSectionProps {
  /** Título da seção (lido pelos leitores de tela), ex.: "Aplicativo". */
  title: string
  systems: SiteSystem[]
  /** Dono da conta nas demonstrações clicáveis (nome e foto do Perfil). */
  owner: KomuneOwner
}

/** Sistemas e aplicativos (S-10, S-11): um capítulo de tela inteira por sistema. */
export function SystemsSection({ title, systems, owner }: SystemsSectionProps) {
  return (
    <section id="sistemas" className="site-systems" aria-labelledby="site-sistemas-h">
      <h2 id="site-sistemas-h" className="sr-only">
        {title}
      </h2>
      {systems.map((system, index) => (
        <SystemChapter key={`${index}-${system.name}`} system={system} owner={owner} />
      ))}
    </section>
  )
}
