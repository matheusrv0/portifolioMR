import { Icon } from '../../../components/actions/Icon'
import { useKomune } from './context'
import type { KomuneEvent } from './data'
import { KomuneArt } from './KomuneArt'

export interface KomuneEventCardProps {
  event: KomuneEvent
}

/** Cartão de evento (Início e Descobrir): capa, tipo, nome, data, cidade e o botão de curtir. */
export function KomuneEventCard({ event }: KomuneEventCardProps) {
  const { state, dispatch } = useKomune()
  const liked = state.liked.includes(event.id)
  const likes = event.likes + (liked ? 1 : 0)

  return (
    <article className="kmn-ecard">
      <button
        type="button"
        className="kmn-ecard-open"
        aria-label={`${event.title}, ${event.short}`}
        onClick={() => dispatch({ type: 'push', route: { name: 'event', id: event.id } })}
      >
        <KomuneArt className="kmn-ecard-art" kind={event.art} poster={event.poster} badge={event.adult ? '+18' : undefined} />
        <span className="kmn-kicker">{event.mine ? 'Seu evento' : event.category}</span>
        <span className="kmn-ecard-title">{event.title}</span>
        <span className="kmn-ecard-meta">
          {event.short} · {event.time}
        </span>
        <span className="kmn-ecard-meta">{event.city}</span>
      </button>
      <button
        type="button"
        className="kmn-like"
        aria-pressed={liked}
        aria-label={`Curtir ${event.title}`}
        onClick={() => dispatch({ type: 'like', id: event.id })}
      >
        <Icon name="heart" />
        <span>{likes}</span>
      </button>
    </article>
  )
}
