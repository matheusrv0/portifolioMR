import type { IconName } from '../../../components/actions/icons'

/*
 * Conteúdo da demonstração clicável do Komune: eventos, fornecedores e respostas da Komune AI. Tudo é
 * exemplo: nomes genéricos ("Fornecedor 1", "Produtor 1") e artes desenhadas no código, sem foto, marca
 * ou parceiro de verdade.
 */

/** Desenho de capa (`KomuneArt`): eventos, fornecedores e banners. */
export type ArtKind =
  | 'sunset'
  | 'vinyl'
  | 'track'
  | 'plate'
  | 'confetti'
  | 'buffet'
  | 'sweets'
  | 'drinks'
  | 'sound'
  | 'decor'
  | 'photo'
  | 'brand'
  | 'tickets'

export type EventCategory = 'Música' | 'Festa' | 'Esporte' | 'Gastronomia'

export const EVENT_CATEGORIES: EventCategory[] = ['Música', 'Festa', 'Esporte', 'Gastronomia']

/** Capa de um evento publicado na demonstração, pelo tipo escolhido. */
export const CATEGORY_ART: Record<EventCategory, ArtKind> = {
  Música: 'sunset',
  Festa: 'confetti',
  Esporte: 'track',
  Gastronomia: 'plate',
}

export interface TicketType {
  id: string
  label: string
  price: number
}

export interface KomuneEvent {
  id: string
  title: string
  category: EventCategory
  /** "Sábado, 13 de dezembro". */
  date: string
  /** "Sáb, 13 dez" (cartões pequenos e ingresso). */
  short: string
  /** Dia de dezembro, para ordenar por data. */
  day: number
  time: string
  place: string
  city: string
  likes: number
  /** Só para maiores de 18 (selo "+18" na capa). */
  adult?: boolean
  art: ArtKind
  /** Texto grande da capa. */
  poster: string
  organizer: string
  about: string
  tickets: TicketType[]
  /** Publicado na demonstração, pelo botão Criar. */
  mine?: boolean
}

export const EVENTS: KomuneEvent[] = [
  {
    id: 'verao',
    title: 'Festival de Verão',
    category: 'Música',
    date: 'Sábado, 13 de dezembro',
    short: 'Sáb, 13 dez',
    day: 13,
    time: '16h',
    place: 'Orla da cidade',
    city: 'Natal, RN',
    likes: 32,
    art: 'sunset',
    poster: 'Verão',
    organizer: 'Produtor 1',
    about: 'Seis horas de música ao vivo na beira-mar, com área de comida e espaço para crianças.',
    tickets: [
      { id: 'pista', label: 'Pista', price: 40 },
      { id: 'camarote', label: 'Camarote', price: 90 },
    ],
  },
  {
    id: 'eletronica',
    title: 'Noite Eletrônica',
    category: 'Festa',
    date: 'Sexta, 19 de dezembro',
    short: 'Sex, 19 dez',
    day: 19,
    time: '23h',
    place: 'Galpão do centro',
    city: 'Natal, RN',
    likes: 18,
    adult: true,
    art: 'vinyl',
    poster: 'Noite',
    organizer: 'Produtor 2',
    about: 'Pista única, três DJs e luz desenhada para a noite inteira. Entrada a partir de 18 anos.',
    tickets: [
      { id: 'pista', label: 'Pista', price: 35 },
      { id: 'vip', label: 'Área VIP', price: 80 },
    ],
  },
  {
    id: 'corrida',
    title: 'Corrida da Orla',
    category: 'Esporte',
    date: 'Domingo, 14 de dezembro',
    short: 'Dom, 14 dez',
    day: 14,
    time: '6h',
    place: 'Largada no farol',
    city: 'Natal, RN',
    likes: 24,
    art: 'track',
    poster: '5K',
    organizer: 'Produtor 3',
    about: 'Percurso de 5 km à beira-mar, com kit, medalha e pontos de água no caminho.',
    tickets: [
      { id: 'basica', label: 'Inscrição básica', price: 30 },
      { id: 'kit', label: 'Inscrição com kit', price: 60 },
    ],
  },
  {
    id: 'feira',
    title: 'Feira Gastronômica',
    category: 'Gastronomia',
    date: 'Sábado, 20 de dezembro',
    short: 'Sáb, 20 dez',
    day: 20,
    time: '18h',
    place: 'Parque da cidade',
    city: 'Mossoró, RN',
    likes: 15,
    art: 'plate',
    poster: 'Feira',
    organizer: 'Fornecedor 1',
    about: 'Vinte cozinhas, música acústica e mesas ao ar livre. Consumo pago à parte, direto nas barracas.',
    tickets: [
      { id: 'entrada', label: 'Entrada', price: 10 },
      { id: 'degustacao', label: 'Passaporte degustação', price: 45 },
    ],
  },
  {
    id: 'confra',
    title: 'Confraternização de Fim de Ano',
    category: 'Festa',
    date: 'Quarta, 23 de dezembro',
    short: 'Qua, 23 dez',
    day: 23,
    time: '12h',
    place: 'Espaço de eventos',
    city: 'Natal, RN',
    likes: 9,
    art: 'confetti',
    poster: 'Fim de ano',
    organizer: 'Produtor 2',
    about: 'Almoço, amigo secreto e música para fechar o ano com a equipe.',
    tickets: [{ id: 'convite', label: 'Convite', price: 25 }],
  },
]

