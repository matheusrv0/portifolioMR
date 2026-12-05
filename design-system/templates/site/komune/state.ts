import {
  AI_FALLBACK,
  CATEGORY_ART,
  CREATE_DAYS,
  EVENTS,
  matchAnswer,
  type CreateDay,
  type EventCategory,
  type KomuneEvent,
  type Mission,
} from './data'

/*
 * Estado da demonstração do Komune: a pilha de telas, a folha aberta por baixo e o que o visitante já
 * fez (ingressos, contratos, eventos publicados, conversa com a IA). Contas puras, testadas sem DOM.
 */

export type Tab = 'home' | 'ai' | 'market' | 'profile'

export type Route =
  | { name: Tab }
  | { name: 'discover' }
  | { name: 'event'; id: string }
  | { name: 'supplier'; id: string }
  | { name: 'tickets' }

export type Sheet =
  | { name: 'checkout'; eventId: string }
  | { name: 'create' }
  | { name: 'market-intro' }
  | { name: 'hire'; supplierId: string; packageId: string; qty: number }
  | null

export type Payment = 'pix' | 'card'

export interface Ticket {
  id: string
  eventId: string
  typeId: string
  qty: number
  pay: Payment
  total: number
}

export interface Hire {
  supplierId: string
  packageId: string
  qty: number
  total: number
}

export interface ChatMessage {
  id: number
  from: 'me' | 'ai'
  text: string
  /** Tema da resposta (plano, eventos sugeridos). */
  answerId?: string
  /** Resposta ainda sendo "digitada". */
  pending?: boolean
}

export interface EventDraft {
  title: string
  category: EventCategory
  day: CreateDay
  /** 0 = gratuito. */
  price: number
  organizer: string
}

export interface KomuneState {
  /** A abertura (logo) já tocou. */
  booted: boolean
  /** Telas abertas; a primeira é a aba. */
  stack: Route[]
  /** Como a tela da frente entrou: empilhada, voltando ou troca de aba. */
  motion: 'push' | 'pop' | 'tab'
  sheet: Sheet
  liked: string[]
  tickets: Ticket[]
  hires: Hire[]
  created: KomuneEvent[]
  chat: ChatMessage[]
  marketIntroSeen: boolean
  toast: { id: number; text: string } | null
  /** Contador para ids (mensagens, ingressos, eventos, avisos). */
  seq: number
}

export type KomuneAction =
  | { type: 'boot' }
  | { type: 'tab'; tab: Tab }
  | { type: 'push'; route: Route }
  | { type: 'back' }
  | { type: 'sheet'; sheet: Sheet }
  | { type: 'like'; id: string }
  | { type: 'buy'; ticket: Omit<Ticket, 'id'> }
  | { type: 'hire'; hire: Hire }
  | { type: 'create'; draft: EventDraft }
  | { type: 'ask'; text: string }
  | { type: 'answered'; id: number }
  | { type: 'toast'; text: string }
  | { type: 'toast-done'; id: number }
  | { type: 'intro-seen' }
  | { type: 'mission'; mission: Mission }

export const initialKomune = (): KomuneState => ({
  booted: false,
  stack: [{ name: 'home' }],
  motion: 'tab',
  sheet: null,
  liked: [],
  tickets: [],
  hires: [],
  created: [],
  chat: [],
  marketIntroSeen: false,
  toast: null,
  seq: 0,
})

/** Troca de aba: a pilha volta para a raiz da aba. O Marketplace se apresenta na primeira visita. */
function openTab(state: KomuneState, tab: Tab): KomuneState {
  const intro = tab === 'market' && !state.marketIntroSeen
  return { ...state, booted: true, stack: [{ name: tab }], motion: 'tab', sheet: intro ? { name: 'market-intro' } : null }
}

