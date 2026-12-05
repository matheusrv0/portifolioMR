import { describe, expect, it } from 'vitest'
import { EVENTS } from './data'
import {
  allEvents,
  currentRoute,
  currentTab,
  initialKomune,
  komuneReducer,
  missionsDone,
  type KomuneAction,
  type KomuneState,
} from './state'

const run = (actions: KomuneAction[], state: KomuneState = initialKomune()) => actions.reduce(komuneReducer, state)

describe('estado da demonstração do Komune', () => {
  it('começa na aba Início, sem abertura tocada e sem nada feito', () => {
    const state = initialKomune()
    expect(state.booted).toBe(false)
    expect(currentTab(state)).toBe('home')
    expect(missionsDone(state)).toEqual({ buy: false, hire: false, ai: false, create: false })
  })

  it('empilha telas e volta uma por vez, sem passar da raiz', () => {
    const state = run([{ type: 'push', route: { name: 'discover' } }, { type: 'push', route: { name: 'event', id: 'verao' } }])
    expect(currentRoute(state)).toEqual({ name: 'event', id: 'verao' })
    expect(state.motion).toBe('push')

    const back = run([{ type: 'back' }], state)
    expect(currentRoute(back)).toEqual({ name: 'discover' })
    expect(back.motion).toBe('pop')

    const root = run([{ type: 'back' }, { type: 'back' }], back)
    expect(root.stack).toEqual([{ name: 'home' }])
  })

  it('troca de aba zera a pilha e acende a aba nova', () => {
    const state = run([{ type: 'push', route: { name: 'discover' } }, { type: 'tab', tab: 'ai' }])
    expect(state.stack).toEqual([{ name: 'ai' }])
    expect(currentTab(state)).toBe('ai')
    expect(state.motion).toBe('tab')
  })

  it('o Marketplace se apresenta só na primeira visita', () => {
    const first = run([{ type: 'tab', tab: 'market' }])
    expect(first.sheet).toEqual({ name: 'market-intro' })

    const seen = run([{ type: 'intro-seen' }, { type: 'tab', tab: 'home' }, { type: 'tab', tab: 'market' }], first)
    expect(seen.marketIntroSeen).toBe(true)
    expect(seen.sheet).toBeNull()
  })

  it('curtir de novo desfaz a curtida', () => {
    const liked = run([{ type: 'like', id: 'verao' }])
    expect(liked.liked).toEqual(['verao'])
    expect(run([{ type: 'like', id: 'verao' }], liked).liked).toEqual([])
  })

  it('comprar guarda o ingresso com id próprio e conta como fluxo feito', () => {
    const state = run([{ type: 'buy', ticket: { eventId: 'verao', typeId: 'pista', qty: 2, pay: 'pix', total: 80 } }])
    expect(state.tickets).toHaveLength(1)
    expect(state.tickets[0]).toMatchObject({ id: 'ing-1', eventId: 'verao', qty: 2, total: 80 })
    expect(missionsDone(state).buy).toBe(true)
  })

  it('contratar o mesmo fornecedor de novo troca a reserva, sem duplicar', () => {
    const state = run([
      { type: 'hire', hire: { supplierId: 'f1', packageId: 'a', qty: 40, total: 2196 } },
      { type: 'hire', hire: { supplierId: 'f1', packageId: 'b', qty: 50, total: 3995 } },
    ])
    expect(state.hires).toEqual([{ supplierId: 'f1', packageId: 'b', qty: 50, total: 3995 }])
    expect(missionsDone(state).hire).toBe(true)
  })

  it('publicar um evento põe ele à frente dos outros, marcado como do visitante', () => {
    const state = run([
      { type: 'create', draft: { title: '  Aniversário da Ana ', category: 'Festa', day: '20', price: 0, organizer: 'Visitante' } },
    ])
    const [event] = allEvents(state)
    expect(event).toMatchObject({ id: 'meu-1', title: 'Aniversário da Ana', category: 'Festa', mine: true })
    expect(event.tickets).toEqual([{ id: 'geral', label: 'Entrada gratuita', price: 0 }])
    expect(allEvents(state)).toHaveLength(EVENTS.length + 1)
    expect(missionsDone(state).create).toBe(true)
  })

  it('a pergunta à IA entra com a resposta "digitando", e só conta quando a resposta chega', () => {
    const asked = run([{ type: 'ask', text: 'Quero fazer uma festa de aniversário' }])
    expect(asked.chat.map((message) => message.from)).toEqual(['me', 'ai'])
    expect(asked.chat[1]).toMatchObject({ answerId: 'aniversario', pending: true })
    expect(missionsDone(asked).ai).toBe(false)

    const blocked = run([{ type: 'ask', text: 'outra pergunta' }], asked)
    expect(blocked.chat).toHaveLength(2)

    const answered = run([{ type: 'answered', id: asked.chat[1].id }], asked)
    expect(answered.chat[1].pending).toBe(false)
    expect(missionsDone(answered).ai).toBe(true)
  })

  it('pergunta vazia não entra na conversa', () => {
    expect(run([{ type: 'ask', text: '   ' }]).chat).toEqual([])
  })

  it('o aviso só some se for o aviso atual', () => {
    const first = run([{ type: 'toast', text: 'um' }])
    const second = run([{ type: 'toast', text: 'dois' }], first)
    expect(run([{ type: 'toast-done', id: first.toast?.id ?? -1 }], second).toast?.text).toBe('dois')
    expect(run([{ type: 'toast-done', id: second.toast?.id ?? -1 }], second).toast).toBeNull()
  })

  it('cada item da lista leva ao começo do seu fluxo', () => {
    const buy = run([{ type: 'mission', mission: 'buy' }])
    expect(currentRoute(buy)).toEqual({ name: 'event', id: EVENTS[0].id })
    expect(buy.booted).toBe(true)

    expect(currentTab(run([{ type: 'mission', mission: 'hire' }]))).toBe('market')
    expect(currentTab(run([{ type: 'mission', mission: 'ai' }]))).toBe('ai')

    const create = run([{ type: 'push', route: { name: 'tickets' } }, { type: 'mission', mission: 'create' }])
    expect(create.stack).toEqual([{ name: 'home' }])
    expect(create.sheet).toEqual({ name: 'create' })
  })
})
