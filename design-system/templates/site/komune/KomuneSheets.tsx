import { useKomune } from './context'
import type { KomuneOwner } from './data'
import { KomuneCheckout } from './KomuneCheckout'
import { KomuneCreate } from './KomuneCreate'
import { KomuneHire } from './KomuneHire'
import { KomuneMarketIntro } from './KomuneMarketIntro'

export interface KomuneSheetsProps {
  owner: KomuneOwner
}

/** A folha aberta por cima da tela (compra, contratação, criar evento, apresentação), ou nada. */
export function KomuneSheets({ owner }: KomuneSheetsProps) {
  const { state } = useKomune()
  const sheet = state.sheet
  if (!sheet) return null
  switch (sheet.name) {
    case 'checkout':
      return <KomuneCheckout eventId={sheet.eventId} />
    case 'hire':
      return <KomuneHire supplierId={sheet.supplierId} packageId={sheet.packageId} qty={sheet.qty} />
    case 'create':
      return <KomuneCreate owner={owner} />
    case 'market-intro':
      return <KomuneMarketIntro />
  }
}
