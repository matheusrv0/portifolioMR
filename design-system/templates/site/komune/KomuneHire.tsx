import { useEffect, useRef, useState } from 'react'
import { Icon } from '../../../components/actions/Icon'
import { useKomune, wait } from './context'
import { brl, supplierById, unitLabel } from './data'
import { KomuneEscrow } from './KomuneEscrow'
import { KomuneSheet } from './KomuneSheet'

export interface KomuneHireProps {
  supplierId: string
  packageId: string
  qty: number
}

const PAY_MS = 1100

/** Confirmação da contratação: resumo, linha do tempo do pagamento retido e o pagamento. */
export function KomuneHire({ supplierId, packageId, qty }: KomuneHireProps) {
  const { dispatch, instant } = useKomune()
  const supplier = supplierById(supplierId)
  const [step, setStep] = useState<'review' | 'paying' | 'done'>('review')
  const timer = useRef(0)
  const close = () => dispatch({ type: 'sheet', sheet: null })

  useEffect(() => () => window.clearTimeout(timer.current), [])

  if (!supplier) return null
  const chosen = supplier.packages.find((item) => item.id === packageId) ?? supplier.packages[0]
  const total = chosen.price * qty

  const confirm = () => {
    setStep('paying')
    timer.current = window.setTimeout(() => {
      dispatch({ type: 'hire', hire: { supplierId, packageId: chosen.id, qty, total } })
      setStep('done')
    }, wait(instant, PAY_MS))
  }

  if (step === 'done') {
    return (
      <KomuneSheet key="done" label={`${supplier.name} contratado`} onClose={close}>
        <div className="kmn-done">
          <span className="kmn-done-check" aria-hidden="true">
            <Icon name="check" />
          </span>
          <h3 className="kmn-sheet-title">{supplier.name} contratado</h3>
          <p className="kmn-p">{brl(total)} retidos até o serviço acontecer.</p>
        </div>
        <KomuneEscrow current={1} details={['Agora', 'Guardado no Komune', 'No dia do evento', 'Depois da entrega']} />
        <button type="button" className="kmn-btn" data-size="block" onClick={close}>
          Concluir
        </button>
      </KomuneSheet>
    )
  }

  const paying = step === 'paying'
  return (
    <KomuneSheet label={`Contratar ${supplier.name}`} onClose={paying ? () => undefined : close}>
      <h3 className="kmn-sheet-title">Contratar {supplier.name}</h3>
      <p className="kmn-sheet-sub">
        {supplier.category} · pacote {chosen.label}
      </p>
      <ul className="kmn-prices">
        <li>
          <span>
            {chosen.label} · {brl(chosen.price)}
            {unitLabel(supplier.unit)}
          </span>
          <strong>× {qty}</strong>
        </li>
      </ul>
      <div className="kmn-total">
        <span>Total</span>
        <strong>{brl(total)}</strong>
      </div>
      <KomuneEscrow current={0} />
      <button type="button" className="kmn-btn" data-size="block" disabled={paying} onClick={confirm}>
        {paying ? (
          <>
            <Icon name="loader-circle" className="kmn-spin" />
            Reservando…
          </>
        ) : (
          `Confirmar e pagar ${brl(total)}`
        )}
      </button>
    </KomuneSheet>
  )
}
