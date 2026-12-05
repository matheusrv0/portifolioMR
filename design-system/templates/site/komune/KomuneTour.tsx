import { Icon } from '../../../components/actions/Icon'
import { useKomune } from './context'
import { MISSIONS } from './data'
import { missionsDone } from './state'

/**
 * Lista ao lado do celular com os quatro fluxos do app. Cada item leva ao começo do fluxo, e o
 * visto acende quando o visitante completa o fluxo dentro do celular.
 */
export function KomuneTour() {
  const { state, dispatch } = useKomune()
  const done = missionsDone(state)
  const count = MISSIONS.filter((mission) => done[mission.id]).length

  return (
    <div className="kmn-tour">
      <div className="site-time-row">
        <span className="kmn-tour-title">Demonstração clicável</span>
        <span>
          {count}/{MISSIONS.length}
        </span>
      </div>
      <div className="site-time-track">
        <div className="site-time-fill kmn-tour-fill" style={{ transform: `scaleX(${count / MISSIONS.length})` }} />
      </div>
      <ul className="kmn-tour-list site-hide-sm">
        {MISSIONS.map((mission) => (
          <li key={mission.id}>
            <button
              type="button"
              className="kmn-tour-item"
              data-done={done[mission.id]}
              onClick={() => dispatch({ type: 'mission', mission: mission.id })}
            >
              <span className="kmn-tour-check" aria-hidden="true">
                <Icon name="check" />
              </span>
              {mission.label}
              {done[mission.id] ? <span className="sr-only"> (feito)</span> : null}
            </button>
          </li>
        ))}
      </ul>
      <p className="site-time-note">{count === MISSIONS.length ? 'Os quatro fluxos testados' : 'Toque no celular para navegar'}</p>
    </div>
  )
}