function createEvent(state: KomuneState, draft: EventDraft): KomuneEvent {
  const day = CREATE_DAYS.find((item) => item.id === draft.day) ?? CREATE_DAYS[0]
  const title = draft.title.trim()
  return {
    id: `meu-${state.seq + 1}`,
    title,
    category: draft.category,
    date: day.date,
    short: day.short,
    day: day.day,
    time: '20h',
    place: 'Local a confirmar',
    city: 'Natal, RN',
    likes: 0,
    art: CATEGORY_ART[draft.category],
    poster: title.split(/\s+/)[0] ?? title,
    organizer: draft.organizer,
    about: 'Evento publicado agora, nesta demonstração.',
    tickets: [{ id: 'geral', label: draft.price > 0 ? 'Ingresso' : 'Entrada gratuita', price: draft.price }],
    mine: true,
  }
}

export function komuneReducer(state: KomuneState, action: KomuneAction): KomuneState {
  switch (action.type) {
    case 'boot':
      return { ...state, booted: true }
    case 'tab':
      return openTab(state, action.tab)
    case 'push':
      return { ...state, booted: true, stack: [...state.stack, action.route], motion: 'push', sheet: null }
    case 'back':
      return state.stack.length > 1 ? { ...state, stack: state.stack.slice(0, -1), motion: 'pop' } : state
    case 'sheet':
      return { ...state, booted: true, sheet: action.sheet }
    case 'like': {
      const liked = state.liked.includes(action.id)
        ? state.liked.filter((id) => id !== action.id)
        : [...state.liked, action.id]
      return { ...state, liked }
    }
    case 'buy':
      return { ...state, seq: state.seq + 1, tickets: [...state.tickets, { ...action.ticket, id: `ing-${state.seq + 1}` }] }
    case 'hire':
      return { ...state, hires: [...state.hires.filter((item) => item.supplierId !== action.hire.supplierId), action.hire] }
    case 'create': {
      const event = createEvent(state, action.draft)
      return { ...state, seq: state.seq + 1, created: [event, ...state.created] }
    }
    case 'ask': {
      const text = action.text.trim()
      if (!text || state.chat.some((message) => message.pending)) return state
      const answer = matchAnswer(text)
      const mine: ChatMessage = { id: state.seq + 1, from: 'me', text }
      const reply: ChatMessage = {
        id: state.seq + 2,
        from: 'ai',
        text: answer?.text ?? AI_FALLBACK,
        answerId: answer?.id,
        pending: true,
      }
      return { ...state, seq: state.seq + 2, chat: [...state.chat, mine, reply] }
    }
    case 'answered':
      return {
        ...state,
        chat: state.chat.map((message) => (message.id === action.id ? { ...message, pending: false } : message)),
      }
    case 'toast':
      return { ...state, seq: state.seq + 1, toast: { id: state.seq + 1, text: action.text } }
    case 'toast-done':
      return state.toast?.id === action.id ? { ...state, toast: null } : state
    case 'intro-seen':
      return { ...state, marketIntroSeen: true, sheet: null }
    case 'mission':
      return startMission(state, action.mission)
  }
}

/** Atalhos da lista ao lado do celular: levam ao começo de cada fluxo. */
function startMission(state: KomuneState, mission: Mission): KomuneState {
  switch (mission) {
    case 'buy':
      return { ...state, booted: true, stack: [{ name: 'home' }, { name: 'event', id: EVENTS[0].id }], motion: 'push', sheet: null }
    case 'hire':
      return openTab(state, 'market')
    case 'ai':
      return openTab(state, 'ai')
    case 'create':
      return { ...openTab(state, 'home'), sheet: { name: 'create' } }
  }
}

/** Fluxos que o visitante já completou. */
export function missionsDone(state: KomuneState): Record<Mission, boolean> {
  return {
    buy: state.tickets.length > 0,
    hire: state.hires.length > 0,
    ai: state.chat.some((message) => message.from === 'ai' && !message.pending),
    create: state.created.length > 0,
  }
}

/** Todos os eventos: os publicados na demonstração primeiro. */
export const allEvents = (state: KomuneState) => [...state.created, ...EVENTS]

export const eventById = (state: KomuneState, id: string) => allEvents(state).find((event) => event.id === id)

/** A tela da frente. */
export const currentRoute = (state: KomuneState) => state.stack[state.stack.length - 1]

/** A aba acesa na barra de baixo. */
export const currentTab = (state: KomuneState) => state.stack[0].name as Tab
