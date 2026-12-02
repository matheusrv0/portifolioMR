/// <reference types="node" />
// @vitest-environment node
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { cn, THEME_MERGE_KEYS } from './utils'

// Lido do disco: no Vitest, `import x from './a.css?raw'` chega vazio.
const themeCss = readFileSync(new URL('../theme.css', import.meta.url), 'utf8')

/** Nomes que o `@theme` do theme.css declara para um namespace (`--text-hero` → `hero`). */
function themeNames(namespace: string, exclude?: RegExp): string[] {
  const pattern = new RegExp(`--${namespace}-([a-z0-9]+(?:-[a-z0-9]+)*)\\s*:`, 'g')
  const names = new Set<string>()
  for (const [, name] of themeCss.matchAll(pattern)) {
    if (exclude?.test(name)) continue
    names.add(name)
  }
  return [...names].sort()
}

describe('cn — merge de classes com o tema do DS', () => {
  it('mantém tamanho e cor de texto juntos', () => {
    expect(cn('text-hero', 'text-fg-display')).toBe('text-hero text-fg-display')
    expect(cn('text-caption text-placeholder')).toBe('text-caption text-placeholder')
  })

  it('mantém família e peso de fonte juntos', () => {
    expect(cn('font-sans font-regular')).toBe('font-sans font-regular')
  })

  it('resolve conflitos reais pela última classe', () => {
    expect(cn('text-hero', 'text-h1')).toBe('text-h1')
    expect(cn('p-5', 'p-3')).toBe('p-3')
    expect(cn('rounded-pill', 'rounded-lg')).toBe('rounded-lg')
    expect(cn('shadow-card', 'shadow-pill')).toBe('shadow-pill')
    expect(cn('bg-accent', 'bg-pill')).toBe('bg-pill')
  })

  it.each([
    ['text', 'text'],
    ['font', 'font'],
    ['font-weight', 'font-weight'],
    ['tracking', 'tracking'],
    ['leading', 'leading'],
    ['radius', 'radius'],
    ['shadow', 'shadow'],
    ['blur', 'blur'],
    ['ease', 'ease'],
    ['spacing', 'spacing'],
  ] as const)('conhece todos os nomes de --%s-* do theme.css', (namespace, key) => {
    const exclude = namespace === 'font' ? /^weight-/ : undefined
    const declared = themeNames(namespace, exclude)
    const known = [...THEME_MERGE_KEYS[key]].sort()
    expect(known).toEqual(declared)
  })
})
