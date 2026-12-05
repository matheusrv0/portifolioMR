import { useEffect, useRef, useState } from 'react'
import { Icon } from '../../../components/actions/Icon'
import { useKomune, wait } from './context'
import { brl, CREATE_DAYS, EVENT_CATEGORIES, type CreateDay, type EventCategory, type KomuneOwner } from './data'
import { KomuneSheet } from './KomuneSheet'
import { KomuneStepper } from './KomuneStepper'

export interface KomuneCreateProps {
  owner: KomuneOwner
}

const PUBLISH_MS = 900
const PRICE_STEP = 5

/** Criar evento: nome, tipo, data e ingresso (grátis ou pago); publica e mostra o evento novo. */
export function KomuneCreate({ owner }: KomuneCreateProps) {
  const { state, dispatch, instant } = useKomune()
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState<EventCategory>('Festa')
  const [day, setDay] = useState<CreateDay>('20')
  const [paid, setPaid] = useState(true)
  const [price, setPrice] = useState(30)
  const [error, setError] = useState('')
  const [step, setStep] = useState<'form' | 'publishing' | 'done'>('form')
  const timer = useRef(0)
  const field = useRef<HTMLInputElement>(null)
  const close = () => dispatch({ type: 'sheet', sheet: null })
  const created = state.created[0]

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const publish = () => {
    if (!title.trim()) {
      setError('Dê um nome ao evento.')
      field.current?.focus({ preventScroll: true })
      return
    }
    setStep('publishing')
    timer.current = window.setTimeout(() => {
      dispatch({ type: 'create', draft: { title, category, day, price: paid ? price : 0, organizer: owner.name } })
      setStep('done')
    }, wait(instant, PUBLISH_MS))
  }

  if (step === 'done' && created) {
    return (
      <KomuneSheet key="done" label="Evento publicado" onClose={close}>
        <div className="kmn-done">
          <span className="kmn-done-check" aria-hidden="true">
            <Icon name="check" />
          </span>
          <h3 className="kmn-sheet-title">Evento publicado</h3>
          <p className="kmn-p">{created.title} já aparece em Descobrir eventos e no Início.</p>
        </div>
        <div className="kmn-sheet-actions">
          <button type="button" className="kmn-btn" data-tone="soft" onClick={close}>
            Concluir
          </button>
          <button type="button" className="kmn-btn" onClick={() => dispatch({ type: 'push', route: { name: 'event', id: created.id } })}>
            Ver evento
          </button>
        </div>
      </KomuneSheet>
    )
  }

  const busy = step === 'publishing'
  return (
    <KomuneSheet label="Criar evento" onClose={busy ? () => undefined : close}>
      <h3 className="kmn-sheet-title">Criar evento</h3>
      <form
        className="kmn-form"
        noValidate
        onSubmit={(event) => {
          event.preventDefault()
          publish()
        }}
      >
        <label className="kmn-field">
          <span>Nome do evento</span>
          <input
            ref={field}
            value={title}
            maxLength={40}
            placeholder="Ex.: Aniversário da Ana"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'kmn-create-error' : undefined}
            disabled={busy}
            onChange={(event) => {
              setTitle(event.target.value)
              if (error) setError('')
            }}
          />
        </label>
        {error ? (
          <p id="kmn-create-error" className="kmn-error" role="alert">
            {error}
          </p>
        ) : null}
        <div className="kmn-field" role="group" aria-label="Tipo">
          <span>Tipo</span>
          <div className="kmn-chips" data-wrap="true">
            {EVENT_CATEGORIES.map((item) => (
              <button key={item} type="button" className="kmn-chip" aria-pressed={category === item} disabled={busy} onClick={() => setCategory(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="kmn-field" role="group" aria-label="Data">
          <span>Data</span>
          <div className="kmn-chips" data-wrap="true">
            {CREATE_DAYS.map((item) => (
              <button key={item.id} type="button" className="kmn-chip" aria-pressed={day === item.id} disabled={busy} onClick={() => setDay(item.id)}>
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div className="kmn-line">
          <span>Ingresso</span>
          <div className="kmn-segment" role="group" aria-label="Ingresso">
            <button type="button" aria-pressed={!paid} disabled={busy} onClick={() => setPaid(false)}>
              Grátis
            </button>
            <button type="button" aria-pressed={paid} disabled={busy} onClick={() => setPaid(true)}>
              Pago
            </button>
          </div>
        </div>
        {paid ? (
          <div className="kmn-line">
            <span>Preço · {brl(price)}</span>
            <KomuneStepper label="Preço do ingresso" value={price} min={PRICE_STEP} max={500} step={PRICE_STEP} onChange={setPrice} />
          </div>
        ) : null}
        <button type="submit" className="kmn-btn" data-size="block" disabled={busy}>
          {busy ? (
            <>
              <Icon name="loader-circle" className="kmn-spin" />
              Publicando…
            </>
          ) : (
            'Publicar evento'
          )}
        </button>
      </form>
    </KomuneSheet>
  )
}
