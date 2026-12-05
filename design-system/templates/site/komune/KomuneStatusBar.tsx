import { useEffect, useState } from 'react'
import { Icon } from '../../../components/actions/Icon'

export interface KomuneStatusBarProps {
  /** `light` = ícones claros, sobre capa escura. */
  tone: 'dark' | 'light'
}

const time = () => new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

/** Barra de status do celular: hora de verdade, ilha e sinal, rede e bateria (decorativa). */
export function KomuneStatusBar({ tone }: KomuneStatusBarProps) {
  const [now, setNow] = useState(time)

  useEffect(() => {
    const timer = window.setInterval(() => setNow(time()), 15_000)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="kmn-status" data-tone={tone} aria-hidden="true">
      <span className="kmn-status-time">{now}</span>
      <span className="kmn-island" />
      <span className="kmn-status-icons">
        <Icon name="signal" className="kmn-status-icon" />
        <Icon name="wifi" className="kmn-status-icon" />
        <Icon name="battery-full" className="kmn-status-icon" />
      </span>
    </div>
  )
}
