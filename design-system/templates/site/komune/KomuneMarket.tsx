import { useState } from 'react'
import { Icon } from '../../../components/actions/Icon'
import { useKomune } from './context'
import { SUPPLIER_CATEGORIES, SUPPLIERS, type SupplierCategory } from './data'
import { KomuneSupplierCard } from './KomuneSupplierCard'

/** Marketplace: fornecedores e produtores para o evento, com filtro por categoria. */
export function KomuneMarket() {
  const { state, dispatch } = useKomune()
  const [category, setCategory] = useState<SupplierCategory | undefined>()
  const suppliers = SUPPLIERS.filter((supplier) => !category || supplier.category === category)
  const hires = state.hires.length

  return (
    <div className="kmn-screen">
      <header className="kmn-header">
        <div className="kmn-header-text">
          <p className="kmn-eyebrow">Para o seu evento</p>
          <h2 className="kmn-title" data-size="lg" tabIndex={-1} data-autofocus>
            Marketplace
          </h2>
        </div>
        <div className="kmn-header-actions">
          <button
            type="button"
            className="kmn-pill"
            onClick={() => dispatch({ type: 'toast', text: 'Fornecedores do Rio Grande do Norte.' })}
          >
            <Icon name="map-pin" />
            RN
            <Icon name="chevron-down" />
          </button>
          <button
            type="button"
            className="kmn-round"
            aria-label={`Reservas (${hires})`}
            onClick={() =>
              hires > 0
                ? dispatch({ type: 'tab', tab: 'profile' })
                : dispatch({ type: 'toast', text: 'Nenhuma reserva ainda.' })
            }
          >
            <Icon name="shopping-cart" />
            {hires > 0 ? <span className="kmn-tab-badge">{hires}</span> : null}
          </button>
        </div>
      </header>
      <div className="kmn-scroll">
        <div className="kmn-chips" role="group" aria-label="Categoria">
          {[undefined, ...SUPPLIER_CATEGORIES].map((item) => (
            <button key={item ?? 'todos'} type="button" className="kmn-chip" aria-pressed={category === item} onClick={() => setCategory(item)}>
              {item ?? 'Todos'}
            </button>
          ))}
        </div>
        <div className="kmn-grid">
          {suppliers.map((supplier) => (
            <KomuneSupplierCard key={supplier.id} supplier={supplier} />
          ))}
        </div>
        <p className="kmn-foot">
          <Icon name="shield-check" />
          Pagamento retido até a entrega em todas as contratações.
        </p>
      </div>
    </div>
  )
}
