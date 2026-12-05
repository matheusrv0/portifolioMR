import { Icon } from '../../../components/actions/Icon'
import { useKomune } from './context'
import { brl, fromPrice, unitLabel, type Supplier } from './data'
import { KomuneArt } from './KomuneArt'

export interface KomuneSupplierCardProps {
  supplier: Supplier
}

/** Cartão do Marketplace: capa, selo de verificado, nome, cidade e o menor preço. */
export function KomuneSupplierCard({ supplier }: KomuneSupplierCardProps) {
  const { state, dispatch } = useKomune()
  const hired = state.hires.some((hire) => hire.supplierId === supplier.id)

  return (
    <button
      type="button"
      className="kmn-scard"
      aria-label={`${supplier.name}, ${supplier.category}`}
      onClick={() => dispatch({ type: 'push', route: { name: 'supplier', id: supplier.id } })}
    >
      <span className="kmn-scard-art">
        <KomuneArt kind={supplier.art} />
        <span className="kmn-verified" aria-hidden="true">
          <Icon name="check" />
        </span>
        {hired ? <span className="kmn-scard-hired">Contratado</span> : null}
      </span>
      <span className="kmn-scard-body">
        <span className="kmn-scard-name">{supplier.name}</span>
        <span className="kmn-scard-meta">
          <Icon name="map-pin" />
          {supplier.city} · {supplier.category}
        </span>
        {supplier.isNew ? (
          <span className="kmn-scard-new">
            <Icon name="sparkles" />
            Novo
          </span>
        ) : (
          <span className="kmn-scard-meta">
            <Icon name="star" />
            {supplier.rating.toLocaleString('pt-BR', { minimumFractionDigits: 1 })} ({supplier.reviews})
          </span>
        )}
        <span className="kmn-scard-from">A partir de</span>
        <span className="kmn-scard-price">
          {brl(fromPrice(supplier))}
          <small>{unitLabel(supplier.unit)}</small>
        </span>
      </span>
    </button>
  )
}
