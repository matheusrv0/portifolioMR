import { Icon } from '../../../components/actions/Icon'
import { useKomune } from './context'
import { KomuneEscrow } from './KomuneEscrow'
import { KomuneSheet } from './KomuneSheet'

/** Apresentação do Marketplace na primeira visita: como funciona o pagamento retido. */
export function KomuneMarketIntro() {
  const { dispatch } = useKomune()
  const done = () => dispatch({ type: 'intro-seen' })

  return (
    <KomuneSheet label="Pagamento retido até a entrega" onClose={done} tone="orange">
      <div className="kmn-intro-card">
        <span className="kmn-intro-shield" aria-hidden="true">
          <Icon name="shield-check" />
        </span>
        <strong className="kmn-intro-value">R$ 300,00</strong>
        <span className="kmn-intro-who">Fornecedor 1 · Sáb, 13/12</span>
        <KomuneEscrow current={1} details={['Seg, 08/12 · Pix', 'Até o serviço acontecer', 'Sáb, 13/12', 'Depois da entrega']} />
      </div>
      <h3 className="kmn-sheet-title" data-size="lg">
        Pagamento retido até a entrega
      </h3>
      <p className="kmn-p">O valor fica guardado no Komune, e quem fornece só recebe depois que o serviço acontece.</p>
      <button type="button" className="kmn-btn" data-size="block" onClick={done}>
        Entendi
      </button>
    </KomuneSheet>
  )
}
