import { useEffect, useRef, useState } from 'react'
import { Icon } from '../../../components/actions/Icon'
import { useKomune, wait } from './context'
import { AI_ANSWERS } from './data'
import { KomuneAiReply } from './KomuneAiReply'

/** Quanto a IA "digita" antes de responder. */
const TYPING_MS = 1000

/** Komune AI: sugestões, conversa com respostas prontas, plano de orçamento e eventos sugeridos. */
export function KomuneAi() {
  const { state, dispatch, instant } = useKomune()
  const [text, setText] = useState('')
  const list = useRef<HTMLDivElement>(null)
  const pending = state.chat.find((message) => message.pending)
  const last = state.chat[state.chat.length - 1]
  const asked = new Set(state.chat.filter((message) => message.from === 'me').map((message) => message.text))
  const more = AI_ANSWERS.filter((answer) => !asked.has(answer.prompt))

  useEffect(() => {
    if (!pending) return
    const timer = window.setTimeout(() => dispatch({ type: 'answered', id: pending.id }), wait(instant, TYPING_MS))
    return () => window.clearTimeout(timer)
  }, [pending, dispatch, instant])

  useEffect(() => {
    const box = list.current
    if (box) box.scrollTop = box.scrollHeight
  }, [state.chat])

  const ask = (value: string) => dispatch({ type: 'ask', text: value })

  return (
    <div className="kmn-screen">
      <header className="kmn-header" data-line="true">
        <span className="kmn-orb" data-size="sm" aria-hidden="true">
          <Icon name="sparkles" />
        </span>
        <div className="kmn-header-text">
          <h2 className="kmn-title" data-size="sm" tabIndex={-1} data-autofocus>
            Komune AI
          </h2>
          <p className="kmn-online">confirma antes de fechar</p>
        </div>
        <div className="kmn-header-actions">
          <button
            type="button"
            className="kmn-round"
            data-tone="soft"
            aria-label="Preferências da IA"
            onClick={() => dispatch({ type: 'toast', text: 'A IA sugere; nada é contratado sem confirmação.' })}
          >
            <Icon name="sliders-horizontal" />
          </button>
        </div>
      </header>

      <div ref={list} className="kmn-scroll kmn-chat" data-bar="input">
        {state.chat.length === 0 ? (
          <div className="kmn-ai-empty">
            <span className="kmn-orb" aria-hidden="true">
              <Icon name="sparkles" />
            </span>
            <h3 className="kmn-ai-title">Planejar um evento</h3>
            <p className="kmn-p">Descreva o evento ou tire uma dúvida sobre o Komune.</p>
            <ul className="kmn-suggestions">
              {AI_ANSWERS.map((answer) => (
                <li key={answer.id}>
                  <button type="button" onClick={() => ask(answer.prompt)}>
                    <span className="kmn-suggestion-icon" aria-hidden="true">
                      <Icon name={answer.icon} />
                    </span>
                    {answer.prompt}
                    <span className="kmn-suggestion-go" aria-hidden="true">
                      <Icon name="arrow-up" />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <ol className="kmn-messages" aria-live="polite">
            {state.chat.map((message) => (
              <li key={message.id} className="kmn-message" data-from={message.from}>
                {message.pending ? (
                  <span className="kmn-typing" aria-label="Komune AI digitando">
                    <span />
                    <span />
                    <span />
                  </span>
                ) : (
                  <KomuneAiReply message={message} animate={message === last && message.from === 'ai' && !instant} />
                )}
              </li>
            ))}
          </ol>
        )}
        {state.chat.length > 0 && !pending && more.length > 0 ? (
          <div className="kmn-chips" data-wrap="true" role="group" aria-label="Perguntar também">
            {more.map((answer) => (
              <button key={answer.id} type="button" className="kmn-chip" onClick={() => ask(answer.prompt)}>
                {answer.prompt}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <form
        className="kmn-composer"
        onSubmit={(event) => {
          event.preventDefault()
          if (!text.trim() || pending) return
          ask(text)
          setText('')
        }}
      >
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Descreva seu evento..."
          aria-label="Mensagem para a Komune AI"
          maxLength={160}
        />
        <button type="submit" className="kmn-send" aria-label="Enviar" disabled={!text.trim() || Boolean(pending)}>
          <Icon name="arrow-up" />
        </button>
      </form>
    </div>
  )
}