/** Datas oferecidas no "Criar evento". */
export const CREATE_DAYS = [
  { id: '19', label: 'Sex 19', date: 'Sexta, 19 de dezembro', short: 'Sex, 19 dez', day: 19 },
  { id: '20', label: 'Sáb 20', date: 'Sábado, 20 de dezembro', short: 'Sáb, 20 dez', day: 20 },
  { id: '21', label: 'Dom 21', date: 'Domingo, 21 de dezembro', short: 'Dom, 21 dez', day: 21 },
] as const

export type CreateDay = (typeof CREATE_DAYS)[number]['id']

export type SupplierCategory = 'Buffet' | 'Doces' | 'Bebidas' | 'Som e luz' | 'Decoração' | 'Foto'

export const SUPPLIER_CATEGORIES: SupplierCategory[] = ['Buffet', 'Doces', 'Bebidas', 'Som e luz', 'Decoração', 'Foto']

/** Como o preço é cobrado: por pessoa, por unidade ou o evento todo. */
export type PriceUnit = 'pessoa' | 'unidade' | 'evento'

export interface SupplierPackage {
  id: string
  label: string
  detail: string
  price: number
}

export interface Supplier {
  id: string
  name: string
  category: SupplierCategory
  city: string
  unit: PriceUnit
  packages: SupplierPackage[]
  rating: number
  reviews: number
  /** Selo "Novo" no cartão. */
  isNew?: boolean
  art: ArtKind
  about: string
}

