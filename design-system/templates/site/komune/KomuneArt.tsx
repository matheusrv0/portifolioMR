import { useId, type ReactNode } from 'react'
import type { ArtKind } from './data'

export interface KomuneArtProps {
  kind: ArtKind
  /** Texto grande por cima do desenho (cartaz do evento). */
  poster?: string
  /** Selo no canto (ex.: "+18"). */
  badge?: string
  className?: string
}

/** Cor da paleta das capas (`--kmn-art-*`). */
const c = (name: string) => `var(--kmn-art-${name})`

/** Desenhos das capas, num quadro 100 × 100 que cobre a área toda (`slice`). */
function drawing(kind: ArtKind, id: string): ReactNode {
  const grad = `${id}-g`
  switch (kind) {
    case 'sunset':
      return (
        <>
          <defs>
            <linearGradient id={grad} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={c('rose')} />
              <stop offset=".55" stopColor={c('coral')} />
              <stop offset="1" stopColor={c('sun')} />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill={`url(#${grad})`} />
          <circle cx="50" cy="66" r="27" fill={c('cream')} />
          {[58, 64, 70].map((y, index) => (
            <rect key={y} x="20" y={y} width="60" height={1.6 + index * 0.9} fill={c('coral')} />
          ))}
          <rect y="72" width="100" height="28" fill={c('sea')} />
          {[78, 85, 92].map((y) => (
            <path key={y} d={`M-4 ${y} q8 -4 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0`} fill="none" stroke={c('sky')} strokeWidth="1.4" opacity=".7" />
          ))}
        </>
      )
    case 'vinyl':
      return (
        <>
          <rect width="100" height="100" fill={c('night')} />
          <circle cx="66" cy="44" r="42" fill={c('indigo')} />
          {[34, 26, 18].map((r, index) => (
            <circle key={r} cx="66" cy="44" r={r} fill="none" stroke={index === 1 ? c('rose') : c('violet')} strokeWidth="1.2" />
          ))}
          <circle cx="66" cy="44" r="8" fill={c('lime')} />
          <circle cx="66" cy="44" r="1.6" fill={c('night')} />
          {[0, 1, 2, 3].map((index) => (
            <line key={index} x1="-5" y1={8 + index * 9} x2="70" y2="44" stroke={index % 2 ? c('rose') : c('lime')} strokeWidth=".7" opacity=".75" />
          ))}
          {Array.from({ length: 18 }, (_, index) => (
            <circle key={index} cx={8 + (index % 6) * 5} cy={78 + Math.floor(index / 6) * 5} r=".9" fill={c('cream')} opacity=".55" />
          ))}
        </>
      )
    case 'track':
      return (
        <>
          <rect width="100" height="100" fill={c('lime')} />
          <circle cx="80" cy="18" r="11" fill={c('sun')} />
          <path d="M-10 100 C 20 70, 60 62, 115 60 L115 92 C 60 94, 30 100, 20 112 Z" fill={c('forest')} />
          {[0, 1].map((index) => (
            <path
              key={index}
              d={`M-10 104 C 22 ${78 + index * 8}, 60 ${70 + index * 8}, 115 ${70 + index * 10}`}
              fill="none"
              stroke={c('cream')}
              strokeWidth="1"
              strokeDasharray="4 3"
            />
          ))}
          {Array.from({ length: 8 }, (_, index) => (
            <rect key={index} x={index * 6} y={index % 2 ? 6 : 0} width="6" height="6" fill={c('night')} opacity=".85" transform="translate(6 8)" />
          ))}
        </>
      )
    case 'plate':
      return (
        <>
          <rect width="100" height="100" fill={c('sand')} />
          {[
            [30, 34, 22],
            [74, 62, 20],
            [26, 82, 14],
          ].map(([x, y, r]) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r={r} fill={c('cream')} />
              <circle cx={x} cy={y} r={r * 0.7} fill="none" stroke={c('sand')} strokeWidth="1" />
            </g>
          ))}
          <circle cx="26" cy="30" r="6" fill={c('coral')} />
          <circle cx="35" cy="38" r="4.5" fill={c('forest')} />
          <circle cx="34" cy="28" r="3" fill={c('sun')} />
          <path d="M66 58 q8 -10 16 0 q-8 10 -16 0" fill={c('forest')} />
          <circle cx="78" cy="68" r="4" fill={c('rose')} />
          <circle cx="26" cy="82" r="5" fill={c('sun')} />
          <rect x="52" y="10" width="2" height="34" rx="1" fill={c('cocoa')} />
          <rect x="57" y="10" width="2" height="34" rx="1" fill={c('cocoa')} />
        </>
      )
    case 'confetti':
      return (
        <>
          <rect width="100" height="100" fill={c('violet')} />
          <path d="M-5 30 C 20 10, 40 50, 60 26 S 95 20, 110 36" fill="none" stroke={c('sun')} strokeWidth="2.4" />
          <path d="M-5 74 C 25 58, 45 92, 70 70 S 100 64, 110 80" fill="none" stroke={c('sky')} strokeWidth="2.4" />
          {[
            [12, 14, 20, 'sun'],
            [30, 42, -30, 'lime'],
            [52, 12, 45, 'rose'],
            [78, 46, 10, 'cream'],
            [88, 18, -20, 'lime'],
            [20, 62, 60, 'rose'],
            [44, 84, -15, 'sun'],
            [68, 88, 35, 'cream'],
            [90, 72, -40, 'rose'],
            [60, 58, 25, 'sky'],
          ].map(([x, y, angle, color]) => (
            <rect
              key={`${x}-${y}`}
              x={Number(x) - 3}
              y={Number(y) - 1.5}
              width="6"
              height="3"
              rx=".6"
              fill={c(String(color))}
              transform={`rotate(${angle} ${x} ${y})`}
            />
          ))}
          {[
            [38, 26],
            [70, 32],
            [10, 44],
            [82, 92],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2" fill={c('cream')} />
          ))}
        </>
      )
    case 'buffet':
      return (
        <>
          <rect width="100" height="100" fill={c('cream')} />
          <rect y="70" width="100" height="30" fill={c('sand')} />
          <path d="M18 70 a32 32 0 0 1 64 0 Z" fill={c('forest')} />
          <rect x="14" y="68" width="72" height="4" rx="2" fill={c('cocoa')} />
          <circle cx="50" cy="36" r="3.4" fill={c('forest')} />
          <path d="M30 52 q8 -10 16 -14" fill="none" stroke={c('mint')} strokeWidth="1.6" strokeLinecap="round" opacity=".8" />
          {[30, 50, 70].map((x) => (
            <path key={x} d={`M${x} 26 q-3 -5 0 -9 q3 -4 0 -9`} fill="none" stroke={c('coral')} strokeWidth="1.3" strokeLinecap="round" opacity=".7" />
          ))}
          <ellipse cx="18" cy="84" rx="9" ry="4" fill={c('coral')} />
          <ellipse cx="82" cy="86" rx="10" ry="4.5" fill={c('sun')} />
        </>
      )
    case 'sweets':
      return (
        <>
          <rect width="100" height="100" fill={c('cream')} />
          {Array.from({ length: 9 }, (_, index) => {
            const x = 20 + (index % 3) * 30
            const y = 20 + Math.floor(index / 3) * 30
            const center = index === 4
            return (
              <g key={index}>
                <rect x={x - 12} y={y - 8} width="24" height="20" rx="4" fill={center ? c('rose') : c('sand')} />
                <circle cx={x} cy={y} r="9" fill={center ? c('cream') : c('cocoa')} />
                {[-4, 0, 4].map((dx) => (
                  <rect key={dx} x={x + dx - 0.6} y={y - 4 + Math.abs(dx) / 2} width="1.2" height="2.6" rx=".6" fill={center ? c('rose') : c('sun')} />
                ))}
              </g>
            )
          })}
        </>
      )
    case 'drinks':
      return (
        <>
          <rect width="100" height="100" fill={c('sea')} />
          <circle cx="78" cy="22" r="16" fill={c('sky')} opacity=".35" />
          {[
            [24, 'sun', 42],
            [50, 'lime', 30],
            [76, 'coral', 46],
          ].map(([x, color, top]) => (
            <g key={String(x)}>
              <path d={`M${Number(x) - 10} ${top} L${Number(x) + 10} ${top} L${Number(x) + 7} 90 L${Number(x) - 7} 90 Z`} fill={c('cream')} opacity=".35" />
              <path d={`M${Number(x) - 9} ${Number(top) + 10} L${Number(x) + 9} ${Number(top) + 10} L${Number(x) + 7} 90 L${Number(x) - 7} 90 Z`} fill={c(String(color))} />
              <line x1={Number(x) + 3} y1={Number(top) - 10} x2={Number(x) - 2} y2={Number(top) + 22} stroke={c('cream')} strokeWidth="1.6" strokeLinecap="round" />
            </g>
          ))}
          {[
            [18, 70],
            [48, 60],
            [54, 74],
            [80, 68],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="1.4" fill={c('cream')} opacity=".8" />
          ))}
        </>
      )
    case 'sound':
      return (
        <>
          <defs>
            <linearGradient id={grad} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0" stopColor={c('lime')} />
              <stop offset="1" stopColor={c('sun')} />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill={c('indigo')} />
          <path d="M20 0 L5 70 L40 70 Z" fill={c('violet')} opacity=".55" />
          <path d="M80 0 L60 70 L98 70 Z" fill={c('sky')} opacity=".35" />
          <path d="M50 0 L36 70 L64 70 Z" fill={c('rose')} opacity=".4" />
          {[14, 26, 20, 34, 28, 40, 24, 30, 16, 22, 12].map((height, index) => (
            <rect key={index} x={6 + index * 8.2} y={96 - height} width="5.4" height={height} rx="1.4" fill={`url(#${grad})`} />
          ))}
        </>
      )
    case 'decor':
      return (
        <>
          <rect width="100" height="100" fill={c('sand')} />
          <path d="M22 100 V46 a28 28 0 0 1 56 0 V100 Z" fill={c('forest')} />
          <path d="M30 100 V48 a20 20 0 0 1 40 0 V100 Z" fill={c('cream')} opacity=".18" />
          {[
            [24, 40, 9, 'rose'],
            [34, 28, 8, 'cream'],
            [46, 20, 9, 'sun'],
            [60, 22, 7, 'rose'],
            [72, 32, 9, 'cream'],
            [78, 46, 7, 'sun'],
            [18, 54, 6, 'cream'],
          ].map(([x, y, r, color]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={c(String(color))} />
          ))}
          {[
            [14, 62, -30],
            [86, 58, 30],
            [20, 70, 20],
          ].map(([x, y, angle]) => (
            <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="7" ry="2.8" fill={c('mint')} transform={`rotate(${angle} ${x} ${y})`} />
          ))}
        </>
      )
    case 'photo':
      return (
        <>
          <rect width="100" height="100" fill={c('night')} />
          <circle cx="50" cy="52" r="34" fill={c('indigo')} />
          {Array.from({ length: 6 }, (_, index) => (
            <path
              key={index}
              d="M50 52 L50 18 L78 30 Z"
              fill={[c('violet'), c('indigo'), c('sea'), c('violet'), c('rose'), c('indigo')][index]}
              opacity=".85"
              transform={`rotate(${index * 60} 50 52)`}
            />
          ))}
          <circle cx="50" cy="52" r="9" fill={c('night')} />
          <circle cx="47" cy="49" r="2.4" fill={c('cream')} opacity=".8" />
          <path d="M82 12 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2 Z" fill={c('cream')} />
        </>
      )
    case 'brand': {
      // Constelação na metade direita: o texto do banner fica à esquerda, sem linha por cima.
      const nodes = [
        [58, 30, 'mint'],
        [72, 22, 'sun'],
        [96, 32, 'mint'],
        [56, 62, 'sun'],
        [95, 70, 'sun'],
        [84, 80, 'mint'],
        [66, 78, 'mint'],
      ] as const
      return (
        <>
          <defs>
            <radialGradient id={grad} cx=".8" cy=".5" r=".8">
              <stop offset="0" stopColor={c('sea')} />
              <stop offset="1" stopColor={c('forest')} />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill={`url(#${grad})`} />
          {nodes.map(([x, y, color]) => (
            <line key={`l-${x}`} x1={x} y1={y} x2="80" y2="50" stroke={c(color)} strokeWidth=".6" opacity=".7" />
          ))}
          <line x1="58" y1="30" x2="84" y2="80" stroke={c('mint')} strokeWidth=".6" opacity=".6" />
          <line x1="96" y1="32" x2="56" y2="62" stroke={c('mint')} strokeWidth=".6" opacity=".6" />
          <line x1="72" y1="22" x2="95" y2="70" stroke={c('sun')} strokeWidth=".6" opacity=".6" />
          {nodes.map(([x, y, color]) => (
            <circle key={`n-${x}`} cx={x} cy={y} r="2" fill={c(color)} />
          ))}
          <circle cx="80" cy="50" r="5" fill="none" stroke={c('sun')} strokeWidth="1" />
          <circle cx="80" cy="50" r="3" fill={c('mint')} />
        </>
      )
    }
    case 'tickets':
      return (
        <>
          <defs>
            <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor={c('sun')} />
              <stop offset="1" stopColor={c('coral')} />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill={`url(#${grad})`} />
          {[
            [70, 30, -14],
            [62, 62, 10],
          ].map(([x, y, angle]) => (
            <g key={`${x}-${y}`} transform={`rotate(${angle} ${x} ${y})`}>
              <rect x={x - 26} y={y - 12} width="52" height="24" rx="3" fill={c('cream')} />
              <circle cx={x - 26} cy={y} r="4" fill={c('coral')} />
              <circle cx={x + 26} cy={y} r="4" fill={c('coral')} />
              <line x1={x + 12} y1={y - 10} x2={x + 12} y2={y + 10} stroke={c('coral')} strokeWidth="1" strokeDasharray="2 2" />
              <rect x={x - 18} y={y - 5} width="22" height="3" rx="1.5" fill={c('coral')} opacity=".7" />
              <rect x={x - 18} y={y + 1} width="14" height="3" rx="1.5" fill={c('sand')} />
            </g>
          ))}
        </>
      )
  }
}

/**
 * Capa desenhada no código (no lugar de foto): eventos, fornecedores e banners da demonstração. Cada
 * `kind` é uma composição fixa de formas na paleta `--kmn-art-*`; `poster` escreve o título por cima.
 */
export function KomuneArt({ kind, poster, badge, className }: KomuneArtProps) {
  const id = `kmn${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  return (
    <div className={['kmn-art', className].filter(Boolean).join(' ')} data-art={kind} aria-hidden="true">
      <svg className="kmn-art-svg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" focusable="false">
        {drawing(kind, id)}
      </svg>
      {poster ? <span className="kmn-art-poster">{poster}</span> : null}
      {badge ? <span className="kmn-art-badge">{badge}</span> : null}
    </div>
  )
}
