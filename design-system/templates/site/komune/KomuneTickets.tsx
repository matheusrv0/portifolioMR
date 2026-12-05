import { Icon } from '../../../components/actions/Icon'
import { useKomune } from './context'
import { KomuneHeader } from './KomuneHeader'
import { KomuneTicket } from './KomuneTicket'
import { eventById } from './state'

/** Meus ingressos: um cartão com QR Code por compra, o mais novo primeiro. */
export function KomuneTickets() {
  const { state, dispatch } = useKomune()
  const tickets = [...state.tickets].reverse()

  return (
    <div className="kmn-screen">
      <KomuneHeader back title="Meus ingressos" subtitle="Mostre o QR Code na portaria" />
      <div className="kmn-scroll">
        {tickets.length > 0 ? (
          <div className="kmn-stack">
            {tickets.map((ticket) => {
              const event = eventById(state, ticket.eventId)
              return event ? <KomuneTicket key={ticket.id} ticket={ticket} event={event} /> : null
            })}
          </div>
        ) : (
          <div className="kmn-empty">
            <Icon name="ticket" />
            <p>Nenhum ingresso ainda.</p>
            <button type="button" className="kmn-btn" data-tone="soft" onClick={() => dispatch({ type: 'push', route: { name: 'discover' } })}>
              Descobrir eventos
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
