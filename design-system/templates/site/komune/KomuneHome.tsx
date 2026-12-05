import { useEffect, useState } from 'react'
import { Icon } from '../../../components/actions/Icon'
import { useReducedMotion } from '../motion/frame'
import { useKomune } from './context'
import { EVENTS, firstName, type ArtKind, type KomuneOwner } from './data'
import { KomuneArt } from './KomuneArt'
import { KomuneEventCard } from './KomuneEventCard'
import { eventById, type KomuneAction } from './state'

export interface KomuneHomeProps {
  owner: KomuneOwner
}

const BANNERS: { art: ArtKind; title: string; text: string; cta: string; action: KomuneAction }[] = [
  {
    art: 'brand',
    title: 'Realize seu evento aqui',
    text: 'Buffet, som e decoração no Marketplace',
    cta: 'Saiba mais',
    action: { type: 'tab', tab: 'market' },
  },
  {
    art: 'tickets',
    title: 'Ingressos com Pix e cartão',
    text: 'Compra em segundos, QR Code na hora',
    cta: 'Ver eventos',
    action: { type: 'push', route: { name: 'discover' } },
  },
]

/** Tempo de cada banner no carrossel. */
const BANNER_MS = 5000

/** Início: saudação, agenda, banners, eventos em destaque e os eventos publicados. */
export function KomuneHome({ owner }: KomuneHomeProps) {
  const { state, dispatch, instant } = useKomune()
  const reduced = useReducedMotion()
  const [banner, setBanner] = useState(0)
  const [paused, setPaused] = useState(false)
  const ticket = state.tickets[state.tickets.length - 1]
  const next = ticket ? eventById(state, ticket.eventId) : undefined
  const create = () => dispatch({ type: 'sheet', sheet: { name: 'create' } })

  useEffect(() => {
    if (reduced || paused || instant) return
    const timer = window.setInterval(() => setBanner((index) => (index + 1) % BANNERS.length), BANNER_MS)
    return () => window.clearInterval(timer)
  }, [reduced, paused, instant])

  const slide = BANNERS[banner]

  return (
    <div className="kmn-screen">
      <div className="kmn-scroll">
        <header className="kmn-hello">
          <div>
            <p className="kmn-hello-hi">Olá,</p>
            <h2 className="kmn-hello-name" tabIndex={-1} data-autofocus>
              {firstName(owner.name)}
            </h2>
          </div>
          <div className="kmn-header-actions">
            <button
              type="button"
              className="kmn-round"
              data-tone="soft"
              aria-label="Avisos"
              onClick={() => dispatch({ type: 'toast', text: ticket ? 'Ingresso confirmado. O QR Code está no Perfil.' : 'Nenhum aviso novo.' })}
            >
              <Icon name="bell" />
              {ticket ? <span className="kmn-dot-badge" /> : null}
            </button>
            <button type="button" className="kmn-round" data-tone="soft" aria-label="Conversar com a Komune AI" onClick={() => dispatch({ type: 'tab', tab: 'ai' })}>
              <Icon name="message-circle" />
            </button>
          </div>
        </header>

        {next ? (
          <button type="button" className="kmn-agenda" onClick={() => dispatch({ type: 'push', route: { name: 'tickets' } })}>
            <span className="kmn-agenda-text">
              <span className="kmn-agenda-kicker">Sua agenda</span>
              <span className="kmn-agenda-title">{next.title}</span>
              <span className="kmn-agenda-sub">
                {next.short} · {next.time} · {state.tickets.length} {state.tickets.length === 1 ? 'ingresso' : 'ingressos'}
              </span>
            </span>
            <span className="kmn-agenda-icon" aria-hidden="true">
              <Icon name="ticket" />
            </span>
          </button>
        ) : (
          <button type="button" className="kmn-agenda" onClick={create}>
            <span className="kmn-agenda-text">
              <span className="kmn-agenda-kicker">Sua agenda</span>
              <span className="kmn-agenda-title">Nada marcado ainda</span>
              <span className="kmn-agenda-sub">Toque para criar um evento</span>
            </span>
            <span className="kmn-agenda-icon" aria-hidden="true">
              <Icon name="plus" />
            </span>
          </button>
        )}

        <div
          className="kmn-banner"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <button type="button" key={slide.art} className="kmn-banner-slide" onClick={() => dispatch(slide.action)}>
            <KomuneArt kind={slide.art} />
            <span className="kmn-banner-text">
              <span className="kmn-banner-title">{slide.title}</span>
              <span className="kmn-banner-sub">{slide.text}</span>
              <span className="kmn-banner-cta">
                {slide.cta} <Icon name="arrow-right" />
              </span>
            </span>
          </button>
          <div className="kmn-dots">
            {BANNERS.map((item, index) => (
              <button
                key={item.art}
                type="button"
                aria-label={`Banner ${index + 1} de ${BANNERS.length}`}
                aria-current={index === banner ? 'true' : undefined}
                onClick={() => setBanner(index)}
              />
            ))}
          </div>
        </div>

        <div className="kmn-section-head">
          <h3>Descobrir eventos</h3>
          <button type="button" className="kmn-link" onClick={() => dispatch({ type: 'push', route: { name: 'discover' } })}>
            Ver todos <Icon name="arrow-right" />
          </button>
        </div>
        <div className="kmn-row">
          {EVENTS.slice(0, 4).map((event) => (
            <KomuneEventCard key={event.id} event={event} />
          ))}
          <button type="button" className="kmn-more" onClick={() => dispatch({ type: 'push', route: { name: 'discover' } })}>
            <Icon name="arrow-right" />
            Ver mais
          </button>
        </div>

        <div className="kmn-section-head">
          <h3>Seus eventos</h3>
          <span className="kmn-count">{state.created.length}</span>
        </div>
        <div className="kmn-row">
          {state.created.map((event) => (
            <KomuneEventCard key={event.id} event={event} />
          ))}
          <button type="button" className="kmn-more" data-tone="dashed" onClick={create}>
            <Icon name="plus" />
            Criar evento
          </button>
        </div>
      </div>
    </div>
  )
}
