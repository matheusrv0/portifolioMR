import { statValue, type SiteStat } from '../content'

/**
 * Escreve o valor de cada número que conta (`SiteStats` com `count`): `progress` 0 mostra "+0 mil", 1 o
 * valor cheio. Troca só o texto, e só quando ele muda, sem renderizar o React.
 */
export function writeCounts(nodes: ArrayLike<HTMLElement>, stats: SiteStat[], progress: number) {
  for (let index = 0; index < nodes.length; index += 1) {
    const node = nodes[index]
    const stat = stats[Number(node.dataset.count)]
    const text = node.firstChild
    if (!stat || !text) continue
    const value = statValue(stat, progress)
    if (text.nodeValue !== value) text.nodeValue = value
  }
}
