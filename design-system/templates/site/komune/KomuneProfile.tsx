import type { ReactNode } from 'react'
import { Icon } from '../../../components/actions/Icon'
import type { IconName } from '../../../components/actions/icons'
import { useKomune } from './context'
import { brl, firstName, plain, supplierById, type KomuneOwner } from './data'
import type { KomuneAction } from './state'

export interface KomuneProfileProps {
  owner: KomuneOwner
}

interface Row {
  icon: IconName
  label: string
  value?: ReactNode
  action: KomuneAction
}

/** Perfil: foto e nome do dono, números da conta e os atalhos (ingressos, reservas, convite, ajuda). */
export function KomuneProfile({ owner }: KomuneProfileProps) {
  const { state, dispatch } = useKomune()
  const tickets = state.tickets.reduce((sum, ticket) => sum + ticket.qty, 0)
  const held = state.hires.reduce((sum, hire) => sum + hire.total, 0)
  const code = `${plain(firstName(owner.name)).toUpperCase()}10`

  const groups: { title: string; rows: Row[] }[] = [
    {
      title: 'Seus eventos',
      rows: [
        { icon: 'ticket', label: 'Ingressos', value: tickets || undefined, action: { type: 'push', route: { name: 'tickets' } } },
        {
          icon: 'calendar-days',
          label: 'Eventos publicados',
          value: state.created.length || undefined,
          action: state.created[0]
            ? { type: 'push', route: { name: 'event', id: state.created[0].id } }
            : { type: 'sheet', sheet: { name: 'create' } },
        },
        {
          icon: 'store',
          label: 'Minhas reservas',
          value: state.hires.length || undefined,
          action: state.hires.length ? { type: 'toast', text: reservations(state.hires.map((hire) => hire.supplierId)) } : { type: 'tab', tab: 'market' },
        },
      ],
    },
    {
      title: 'Dinheiro',
      rows: [
        {
          icon: 'wallet',
          label: 'Valor retido',
          value: brl(held),
          action: { type: 'toast', text: held ? 'Liberado para os fornecedores depois da entrega.' : 'Nada retido agora.' },
        },
      ],
    },
    {
      title: 'Conta',
      rows: [
        { icon: 'gift', label: 'Código de convite', value: code, action: { type: 'toast', text: `Código ${code} copiado.` } },
        { icon: 'circle-help', label: 'Ajuda e suporte', action: { type: 'tab', tab: 'ai' } },
      ],
    },
  ]

  return (
    <div className="kmn-screen">
      <div className="kmn-scroll">
        <header className="kmn-me">
          {owner.photo ? <img className="kmn-me-photo" src={owner.photo} alt="" /> : <span className="kmn-me-photo" aria-hidden="true" />}
          <div>
            <h2 className="kmn-me-name" tabIndex={-1} data-autofocus>
              {owner.name}
            </h2>
            <p className="kmn-me-sub">Conta de demonstração</p>
          </div>
        </header>
        <dl className="kmn-stats">
          <div>
            <dt>Ingressos</dt>
            <dd>{tickets}</dd>
          </div>
          <div>
            <dt>Eventos</dt>
            <dd>{state.created.length}</dd>
          </div>
          <div>
            <dt>Reservas</dt>
            <dd>{state.hires.length}</dd>
          </div>
        </dl>
        {groups.map((group) => (
          <section key={group.title} className="kmn-group" aria-label={group.title}>
            <h3 className="kmn-group-title">{group.title}</h3>
            <ul>
              {group.rows.map((row) => (
                <li key={row.label}>
                  <button type="button" className="kmn-row-btn" onClick={() => dispatch(row.action)}>
                    <Icon name={row.icon} />
                    <span>{row.label}</span>
                    {row.value !== undefined ? <span className="kmn-row-value">{row.value}</span> : null}
                    <Icon name="chevron-right" className="kmn-row-chevron" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <button
          type="button"
          className="kmn-row-btn"
          data-tone="danger"
          onClick={() => dispatch({ type: 'toast', text: 'Na demonstração, a conta fica sempre aberta.' })}
        >
          <Icon name="log-out" />
          <span>Sair da conta</span>
        </button>
      </div>
    </div>
  )
}

/** "Reservas: Fornecedor 1 e Produtor 1." */
function reservations(ids: string[]) {
  const names = ids.map((id) => supplierById(id)?.name).filter(Boolean)
  const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} e ${names[names.length - 1]}` : names[0]
  return `Reservas: ${list}. Valor retido até a entrega.`
}
