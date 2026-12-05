import { useState } from 'react'
import { Icon } from '../../../components/actions/Icon'
import { useKomune } from './context'
import { discoverEvents, EVENT_CATEGORIES, type EventCategory, type EventSort } from './data'
import { KomuneEventCard } from './KomuneEventCard'
import { KomuneHeader } from './KomuneHeader'
import { allEvents } from './state'

/** Descobrir eventos: busca por nome ou cidade, filtro por tipo e ordem por curtidas ou data. */
export function KomuneDiscover() {
  const { state } = useKomune()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<EventCategory | undefined>()
  const [sort, setSort] = useState<EventSort>('likes')
  const events = discoverEvents(allEvents(state), { query, category, sort, liked: state.liked })

  return (
    <div className="kmn-screen">
      <KomuneHeader back title="Descobrir eventos" subtitle="Encontre seu próximo momento" />
      <div className="kmn-scroll">
        <label className="kmn-search">
          <Icon name="search" />
          <span className="sr-only">Buscar eventos</span>
          <input
            type="search"
            value={query}
            placeholder="Buscar por título ou cidade..."
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <div className="kmn-chips" role="group" aria-label="Tipo de evento">
          {[undefined, ...EVENT_CATEGORIES].map((item) => (
            <button key={item ?? 'todos'} type="button" className="kmn-chip" aria-pressed={category === item} onClick={() => setCategory(item)}>
              {item ?? 'Todos'}
            </button>
          ))}
        </div>
        <button type="button" className="kmn-sort" onClick={() => setSort(sort === 'likes' ? 'date' : 'likes')}>
          <Icon name="arrow-down-up" />
          Ordenar por: <strong>{sort === 'likes' ? 'Mais curtidos' : 'Mais próximos'}</strong>
          <Icon name="chevron-down" />
        </button>
        {events.length > 0 ? (
          <div className="kmn-grid">
            {events.map((event) => (
              <KomuneEventCard key={event.id} event={event} />
            ))}
          </div>
        ) : (
          <div className="kmn-empty">
            <p>Nenhum evento com “{query.trim()}”{category ? ` em ${category}` : ''}.</p>
            <button
              type="button"
              className="kmn-btn"
              data-tone="soft"
              onClick={() => {
                setQuery('')
                setCategory(undefined)
              }}
            >
              Limpar filtros
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
