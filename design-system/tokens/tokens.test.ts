/*
 * Paridade DESIGN.md ↔ CSS. O DESIGN.md é a fonte da verdade: se um valor divergir, este teste
 * falha e o CSS (ou o DESIGN.md, se a mudança foi intencional) precisa ser ajustado.
 */
/// <reference types="node" />
// @vitest-environment node
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { parse } from 'yaml'

// Lidos do disco: no Vitest, `import x from './a.css?raw'` chega vazio.
const read = (file: string) => readFileSync(new URL(file, import.meta.url), 'utf8')
const designMd = read('../../DESIGN.md')
const colorsCss = read('./colors.css')
const componentsCss = read('./components.css')
const spacingCss = read('./spacing.css')
const typographyCss = read('./typography.css')

type Scalar = string | number
type TokenGroup = Record<string, Scalar | Record<string, Scalar>>

interface DesignFrontMatter {
  colors: TokenGroup
  typography: Record<string, Record<string, Scalar>>
  rounded: Record<string, string>
  spacing: Record<string, string>
}

const frontMatter = designMd.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1]
if (!frontMatter) throw new Error('DESIGN.md sem front matter YAML.')
const design = parse(frontMatter) as DesignFrontMatter

/** Declarações `--nome: valor;` dos blocos cujo seletor passa no filtro. */
function declarations(css: string, selectorMatches: (selector: string) => boolean): Map<string, string> {
  const vars = new Map<string, string>()
  const withoutComments = css.replace(/\/\*[\s\S]*?\*\//g, '')
  for (const [, selector, body] of withoutComments.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (!selectorMatches(selector.trim())) continue
    for (const [, name, value] of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) vars.set(name, value.trim())
  }
  return vars
}

const allCss = [colorsCss, typographyCss, spacingCss, componentsCss].join('\n')
const rootVars = declarations(allCss, (selector) => selector.split(',').some((part) => part.trim() === ':root'))
const lightVars = declarations(colorsCss, (selector) => selector === '.light')

function resolveCss(value: string, scope: Map<string, string>, depth = 0): string {
  if (depth > 10) throw new Error(`Referência circular em ${value}`)
  return value.replace(/var\((--[\w-]+)\)/g, (_, name: string) => {
    const next = scope.get(name) ?? rootVars.get(name)
    if (next === undefined) throw new Error(`Variável CSS ${name} não existe.`)
    return resolveCss(next, scope, depth + 1)
  })
}

function resolveDesign(value: Scalar, depth = 0): string {
  if (depth > 10) throw new Error(`Referência circular em ${value}`)
  return String(value).replace(/\{colors\.([\w-]+)\}/g, (_, name: string) => {
    const next = design.colors[name]
    if (next === undefined || typeof next === 'object') throw new Error(`Cor {colors.${name}} não existe.`)
    return resolveDesign(next, depth + 1)
  })
}

/** Compara cores e medidas ignorando caixa, espaços e o zero antes do ponto (`0.5` = `.5`). */
const normalize = (value: string) => value.toLowerCase().replace(/\s+/g, '').replace(/(^|[^\d])0\./g, '$1.')

/** Valor máximo de um `clamp(min, fluido, max)` — o DESIGN.md guarda o máximo. */
const maxOf = (value: string) => value.match(/^clamp\([^,]+,[^,]+,\s*([^)]+)\)$/)?.[1].trim() ?? value

const flatColors = Object.entries(design.colors).filter(
  (entry): entry is [string, Scalar] => typeof entry[1] !== 'object' && entry[0] !== 'primary',
)
const lightColors = Object.entries(design.colors.light as Record<string, Scalar>)

describe('DESIGN.md ↔ tokens CSS', () => {
  it('primary é o cobalto de acento', () => {
    expect(resolveDesign(design.colors.primary as Scalar)).toBe(resolveCss('var(--accent)', rootVars))
  })

  it.each(flatColors)('cor %s', (name, value) => {
    const css = rootVars.get(`--${name}`)
    expect(css, `--${name} não existe no CSS`).toBeDefined()
    expect(normalize(resolveCss(css ?? '', rootVars))).toBe(normalize(resolveDesign(value)))
  })

  it.each(lightColors)('cor do tema claro %s', (name, value) => {
    const css = lightVars.get(`--${name}`)
    expect(css, `--${name} não existe no bloco .light`).toBeDefined()
    expect(normalize(resolveCss(css ?? '', lightVars))).toBe(normalize(resolveDesign(value)))
  })

  it('o bloco .light não tem variáveis fora do DESIGN.md', () => {
    expect([...lightVars.keys()].filter((name) => name !== '--color-scheme').sort()).toEqual(
      lightColors.map(([name]) => `--${name}`).sort(),
    )
  })

  const FONT_SIZE_VAR: Record<string, string> = { code: '--tag-fs-sm' }
  it.each(Object.entries(design.typography))('tipografia %s', (name, style) => {
    const variable = FONT_SIZE_VAR[name] ?? `--fs-${name}`
    const css = rootVars.get(variable)
    expect(css, `${variable} não existe no CSS`).toBeDefined()
    expect(normalize(maxOf(resolveCss(css ?? '', rootVars)))).toBe(normalize(String(style.fontSize)))
    const family = style.fontFamily === 'JetBrains Mono' ? '--font-mono' : '--font-sans'
    expect(rootVars.get(family)).toContain(`'${style.fontFamily}'`)
  })

  it.each(Object.entries(design.rounded))('raio %s', (name, value) => {
    expect(rootVars.get(`--radius-${name}`)).toBe(value)
  })

  it.each(Object.entries(design.spacing))('espaço %s', (name, value) => {
    const css = rootVars.get(`--${name}`)
    expect(css, `--${name} não existe no CSS`).toBeDefined()
    expect(normalize(maxOf(css ?? ''))).toBe(normalize(value))
  })

  it.each([
    ['button-pill', '--button-pad-y-md', '--button-pad-x-md'],
    ['button-sm', '--button-pad-y-sm', '--button-pad-x-sm'],
    ['button-lg', '--button-pad-y-lg', '--button-pad-x-lg'],
    ['tag-cobalt', '--tag-pad-y-md', '--tag-pad-x-md'],
    ['tag-code', '--tag-pad-y-sm', '--tag-pad-x-sm'],
    ['folder-tab-light', '--tab-pad-y', '--tab-pad-x'],
    ['selection-frame-label', '--frame-label-pad-y', '--frame-label-pad-x'],
  ])('padding do componente %s', (component, padY, padX) => {
    const components = parse(frontMatter ?? '').components as Record<string, Record<string, string>>
    const css = `${resolveCss(`var(${padY})`, rootVars)} ${resolveCss(`var(${padX})`, rootVars)}`
    expect(css).toBe(components[component].padding)
  })
})
