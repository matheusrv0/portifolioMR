import { Icon } from '../../../components/actions/Icon'

export interface KomuneStepperProps {
  /** Nome do valor para leitores de tela ("Ingressos", "Convidados", "Preço do ingresso"). */
  label: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
}

/** Valor com − e +, preso entre `min` e `max`. */
export function KomuneStepper({ label, value, min, max, step = 1, onChange }: KomuneStepperProps) {
  return (
    <div className="kmn-stepper" role="group" aria-label={label}>
      <button type="button" aria-label={`${label}: menos`} disabled={value <= min} onClick={() => onChange(Math.max(min, value - step))}>
        <Icon name="minus" />
      </button>
      <output aria-live="polite">{value}</output>
      <button type="button" aria-label={`${label}: mais`} disabled={value >= max} onClick={() => onChange(Math.min(max, value + step))}>
        <Icon name="plus" />
      </button>
    </div>
  )
}
