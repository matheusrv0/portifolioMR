import { statValue, type SiteStat } from './content'

export interface SiteStatsProps {
  stats: SiteStat[]
  /** `md` = no capítulo do projeto · `lg` = na página do projeto e no capítulo do app. */
  size?: 'md' | 'lg'
  /**
   * Os números contam de 0 até o valor (o laço de animação da seção escreve o texto). Cada valor que
   * conta leva `data-count` com a posição dele na lista.
   */
  count?: boolean
}

/** Números de destaque de um projeto: o valor grande e a legenda embaixo. */
export function SiteStats({ stats, size = 'md', count = false }: SiteStatsProps) {
  return (
    <div className="site-stats" data-size={size}>
      {stats.map((stat, index) => (
        <div key={`${index}-${stat.label}`}>
          <span className="site-stat-value" data-count={count && stat.n !== undefined && !stat.text ? index : undefined}>
            {statValue(stat)}
          </span>
          <span className="site-stat-label">{stat.label}</span>
        </div>
      ))}
    </div>
  )
}
