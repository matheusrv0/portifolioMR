import { describe, expect, it } from 'vitest'
import { aboutWords, contactRows, formatPhone, hostOf, nameLines } from './content'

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

  it('formatPhone formata celular e fixo brasileiros', () => {
    expect(formatPhone('5584912345678')).toBe('+55 84 91234-5678')
    expect(formatPhone('558432123456')).toBe('+55 84 3212-3456')
    expect(formatPhone('123')).toBe('+123')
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
      ['LinkedIn', 'eu', 'https://www.linkedin.com/in/eu', true],
      ['GitHub', 'matheusrv0', 'https://github.com/matheusrv0', true],
      ['Instagram', '@eu', 'https://www.instagram.com/eu', true],
    ])
  })
})