export const SUPPLIERS: Supplier[] = [
  {
    id: 'f1',
    name: 'Fornecedor 1',
    category: 'Buffet',
    city: 'Natal',
    unit: 'pessoa',
    packages: [
      { id: 'essencial', label: 'Essencial', detail: 'Entrada, prato quente e sobremesa', price: 54.9 },
      { id: 'completo', label: 'Completo', detail: 'Tudo do essencial, com garçons e bar de sucos', price: 79.9 },
    ],
    rating: 4.9,
    reviews: 32,
    art: 'buffet',
    about: 'Buffet para festas de 30 a 300 pessoas, com equipe, louça e montagem no local.',
  },
  {
    id: 'p1',
    name: 'Produtor 1',
    category: 'Som e luz',
    city: 'Natal',
    unit: 'evento',
    packages: [
      { id: 'basico', label: 'Básico', detail: 'Caixa de som, microfone e luz de pista', price: 900 },
      { id: 'show', label: 'Show', detail: 'Palco, mesa de som e técnico a noite toda', price: 2400 },
    ],
    rating: 4.9,
    reviews: 27,
    art: 'sound',
    about: 'Som, luz e palco para festas, casamentos e shows, com técnico do começo ao fim.',
  },
  {
    id: 'f2',
    name: 'Fornecedor 2',
    category: 'Doces',
    city: 'Natal',
    unit: 'unidade',
    packages: [
      { id: 'tradicional', label: 'Tradicional', detail: 'Brigadeiro, beijinho e casadinho', price: 3.5 },
      { id: 'gourmet', label: 'Gourmet', detail: 'Doces finos em forminha de papel', price: 5.9 },
    ],
    rating: 5,
    reviews: 18,
    isNew: true,
    art: 'sweets',
    about: 'Doces finos feitos por encomenda e entregues no dia do evento.',
  },
  {
    id: 'p2',
    name: 'Produtor 2',
    category: 'Decoração',
    city: 'Parnamirim',
    unit: 'evento',
    packages: [
      { id: 'mesa', label: 'Mesa posta', detail: 'Mesa principal, flores e iluminação', price: 1200 },
      { id: 'festa', label: 'Festa completa', detail: 'Salão inteiro, painel e arranjos', price: 3800 },
    ],
    rating: 4.7,
    reviews: 12,
    isNew: true,
    art: 'decor',
    about: 'Decoração completa, da mesa do bolo ao painel de entrada, montada e desmontada pela equipe.',
  },
  {
    id: 'f3',
    name: 'Fornecedor 3',
    category: 'Bebidas',
    city: 'Natal',
    unit: 'pessoa',
    packages: [
      { id: 'sem-alcool', label: 'Bar sem álcool', detail: 'Sucos, refrigerantes e água', price: 18 },
      { id: 'completo', label: 'Bar completo', detail: 'Drinks, cerveja e bartender', price: 39 },
    ],
    rating: 4.8,
    reviews: 41,
    art: 'drinks',
    about: 'Bar montado com bartender, gelo e copos inclusos, cobrado por pessoa.',
  },
  {
    id: 'p3',
    name: 'Produtor 3',
    category: 'Foto',
    city: 'Natal',
    unit: 'evento',
    packages: [
      { id: 'tres-horas', label: '3 horas', detail: 'Fotos editadas em até 7 dias', price: 650 },
      { id: 'evento', label: 'Evento inteiro', detail: 'Fotos e um vídeo curto do evento', price: 1500 },
    ],
    rating: 5,
    reviews: 9,
    art: 'photo',
    about: 'Fotografia de eventos com entrega digital e galeria para os convidados.',
  },
]

/** Quantidade inicial ao contratar: 40 pessoas, 100 unidades ou 1 evento. */
export const DEFAULT_QTY: Record<PriceUnit, number> = { pessoa: 40, unidade: 100, evento: 1 }

/** Passo do botão de quantidade ao contratar. */
export const QTY_STEP: Record<PriceUnit, number> = { pessoa: 10, unidade: 50, evento: 1 }

export interface AiPlanItem {
  label: string
  supplierId: string
  detail: string
  amount: number
}

export interface AiAnswer {
  id: string
  /** Sugestão que aparece na tela vazia. */
  prompt: string
  icon: IconName
  text: string
  /** Orçamento sugerido, com os fornecedores do Marketplace. */
  plan?: AiPlanItem[]
  /** Eventos sugeridos (ids). */
  events?: string[]
}

export const AI_ANSWERS: AiAnswer[] = [
  {
    id: 'aniversario',
    prompt: 'Quero fazer uma festa de aniversário',
    icon: 'cake',
    text: 'Para 40 convidados num sábado à noite, este plano cabe no orçamento:',
    plan: [
      { label: 'Buffet', supplierId: 'f1', detail: '40 × R$ 54,90', amount: 2196 },
      { label: 'Doces', supplierId: 'f2', detail: '100 × R$ 3,50', amount: 350 },
      { label: 'Som e luz', supplierId: 'p1', detail: 'Pacote básico', amount: 900 },
    ],
  },
  {
    id: 'churrasco',
    prompt: 'Planejar um churrasco',
    icon: 'flame',
    text: 'Churrasco para 30 pessoas no domingo, com carne, bebida e alguém cuidando da grelha:',
    plan: [
      { label: 'Buffet de churrasco', supplierId: 'f1', detail: '30 × R$ 54,90', amount: 1647 },
      { label: 'Bebidas', supplierId: 'f3', detail: '30 × R$ 18,00', amount: 540 },
    ],
  },
  {
    id: 'portaria',
    prompt: 'Como funciona a lista de nomes na portaria?',
    icon: 'clipboard-list',
    text: 'Cada convidado recebe um QR Code no app. Na portaria, a equipe lê o código e o nome sai da lista na hora, sem papel e sem fila.',
  },
  {
    id: 'fim-de-semana',
    prompt: 'Que eventos acontecem neste fim de semana?',
    icon: 'calendar-days',
    text: 'Neste fim de semana, em Natal:',
    events: ['verao', 'corrida'],
  },
]

