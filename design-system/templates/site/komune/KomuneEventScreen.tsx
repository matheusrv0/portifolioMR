import { Icon } from '../../../components/actions/Icon'
import { useKomune } from './context'
import { brl, ticketFrom } from './data'
import { KomuneArt } from './KomuneArt'
import { eventById } from './state'

export interface KomuneEventScreenProps {
  id: string
}

/** Página do evento: capa, data, local, quem organiza, ingressos e o botão de comprar. */
export function KomuneEventScreen({ id }: KomuneEventScreenProps) {
  const { state, dispatch } = useKomune()
  const event = eventById(state, id)
  if (!event) return null
  const liked = state.liked.includes(event.id)
  const owned = state.tickets.filter((ticket) => ticket.eventId === event.id).reduce((sum, ticket) => sum + ticket.qty, 0)

  return (
    <div className="kmn-screen" data-bleed="true">
      <div className="kmn-scroll" data-bar="action">
        <div className="kmn-hero">
          <KomuneArt kind={event.art} poster={event.poster} badge={event.adult ? '+18' : undefined} />
          <button type="button" className="kmn-round kmn-hero-back" aria-label="Voltar" onClick={() => dispatch({ type: 'back' })}>
            <Icon name="arrow-left" />
          </button>
          <button
            type="button"
            className="kmn-round kmn-hero-like"
            aria-pressed={liked}
            aria-label={`Curtir ${event.title}`}
            onClick={() => dispatch({ type: 'like', id: event.id })}
          >
            <Icon name="heart" />
          </button>
        </div>
        <div className="kmn-detail">
          <span className="kmn-kicker">{event.mine ? 'Seu evento' : event.category}</span>
          <h2 className="kmn-detail-title" tabIndex={-1} data-autofocus>
            {event.title}
          </h2>
          <ul className="kmn-facts">
            <li>
              <Icon name="calendar-days" />
              {event.date} · {event.time}
            </li>
            <li>
              <Icon name="map-pin" />
              {event.place} · {event.city}
            </li>
          </ul>
          <div className="kmn-org">
            <span className="kmn-org-avatar" aria-hidden="true">
              {event.organizer.slice(0, 1)}
            </span>
            <span className="kmn-org-text">
              <strong>{event.organizer}</strong>
              <span>Organização</span>
            </span>
            <Icon name="badge-check" className="kmn-org-check" />
          </div>
          <h3 className="kmn-h">Sobre</h3>
          <p className="kmn-p">{event.about}</p>
          <h3 className="kmn-h">Ingressos</h3>
          <ul className="kmn-prices">
            {event.tickets.map((ticket) => (
              <li key={ticket.id}>
                <span>{ticket.label}</span>
                <strong>{ticket.price > 0 ? brl(ticket.price) : 'Grátis'}</strong>
              </li>
            ))}
          </ul>
          {owned > 0 ? (
            <button type="button" className="kmn-owned" onClick={() => dispatch({ type: 'push', route: { name: 'tickets' } })}>
              <Icon name="ticket" />
              {owned} {owned === 1 ? 'ingresso comprado' : 'ingressos comprados'} · ver QR Code
            </button>
          ) : null}
        </div>
      </div>
      <div className="kmn-actionbar">
        {event.mine ? (
          <>
            <span className="kmn-actionbar-price">
              <small>Evento publicado</small>
              Em Descobrir eventos
            </span>
            <button type="button" className="kmn-btn" onClick={() => dispatch({ type: 'toast', text: 'Link do evento copiado.' })}>
              <Icon name="share-2" />
              Compartilhar
            </button>
          </>
        ) : (
          <>
            <span className="kmn-actionbar-price">
              <small>A partir de</small>
              {brl(ticketFrom(event))}
            </span>
            <button type="button" className="kmn-btn" onClick={() => dispatch({ type: 'sheet', sheet: { name: 'checkout', eventId: event.id } })}>
              Comprar ingresso
            </button>
          </>
        )}
      </div>
    </div>
  )
}
