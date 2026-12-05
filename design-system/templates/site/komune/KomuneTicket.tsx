import type { KomuneEvent } from './data'
import { KomuneArt } from './KomuneArt'
import { KomuneQr } from './KomuneQr'
import type { Ticket } from './state'

export interface KomuneTicketProps {
  ticket: Ticket
  event: KomuneEvent
}

/** Ingresso comprado: faixa com a capa, evento, data, tipo, quantidade e o QR Code da portaria. */
export function KomuneTicket({ ticket, event }: KomuneTicketProps) {
  const type = event.tickets.find((item) => item.id === ticket.typeId)
  return (
    <article className="kmn-ticket" aria-label={`Ingresso: ${event.title}`}>
      <KomuneArt className="kmn-ticket-art" kind={event.art} poster={event.poster} />
      <div className="kmn-ticket-body">
        <span className="kmn-kicker">{event.short} · {event.time}</span>
        <h3 className="kmn-ticket-title">{event.title}</h3>
        <p className="kmn-ticket-meta">
          {type?.label ?? 'Ingresso'} · {ticket.qty} {ticket.qty === 1 ? 'ingresso' : 'ingressos'}
        </p>
        <p className="kmn-ticket-meta">{event.place} · {event.city}</p>
      </div>
      <div className="kmn-ticket-qr">
        <KomuneQr seed={ticket.id + event.id} />
        <span className="kmn-ticket-code">{ticket.id.toUpperCase()}</span>
      </div>
    </article>
  )
}
