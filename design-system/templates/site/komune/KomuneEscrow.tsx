export interface KomuneEscrowProps {
  /** Passo atual (0 = pagamento feito, 1 = valor retido…). Os anteriores aparecem como feitos. */
  current: number
  /** Datas ou detalhes embaixo de cada passo. */
  details?: [string, string, string, string]
}

const STEPS = ['Pagamento feito', 'Valor retido', 'Serviço entregue', 'Fornecedor recebe']
const DETAILS: [string, string, string, string] = ['Pix ou cartão', 'Até o serviço acontecer', 'No dia do evento', 'Depois da entrega']

/** Linha do tempo do pagamento retido no Marketplace: o fornecedor só recebe depois da entrega. */
export function KomuneEscrow({ current, details = DETAILS }: KomuneEscrowProps) {
  return (
    <ol className="kmn-escrow">
      {STEPS.map((step, index) => (
        <li key={step} className="kmn-escrow-step" data-state={index < current ? 'done' : index === current ? 'current' : 'next'}>
          <span className="kmn-escrow-dot" aria-hidden="true" />
          <span className="kmn-escrow-name">{step}</span>
          <span className="kmn-escrow-detail">{details[index]}</span>
        </li>
      ))}
    </ol>
  )
}