/** Resposta para um texto livre que não bate com nenhum tema. */
export const AI_FALLBACK =
  'Nesta demonstração, a Komune AI responde aos quatro temas sugeridos. No app, ela monta o evento inteiro a partir de uma descrição livre.'

const KEYWORDS: [RegExp, string][] = [
  [/anivers|bolo|festa infantil/, 'aniversario'],
  [/churras|grelha|carne/, 'churrasco'],
  [/lista|portaria|convidad|qr/, 'portaria'],
  [/fim de semana|sabado|domingo|show|agenda|o que (fazer|tem)/, 'fim-de-semana'],
]

/** Tira acentos e caixa, para comparar textos digitados. */
export const plain = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()

/** A resposta para uma pergunta: a do tema que ela cita, ou `undefined` (vai a resposta padrão). */
export function matchAnswer(text: string): AiAnswer | undefined {
  const exact = AI_ANSWERS.find((answer) => plain(answer.prompt) === plain(text))
  if (exact) return exact
  const hit = KEYWORDS.find(([pattern]) => pattern.test(plain(text)))
  return hit ? AI_ANSWERS.find((answer) => answer.id === hit[1]) : undefined
}

export const planTotal = (plan: AiPlanItem[]) => plan.reduce((sum, item) => sum + item.amount, 0)

/** Os quatro fluxos da lista ao lado do celular. */
export type Mission = 'buy' | 'hire' | 'ai' | 'create'

export const MISSIONS: { id: Mission; label: string }[] = [
  { id: 'buy', label: 'Comprar um ingresso' },
  { id: 'hire', label: 'Contratar um fornecedor' },
  { id: 'ai', label: 'Planejar com a Komune AI' },
  { id: 'create', label: 'Publicar um evento' },
]

const BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

/** Reais com centavos: `1234.5` → "R$ 1.234,50". */
export const brl = (value: number) => BRL.format(value)

/** Sufixo do preço: "/pessoa", "/un." ou "/evento". */
export const unitLabel = (unit: PriceUnit) => (unit === 'unidade' ? '/un.' : `/${unit}`)

/** Menor preço de um fornecedor (o "A partir de" do cartão). */
export const fromPrice = (supplier: Supplier) => Math.min(...supplier.packages.map((item) => item.price))

/** Menor preço de ingresso de um evento. */
export const ticketFrom = (event: KomuneEvent) => Math.min(...event.tickets.map((ticket) => ticket.price))

export type EventSort = 'likes' | 'date'

/**
 * Eventos da tela Descobrir: busca no título e na cidade (sem acento e sem caixa), filtro por tipo e
 * ordem por curtidas (as do visitante contam) ou por data.
 */
export function discoverEvents(
  events: KomuneEvent[],
  { query = '', category, sort = 'likes', liked = [] }: { query?: string; category?: EventCategory; sort?: EventSort; liked?: string[] },
) {
  const term = plain(query)
  const likes = (event: KomuneEvent) => event.likes + (liked.includes(event.id) ? 1 : 0)
  return events
    .filter((event) => !category || event.category === category)
    .filter((event) => !term || plain(`${event.title} ${event.city}`).includes(term))
    .sort((a, b) => (sort === 'date' ? a.day - b.day : likes(b) - likes(a)))
}

export const supplierById = (id: string) => SUPPLIERS.find((supplier) => supplier.id === id)

/** Dono da conta da demonstração (nome e foto do Perfil). */
export interface KomuneOwner {
  name: string
  photo?: string
}

/** Primeiro nome, para o "Olá" do Início. */
export const firstName = (name: string) => name.trim().split(/\s+/)[0] ?? name
