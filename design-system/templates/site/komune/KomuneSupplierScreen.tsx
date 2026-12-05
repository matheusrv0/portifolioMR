import { useState } from 'react'
import { Icon } from '../../../components/actions/Icon'
import { useKomune } from './context'
import { brl, DEFAULT_QTY, QTY_STEP, supplierById, unitLabel } from './data'
import { KomuneArt } from './KomuneArt'
import { KomuneStepper } from './KomuneStepper'

export interface KomuneSupplierScreenProps {
  id: string
}

/** Página do fornecedor: capa, avaliação, pacotes, quantidade e o botão Contratar. */
export function KomuneSupplierScreen({ id }: KomuneSupplierScreenProps) {
  const { state, dispatch } = useKomune()
  const supplier = supplierById(id)
  const [packageId, setPackageId] = useState(supplier?.packages[0]?.id ?? '')
  const [qty, setQty] = useState(supplier ? DEFAULT_QTY[supplier.unit] : 1)
  if (!supplier) return null
  const chosen = supplier.packages.find((item) => item.id === packageId) ?? supplier.packages[0]
  const total = chosen.price * qty
  const hired = state.hires.find((hire) => hire.supplierId === supplier.id)

  return (
    <div className="kmn-screen" data-bleed="true">
      <div className="kmn-scroll" data-bar="action">
        <div className="kmn-hero" data-size="sm">
          <KomuneArt kind={supplier.art} />
          <button type="button" className="kmn-round kmn-hero-back" aria-label="Voltar" onClick={() => dispatch({ type: 'back' })}>
            <Icon name="arrow-left" />
          </button>
        </div>
        <div className="kmn-detail">
          <span className="kmn-kicker">{supplier.category}</span>
          <h2 className="kmn-detail-title" tabIndex={-1} data-autofocus>
            {supplier.name}
            <Icon name="badge-check" className="kmn-org-check" />
          </h2>
          <ul className="kmn-facts">
            <li>
              <Icon name="star" />
              {supplier.rating.toLocaleString('pt-BR', { minimumFractionDigits: 1 })} · {supplier.reviews} avaliações
            </li>
            <li>
              <Icon name="map-pin" />
              {supplier.city}, RN · responde em 1 hora
            </li>
          </ul>
          <p className="kmn-p">{supplier.about}</p>
          <h3 className="kmn-h">Pacotes</h3>
          <fieldset className="kmn-options">
            <legend className="sr-only">Pacote</legend>
            {supplier.packages.map((item) => (
              <label key={item.id} className="kmn-option">
                <input type="radio" name={`kmn-package-${supplier.id}`} value={item.id} checked={chosen.id === item.id} onChange={() => setPackageId(item.id)} />
                <span className="kmn-option-label">
                  {item.label}
                  <small>{item.detail}</small>
                </span>
                <strong>
                  {brl(item.price)}
                  <small>{unitLabel(supplier.unit)}</small>
                </strong>
              </label>
            ))}
          </fieldset>
          {supplier.unit !== 'evento' ? (
            <div className="kmn-line">
              <span>{supplier.unit === 'pessoa' ? 'Convidados' : 'Unidades'}</span>
              <KomuneStepper
                label={supplier.unit === 'pessoa' ? 'Convidados' : 'Unidades'}
                value={qty}
                min={QTY_STEP[supplier.unit]}
                max={QTY_STEP[supplier.unit] * 30}
                step={QTY_STEP[supplier.unit]}
                onChange={setQty}
              />
            </div>
          ) : null}
          <div className="kmn-safe">
            <Icon name="shield-check" />
            <span>
              <strong>Pagamento retido até a entrega</strong>
              O valor só vai para {supplier.name} depois que o serviço acontece.
            </span>
          </div>
        </div>
      </div>
      <div className="kmn-actionbar">
        {hired ? (
          <>
            <span className="kmn-actionbar-price">
              <small>Contratado · valor retido</small>
              {brl(hired.total)}
            </span>
            <button type="button" className="kmn-btn" data-tone="soft" onClick={() => dispatch({ type: 'tab', tab: 'profile' })}>
              Ver reservas
            </button>
          </>
        ) : (
          <>
            <span className="kmn-actionbar-price">
              <small>Total</small>
              {brl(total)}
            </span>
            <button
              type="button"
              className="kmn-btn"
              onClick={() => dispatch({ type: 'sheet', sheet: { name: 'hire', supplierId: supplier.id, packageId: chosen.id, qty } })}
            >
              Contratar
            </button>
          </>
        )}
      </div>
    </div>
  )
}
