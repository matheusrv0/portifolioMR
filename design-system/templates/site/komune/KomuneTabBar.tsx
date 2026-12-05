import { Icon } from '../../../components/actions/Icon'
import type { IconName } from '../../../components/actions/icons'
import { useKomune } from './context'
import { currentTab, type Tab } from './state'

const TABS: { tab: Tab; label: string; icon: IconName }[] = [
  { tab: 'home', label: 'Início', icon: 'house' },
  { tab: 'ai', label: 'Komune AI', icon: 'sparkles' },
  { tab: 'market', label: 'Marketplace', icon: 'store' },
  { tab: 'profile', label: 'Perfil', icon: 'user' },
]

/** Barra de abas do app: Início, Komune AI, o botão Criar no meio, Marketplace e Perfil. */
export function KomuneTabBar() {
  const { state, dispatch } = useKomune()
  const active = currentTab(state)
  const tickets = state.tickets.length

  const tab = ({ tab, label, icon }: (typeof TABS)[number]) => (
    <button
      key={tab}
      type="button"
      className="kmn-tab"
      data-tab={tab}
      aria-current={active === tab ? 'page' : undefined}
      onClick={() => dispatch({ type: 'tab', tab })}
    >
      <span className="kmn-tab-icon">
        <Icon name={icon} />
        {tab === 'profile' && tickets > 0 ? (
          <span className="kmn-tab-badge" aria-hidden="true">
            {tickets}
          </span>
        ) : null}
      </span>
      {label}
      {tab === 'profile' && tickets > 0 ? <span className="sr-only">, {tickets === 1 ? '1 ingresso' : `${tickets} ingressos`}</span> : null}
    </button>
  )

  return (
    <nav className="kmn-tabbar" aria-label="Abas do app">
      {TABS.slice(0, 2).map(tab)}
      <button type="button" className="kmn-tab" data-tab="create" onClick={() => dispatch({ type: 'sheet', sheet: { name: 'create' } })}>
        <span className="kmn-fab">
          <Icon name="plus" />
        </span>
        Criar
      </button>
      {TABS.slice(2).map(tab)}
    </nav>
  )
}
