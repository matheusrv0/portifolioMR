import type { KomuneOwner } from './data'
import { KomuneAi } from './KomuneAi'
import { KomuneDiscover } from './KomuneDiscover'
import { KomuneEventScreen } from './KomuneEventScreen'
import { KomuneHome } from './KomuneHome'
import { KomuneMarket } from './KomuneMarket'
import { KomuneProfile } from './KomuneProfile'
import { KomuneSupplierScreen } from './KomuneSupplierScreen'
import { KomuneTickets } from './KomuneTickets'
import type { Route } from './state'

export interface KomuneScreenProps {
  route: Route
  owner: KomuneOwner
}

/** A tela de uma rota do app. */
export function KomuneScreen({ route, owner }: KomuneScreenProps) {
  switch (route.name) {
    case 'home':
      return <KomuneHome owner={owner} />
    case 'ai':
      return <KomuneAi />
    case 'market':
      return <KomuneMarket />
    case 'profile':
      return <KomuneProfile owner={owner} />
    case 'discover':
      return <KomuneDiscover />
    case 'event':
      return <KomuneEventScreen id={route.id} />
    case 'supplier':
      return <KomuneSupplierScreen id={route.id} />
    case 'tickets':
      return <KomuneTickets />
  }
}
