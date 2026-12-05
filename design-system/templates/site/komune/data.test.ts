import { describe, expect, it } from 'vitest'
import { AI_ANSWERS, discoverEvents, EVENTS, matchAnswer, planTotal, plain, SUPPLIERS } from './data'

describe('conteúdo da demonstração do Komune', () => {
  it('não usa nome de marca real: os parceiros são Fornecedor N e Produtor N', () => {
    for (const supplier of SUPPLIERS) expect(supplier.name).toMatch(/^(Fornecedor|Produtor) \d$/)
    for (const event of EVENTS) expect(event.organizer).toMatch(/^(Fornecedor|Produtor) \d$/)
  })

  it('a IA reconhece o tema pela sugestão exata e por palavras soltas, sem acento', () => {
    expect(matchAnswer('Quero fazer uma festa de aniversário')?.id).toBe('aniversario')
    expect(matchAnswer('CHURRASCO pra galera')?.id).toBe('churrasco')
    expect(matchAnswer('como entra na portaria?')?.id).toBe('portaria')
    expect(matchAnswer('o que tem no sábado')?.id).toBe('fim-de-semana')
    expect(matchAnswer('qual a capital da França')).toBeUndefined()
  })

  it('os planos da IA somam os itens e apontam para fornecedores que existem', () => {
    for (const answer of AI_ANSWERS) {
      for (const item of answer.plan ?? []) expect(SUPPLIERS.some((supplier) => supplier.id === item.supplierId)).toBe(true)
      for (const id of answer.events ?? []) expect(EVENTS.some((event) => event.id === id)).toBe(true)
    }
    expect(planTotal([{ label: 'a', supplierId: 'f1', detail: '', amount: 10 }, { label: 'b', supplierId: 'f2', detail: '', amount: 5 }])).toBe(15)
  })

  it('Descobrir busca no título e na cidade, filtra por tipo e ordena', () => {
    expect(plain('  Mossoró ')).toBe('mossoro')
    expect(discoverEvents(EVENTS, { query: 'mossoro' }).map((event) => event.id)).toEqual(['feira'])
    expect(discoverEvents(EVENTS, { category: 'Esporte' }).map((event) => event.id)).toEqual(['corrida'])
    expect(discoverEvents(EVENTS, { query: 'xyz' })).toEqual([])

    const byDate = discoverEvents(EVENTS, { sort: 'date' })
    expect(byDate.map((event) => event.day)).toEqual([...byDate.map((event) => event.day)].sort((a, b) => a - b))

    const byLikes = discoverEvents(EVENTS, {})
    expect(byLikes.map((event) => event.likes)).toEqual([...byLikes.map((event) => event.likes)].sort((a, b) => b - a))
  })
})
