import { describe, expect, it } from 'vitest'
import { aboutWords, contactRows, formatPhone, hostOf, linkedinName, logoSize, nameLines, statValue } from './content'

describe('conteúdo do site', () => {
  it('aboutWords marca em acento só o que está entre asteriscos (S-04)', () => {
    const words = aboutWords('Formado em *Tecnologia da Informação.* Com *IA* integrada.')
    expect(words.map((w) => w.word)).toEqual(['Formado', 'em', 'Tecnologia', 'da', 'Informação.', 'Com', 'IA', 'integrada.'])
    expect(words.filter((w) => w.accent).map((w) => w.word)).toEqual(['Tecnologia', 'da', 'Informação.', 'IA'])
  })

  it('nameLines põe a primeira palavra em cima e o resto embaixo', () => {
    expect(nameLines('Matheus Rondon')).toEqual(['Matheus', 'Rondon'])
    expect(nameLines('Ana Maria Souza')).toEqual(['Ana', 'Maria Souza'])
    expect(nameLines('Prince')).toEqual(['Prince', ''])
  })

  it('hostOf tira protocolo, www e caminho', () => {
    expect(hostOf('https://www.mcrreceptivo.com.br/passeios')).toBe('mcrreceptivo.com.br')
    expect(hostOf('nao é url')).toBe('nao é url')
  })

  it('statValue conta de 0 até o número, com o que vem antes e depois; texto não conta', () => {
    const stat = { n: 40, pre: '+', suf: ' anos', label: 'no mercado' }
    expect(statValue(stat)).toBe('+40 anos')
    expect(statValue(stat, 0)).toBe('+0 anos')
    expect(statValue(stat, 0.5)).toBe('+20 anos')
    expect(statValue(stat, 3)).toBe('+40 anos')
    expect(statValue({ n: 2, label: 'unidades' }, 1)).toBe('2')
    expect(statValue({ text: 'Único', label: 'despachante' }, 0)).toBe('Único')
  })

  it('logoSize: logo quadrada fica alta, logo comprida fica baixa, com área parecida', () => {
    expect(logoSize(1)).toEqual({ width: '2.90em', height: '2.90em' })
    const long = logoSize(6.197)
    expect(parseFloat(long.height)).toBeLessThan(1.4)
    expect(parseFloat(long.width)).toBeGreaterThan(7)
    const area = (size: { width: string; height: string }) => parseFloat(size.width) * parseFloat(size.height)
    expect(area(long) / area(logoSize(1))).toBeLessThan(1.5)
  })

  it('formatPhone formata celular e fixo brasileiros', () => {
    expect(formatPhone('5584912345678')).toBe('+55 84 91234-5678')
    expect(formatPhone('558432123456')).toBe('+55 84 3212-3456')
    expect(formatPhone('123')).toBe('+123')
  })

  it('linkedinName mostra o nome, sem o código do fim do endereço', () => {
    expect(linkedinName('matheus-rondon-160221201')).toBe('Matheus Rondon')
    expect(linkedinName('ana-da-silva-8a7b6c5d')).toBe('Ana da Silva')
    expect(linkedinName('joaosouza')).toBe('Joaosouza')
  })

  it('S-13: contato vazio não vira linha; preenchido leva ao destino certo', () => {
    expect(contactRows({ email: ' ', github: '' })).toEqual([])
    const rows = contactRows({
      email: 'eu@exemplo.com',
      whatsapp: '(55) 84 91234-5678',
      linkedin: 'eu',
      github: 'matheusrv0',
      instagram: '@eu',
    })
    expect(rows.map((row) => [row.name, row.value, row.href, row.external])).toEqual([
      ['E-mail', 'eu@exemplo.com', 'mailto:eu@exemplo.com', false],
      ['WhatsApp', '+55 84 91234-5678', 'https://wa.me/5584912345678', true],
      ['LinkedIn', 'Eu', 'https://www.linkedin.com/in/eu', true],
      ['GitHub', 'matheusrv0', 'https://github.com/matheusrv0', true],
      ['Instagram', '@eu', 'https://www.instagram.com/eu', true],
    ])
  })
})
