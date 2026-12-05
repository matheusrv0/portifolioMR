import { useEffect, useRef, useState } from 'react'
import { Icon } from '../../../components/actions/Icon'
import { useKomune, wait } from './context'
import { brl } from './data'
import { KomuneSheet } from './KomuneSheet'
import { KomuneStepper } from './KomuneStepper'
import { KomuneTicket } from './KomuneTicket'
import { eventById, type Payment } from './state'

export interface KomuneCheckoutProps {
  eventId: string
}

/** Quanto o "pagamento" leva para confirmar. */
const PAY_MS = 1100
const MAX_TICKETS = 6

/** Compra do ingresso: tipo, quantidade, Pix ou cartão, pagamento e o ingresso com QR Code. */
export function KomuneCheckout({ eventId }: KomuneCheckoutProps) {
  const { state, dispatch, instant } = useKomune()
  const event = eventById(state, eventId)
  const [typeId, setTypeId] = useState(event?.tickets[0]?.id ?? '')
  const [qty, setQty] = useState(1)
  const [pay, setPay] = useState<Payment>('pix')
  const [step, setStep] = useState<'pick' | 'paying' | 'done'>('pick')
  const timer = useRef(0)
  const close = () => dispatch({ type: 'sheet', sheet: null })
  const type = event?.tickets.find((item) => item.id === typeId)
  const total = (type?.price ?? 0) * qty
  /** O ingresso que acabou de entrar na conta (o último). */
  const ticket = state.tickets[state.tickets.length - 1]

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const payNow = () => {
    if (!event) return
    const bought = { eventId: event.id, typeId, qty, pay, total }
    setStep('paying')
    timer.current = window.setTimeout(() => {
      dispatch({ type: 'buy', ticket: bought })
      setStep('done')
    }, wait(instant, PAY_MS))
  }

  if (!event) return null

  if (step === 'done' && ticket) {
    return (
      <KomuneSheet key="done" label="Ingresso garantido" onClose={close}>
        <div className="kmn-done">
          <span className="kmn-done-check" aria-hidden="true">
            <Icon name="check" />
          </span>
          <h3 className="kmn-sheet-title">Ingresso garantido</h3>
          <p className="kmn-p">
            {pay === 'pix' ? 'Pix aprovado' : 'Cartão aprovado'} · {brl(total)}
          </p>
        </div>
        <KomuneTicket ticket={ticket} event={event} />
        <div className="kmn-sheet-actions">
          <button type="button" className="kmn-btn" data-tone="soft" onClick={close}>
            Concluir
          </button>
          <button type="button" className="kmn-btn" onClick={() => dispatch({ type: 'push', route: { name: 'tickets' } })}>
            Ver ingressos
          </button>
        </div>
      </KomuneSheet>
    )
  }

  const paying = step === 'paying'
  return (
    <KomuneSheet label={`Comprar ingresso: ${event.title}`} onClose={paying ? () => undefined : close}>
      <h3 className="kmn-sheet-title">Comprar ingresso</h3>
      <p className="kmn-sheet-sub">
        {event.title} · {event.short}
      </p>
      <fieldset className="kmn-options" disabled={paying}>
        <legend className="sr-only">Tipo de ingresso</legend>
        {event.tickets.map((item) => (
          <label key={item.id} className="kmn-option">
            <input type="radio" name="kmn-ticket-type" value={item.id} checked={typeId === item.id} onChange={() => setTypeId(item.id)} />
            <span className="kmn-option-label">{item.label}</span>
            <strong>{brl(item.price)}</strong>
          </label>
        ))}
      </fieldset>
      <div className="kmn-line">
        <span>Quantidade</span>
        <KomuneStepper label="Ingressos" value={qty} min={1} max={MAX_TICKETS} onChange={setQty} />
      </div>
      <div className="kmn-line">
        <span>Pagamento</span>
        <div className="kmn-segment" role="group" aria-label="Forma de pagamento">
          <button type="button" aria-pressed={pay === 'pix'} disabled={paying} onClick={() => setPay('pix')}>
            <Icon name="qr-code" />
            Pix
          </button>
          <button type="button" aria-pressed={pay === 'card'} disabled={paying} onClick={() => setPay('card')}>
            <Icon name="credit-card" />
            Cartão
          </button>
        </div>
      </div>
      <p className="kmn-note">{pay === 'pix' ? 'Aprovação na hora, sem taxa.' : 'Em até 3x sem juros no cartão final 4242.'}</p>
      <div className="kmn-total">
        <span>Total</span>
        <strong>{brl(total)}</strong>
      </div>
      <button type="button" className="kmn-btn" data-size="block" disabled={paying} onClick={payNow}>
        {paying ? (
          <>
            <Icon name="loader-circle" className="kmn-spin" />
            Confirmando pagamento…
          </>
        ) : (
          `Pagar ${brl(total)} com ${pay === 'pix' ? 'Pix' : 'cartão'}`
        )}
      </button>
    </KomuneSheet>
  )
}
