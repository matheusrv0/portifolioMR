export interface KomuneQrProps {
  /** Texto que define o desenho (o id do ingresso): o mesmo texto dá sempre o mesmo código. */
  seed: string
}

const SIZE = 21

/** Gerador pseudoaleatório pequeno (mulberry32), para o desenho não mudar entre renders. */
function random(seed: string) {
  let state = [...seed].reduce((hash, char) => Math.imul(hash ^ char.charCodeAt(0), 2654435761), 1779033703)
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let t = Math.imul(state ^ (state >>> 15), 1 | state)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Dentro de um dos três quadrados de canto (com a margem branca em volta). */
const inFinder = (x: number, y: number) => (x < 8 && y < 8) || (x > SIZE - 9 && y < 8) || (x < 8 && y > SIZE - 9)

/**
 * Código no formato de QR Code (só o desenho: não é lido por câmera). Três quadrados de canto e
 * módulos sorteados a partir do `seed`.
 */
export function KomuneQr({ seed }: KomuneQrProps) {
  const next = random(seed)
  const cells: [number, number][] = []
  for (let y = 0; y < SIZE; y += 1) {
    for (let x = 0; x < SIZE; x += 1) {
      const bit = next() > 0.52
      if (!inFinder(x, y) && bit) cells.push([x, y])
    }
  }
  const finders = [
    [0, 0],
    [SIZE - 7, 0],
    [0, SIZE - 7],
  ]
  return (
    <svg className="kmn-qr" viewBox={`-1 -1 ${SIZE + 2} ${SIZE + 2}`} role="img" aria-label="QR Code do ingresso">
      <rect x="-1" y="-1" width={SIZE + 2} height={SIZE + 2} className="kmn-qr-bg" />
      {finders.map(([x, y]) => (
        <g key={`${x}-${y}`} className="kmn-qr-ink">
          <path d={`M${x} ${y}h7v7h-7Z M${x + 1} ${y + 1}v5h5v-5Z`} fillRule="evenodd" />
          <rect x={x + 2} y={y + 2} width="3" height="3" />
        </g>
      ))}
      <g className="kmn-qr-ink">
        {cells.map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="1.02" height="1.02" />
        ))}
      </g>
    </svg>
  )
}
