export interface KomuneLogoProps {
  /** Mostra a palavra KOMUNE ao lado do símbolo. */
  word?: boolean
}

/** Pontas da constelação do símbolo (x, y, cor). O centro fica em (50, 50). */
const NODES = [
  [10, 6, 'green', 2.4],
  [38, 3, 'orange', 3],
  [95, 3, 'green', 4],
  [2, 52, 'orange', 2.4],
  [10, 97, 'green', 2.4],
  [42, 97, 'green', 3],
  [95, 97, 'orange', 4],
] as const

/** Ligações entre as pontas (índices em NODES), além das que vão ao centro. */
const LINKS = [
  [0, 5, 'green'],
  [2, 4, 'green'],
  [1, 6, 'orange'],
  [3, 2, 'orange'],
  [3, 6, 'orange'],
  [5, 2, 'green'],
] as const

/**
 * Símbolo do Komune (constelação verde e laranja com um nó no centro) e a palavra KOMUNE. Redesenhado
 * a partir da abertura do app; na abertura, as linhas se desenham e os nós aparecem em sequência.
 */
export function KomuneLogo({ word = true }: KomuneLogoProps) {
  return (
    <div className="kmn-logo" aria-label="Komune" role="img">
      <svg className="kmn-logo-mark" viewBox="-4 -4 108 108" aria-hidden="true" focusable="false">
        {LINKS.map(([from, to, tone], index) => (
          <line
            key={`${from}-${to}`}
            className="kmn-logo-line"
            data-tone={tone}
            x1={NODES[from][0]}
            y1={NODES[from][1]}
            x2={NODES[to][0]}
            y2={NODES[to][1]}
            pathLength={1}
            style={{ animationDelay: `${index * 70}ms` }}
          />
        ))}
        {NODES.map(([x, y, tone, r], index) => (
          <circle
            key={`${x}-${y}`}
            className="kmn-logo-node"
            data-tone={tone}
            cx={x}
            cy={y}
            r={r}
            style={{ animationDelay: `${240 + index * 60}ms` }}
          />
        ))}
        <circle className="kmn-logo-ring" cx="50" cy="50" r="6" />
        <circle className="kmn-logo-core" cx="50" cy="50" r="4" />
      </svg>
      {word ? <span className="kmn-logo-word">Komune</span> : null}
    </div>
  )
}
