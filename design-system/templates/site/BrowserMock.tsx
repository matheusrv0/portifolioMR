import { useRef, type MutableRefObject } from 'react'
import { setStyle, useFrame } from './motion/frame'
import { activeRow, barScale } from './motion/math'

export interface BrowserMockProps {
  /** Título da tela, ex.: "Requisições de exame". */
  title: string
  /** Progresso do capítulo (0–1): as barras sobem e a linha destacada desce. */
  progress: MutableRefObject<number>
}

/** Larguras do menu lateral (%); a segunda linha é a seção ativa. */
const SIDE = [80, 66, 74, 58, 70]
/** Larguras das linhas de cada número do topo (%) e se o valor é escuro. */
const KPIS = [
  { label: 50, value: 70, strong: true },
  { label: 60, value: 52, strong: true },
  { label: 44, value: 64, strong: false },
  { label: 56, value: 40, strong: false },
]
/** Altura final de cada barra (%) e se ela é escura. */
const BARS = [
  { height: 42, strong: false },
  { height: 66, strong: false },
  { height: 54, strong: false },
  { height: 82, strong: true },
  { height: 48, strong: false },
  { height: 92, strong: true },
  { height: 72, strong: false },
  { height: 60, strong: false },
]
/** Linhas da tabela: largura da coluna do meio (%) e se o pedido está aguardando. */
const ROWS = [
  { width: 80, wait: false },
  { width: 64, wait: true },
  { width: 90, wait: false },
  { width: 72, wait: false },
  { width: 58, wait: true },
  { width: 84, wait: false },
]

/** Tela de sistema de demonstração (enquanto o vídeo não chega): gráfico e tabela andam com a rolagem. */
export function BrowserMock({ title, progress }: BrowserMockProps) {
  const chart = useRef<HTMLDivElement>(null)
  const rows = useRef<HTMLDivElement>(null)

  useFrame(() => {
    const ap = progress.current
    chart.current?.querySelectorAll<HTMLElement>('span').forEach((bar, index) => {
      setStyle(bar, 'transform', `scaleY(${barScale(ap, index)})`)
    })
    const active = activeRow(ap, ROWS.length)
    rows.current?.querySelectorAll<HTMLElement>('.mock-row').forEach((row, index) => {
      const value = String(index === active)
      if (row.dataset.active !== value) row.dataset.active = value
    })
  }, chart)

  return (
    <div className="mock-browser" aria-hidden="true">
      <div className="mock-browser-bar">
        <span className="mock-browser-dot" />
        <span className="mock-browser-dot" />
        <span className="mock-browser-dot" />
        <span className="mock-browser-label">Portal interno</span>
      </div>
      <div className="mock-browser-body">
        <div className="mock-side">
          <span className="mock-line" data-title="true" style={{ width: '60%' }} />
          {SIDE.map((width, index) => (
            <span key={index} className="mock-line" data-active={index === 1} style={{ width: `${width}%` }} />
          ))}
        </div>
        <div className="mock-main">
          <div className="mock-head">
            <span className="mock-title">{title}</span>
            <span className="mock-chip" />
          </div>
          <div className="mock-kpis">
            {KPIS.map((kpi, index) => (
              <div key={index} className="mock-card mock-kpi">
                <span className="mock-line" style={{ width: `${kpi.label}%` }} />
                <span className="mock-line" data-soft={!kpi.strong} style={{ width: `${kpi.value}%` }} />
              </div>
            ))}
          </div>
          <div className="mock-panels">
            <div ref={chart} className="mock-card mock-chart">
              {BARS.map((bar, index) => (
                <span key={index} data-strong={bar.strong} style={{ height: `${bar.height}%` }} />
              ))}
            </div>
            <div ref={rows} className="mock-card mock-rows">
              {ROWS.map((row, index) => (
                <div key={index} className="mock-row" data-wait={row.wait} data-active={index === 0}>
                  <span />
                  <span style={{ width: `${row.width}%` }} />
                  <span />
                  <span />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
