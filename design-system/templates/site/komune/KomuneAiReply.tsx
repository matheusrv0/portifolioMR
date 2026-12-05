import { Icon } from '../../../components/actions/Icon'
import { useKomune } from './context'
import { AI_ANSWERS, brl, planTotal, supplierById } from './data'
import { KomuneArt } from './KomuneArt'
import { eventById, type ChatMessage } from './state'

/** Atraso entre uma palavra e a próxima na resposta. */
const WORD_MS = 28

export interface KomuneAiReplyProps {
  message: ChatMessage
  /** Palavras aparecendo uma a uma (só a última resposta). */
  animate: boolean
}

/** Uma mensagem da conversa; a da IA pode trazer um orçamento ou eventos sugeridos. */
export function KomuneAiReply({ message, animate }: KomuneAiReplyProps) {
  const { state, dispatch } = useKomune()
  if (message.from === 'me') return <p className="kmn-bubble">{message.text}</p>
  const answer = AI_ANSWERS.find((item) => item.id === message.answerId)
  const words = message.text.split(' ')
  const after = { animationDelay: `${animate ? words.length * WORD_MS : 0}ms` }

  return (
    <div className="kmn-reply" data-animate={animate}>
      <p className="kmn-bubble">
        {words.map((word, index) => (
          <span key={index} className="kmn-word" style={{ animationDelay: `${index * WORD_MS}ms` }}>
            {word}{' '}
          </span>
        ))}
      </p>
      {answer?.plan ? (
        <div className="kmn-plan kmn-after" style={after}>
          <p className="kmn-plan-head">Orçamento sugerido</p>
          <ul>
            {answer.plan.map((item) => (
              <li key={item.label}>
                <button type="button" onClick={() => dispatch({ type: 'push', route: { name: 'supplier', id: item.supplierId } })}>
                  <span className="kmn-plan-item">
                    <strong>{item.label}</strong>
                    {supplierById(item.supplierId)?.name} · {item.detail}
                  </span>
                  <span className="kmn-plan-amount">{brl(item.amount)}</span>
                  <Icon name="chevron-right" />
                </button>
              </li>
            ))}
          </ul>
          <p className="kmn-total">
            <span>Total estimado</span>
            <strong>{brl(planTotal(answer.plan))}</strong>
          </p>
        </div>
      ) : null}
      {answer?.events ? (
        <ul className="kmn-mini-events kmn-after" style={after}>
          {answer.events.map((id) => {
            const event = eventById(state, id)
            if (!event) return null
            return (
              <li key={id}>
                <button type="button" onClick={() => dispatch({ type: 'push', route: { name: 'event', id } })}>
                  <KomuneArt kind={event.art} className="kmn-mini-art" />
                  <span className="kmn-plan-item">
                    <strong>{event.title}</strong>
                    {event.short} · {event.time}
                  </span>
                  <Icon name="chevron-right" />
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}
