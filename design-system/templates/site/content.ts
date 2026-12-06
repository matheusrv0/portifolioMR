import { contactLinks } from '../portfolio/contacts'
import type { PortfolioContacts } from '../portfolio/data'

/*
 * Formato do conteúdo do site (templates/site). O site real passa o próprio conteúdo
 * (`src/content/site.ts`); aqui ficam só os tipos e as regras de exibição.
 */

/**
 * Um número de destaque ("10 mil acessos"). Com `n`, ele conta de 0 até o valor quando aparece; com
 * `text`, aparece como está ("Único").
 */
export interface SiteStat {
  n?: number
  /** Antes do número, ex.: "+". */
  pre?: string
  /** Depois do número, ex.: " mil", " anos". */
  suf?: string
  /** Texto no lugar do número (não conta). */
  text?: string
  /** Legenda embaixo, ex.: "acessos em novembro de 2026". */
  label: string
}

export interface SiteProject {
  name: string
  /** Ex.: "Site institucional", "Loja online". */
  type: string
  year: string
  /** Etiqueta, ex.: "Em desenvolvimento". Vazio = sem etiqueta. */
  status?: string
  text: string
  /** Números de destaque. Vazio = sem a linha de números. */
  stats?: SiteStat[]
  /** Site no ar. Sem link = sem botão "Ver site no ar". */
  url?: string
  /** Endereço na moldura do navegador. Padrão: o domínio do `url`. */
  host?: string
  /** Print da tela inicial no computador (16:10), ex.: '/projetos/mcr-desktop.jpg'. */
  desktop?: string
  /** Print da tela no celular (390 × 844). */
  mobile?: string
}

export interface SiteSystem {
  /** `phone` = aplicativo (moldura de celular) · `browser` = sistema (moldura de navegador). */
  device: 'phone' | 'browser'
  name: string
  /** Rótulo acima do nome, ex.: "Aplicativo", "Sistema interno · 2026". */
  label: string
  /** Vazio = parágrafo escondido. */
  text?: string
  /** Números de destaque (o primeiro aparece ao lado do nome). */
  stats?: SiteStat[]
  /** Vídeo da tela (mp4/webm). Vazio = animação de demonstração. */
  video?: string
  /**
   * App clicável no lugar do vídeo (o visitante navega pelo app com dados de exemplo). Hoje só existe
   * o do Komune. Com `demo`, o `video` é ignorado e a barra de tempo vira a lista de fluxos.
   */
  demo?: 'komune'
  /** Título da tela de demonstração do navegador (enquanto não há vídeo). */
  demoTitle?: string
  /** Cor da demonstração no aparelho, enquanto não há vídeo (`green` = o verde do Komune). */
  panel: 'cobalt' | 'green'
}

/** Logo de cliente, numa cor só (a do texto). */
export interface SiteClient {
  /** Nome lido pelos leitores de tela. */
  name: string
  /** PNG com fundo transparente (só o desenho conta, a cor vem do tema). */
  logo: string
  /** Largura ÷ altura do desenho: logos compridas ficam mais baixas, para pesarem parecido. */
  ratio: number
}

export interface SiteService {
  title: string
  text: string
}

export interface SiteContent {
  /** Nome completo (faixa do Contato, textos alternativos). */
  name: string
  /** As duas linhas grandes do Início. Padrão: a primeira palavra do nome em cima, o resto embaixo. */
  heroLines?: [string, string]
  /** Foto (retrato, ~129 × 218). Vazio = silhueta neutra. */
  photo?: string
  about: {
    title: string
    /** Texto que acende palavra por palavra. Trechos entre *asteriscos* ficam na cor de acento. */
    text: string
    /** Logos na faixa "Clientes". Vazio = sem a faixa. */
    clients: SiteClient[]
  }
  /** Palavras da faixa entre o Sobre e os Sites (alternam cheia e vazada). Vazio = sem a faixa. */
  band: string[]
  projects: SiteProject[]
  /** Nome da seção dos sistemas no menu e no título, ex.: "Aplicativo". */
  systemsTitle: string
  systems: SiteSystem[]
  /**
   * Serviços para quem já tem site. `label` = item do menu; o título quebra depois da primeira palavra.
   * Sem itens = a seção some (e o item do menu também).
   */
  services: { label: string; title: string; text: string; items: SiteService[] }
  contacts: PortfolioContacts
  contact: { title: string; text: string }
  footer: { copyright: string }
}

/**
 * Valor de um número de destaque. `progress` (0–1) é o quanto ele já contou: 0 mostra "+0 mil",
 * 1 mostra o valor cheio. Texto no lugar do número não conta.
 */
export function statValue(stat: SiteStat, progress = 1) {
  if (stat.text !== undefined || stat.n === undefined) return stat.text ?? ''
  const shown = Math.round(stat.n * Math.min(1, Math.max(0, progress)))
  return `${stat.pre ?? ''}${shown}${stat.suf ?? ''}`
}

/**
 * Tamanho ótico de uma logo, em `em` da faixa: a altura cai com a proporção (h = 2,9 × r^−0,45), então
 * a logo quadrada fica alta e a comprida fica baixa, e as duas ocupam área parecida.
 */
export function logoSize(ratio: number) {
  const height = 2.9 * Math.pow(Math.max(0.1, ratio), -0.45)
  return { width: `${(height * ratio).toFixed(2)}em`, height: `${height.toFixed(2)}em` }
}

export interface AboutWord {
  word: string
  accent: boolean
}

/** Quebra o texto do Sobre em palavras, marcando as que estão entre *asteriscos*. */
export function aboutWords(text: string): AboutWord[] {
  const words: AboutWord[] = []
  let accent = false
  for (const raw of text.split(/\s+/).filter(Boolean)) {
    let word = raw
    if (word.startsWith('*')) {
      accent = true
      word = word.slice(1)
    }
    const closes = word.includes('*')
    word = word.replace('*', '')
    words.push({ word, accent })
    if (closes) accent = false
  }
  return words
}

/** Nome em duas linhas: primeira palavra em cima, o resto embaixo. */
export function nameLines(name: string): [string, string] {
  const [first = '', ...rest] = name.trim().split(/\s+/)
  return [first, rest.join(' ')]
}

/** Domínio para a moldura do navegador: `https://www.site.com/x` → `site.com`. */
export function hostOf(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, '')
  } catch {
    return url
  }
}

/** Telefone brasileiro com DDI: `5584912345678` → `+55 84 91234-5678`. */
export function formatPhone(digits: string) {
  const match = digits.match(/^(\d{2})(\d{2})(\d{4,5})(\d{4})$/)
  return match ? `+${match[1]} ${match[2]} ${match[3]}-${match[4]}` : `+${digits}`
}

export interface ContactRow {
  kind: keyof PortfolioContacts
  /** Nome da linha: "E-mail", "WhatsApp"… */
  name: string
  /** Valor ao lado: o endereço, o número ou o usuário. */
  value: string
  href: string
  /** Rede social: abre em nova aba. */
  external: boolean
}

/** Ordem das linhas no Contato (a do protótipo). */
const ROW_ORDER: (keyof PortfolioContacts)[] = ['email', 'whatsapp', 'linkedin', 'github', 'instagram']

/** Partículas que ficam minúsculas no meio do nome ("Ana da Silva"). */
const NAME_PARTICLES = new Set(['da', 'das', 'de', 'do', 'dos', 'e'])

/**
 * Nome legível a partir do endereço do LinkedIn: `matheus-rondon-160221201` → `Matheus Rondon`. Tira o
 * código que o LinkedIn põe no fim (com algum número) e começa cada palavra com maiúscula.
 */
export function linkedinName(slug: string) {
  return slug
    .replace(/-(?=[0-9a-f]*\d)[0-9a-f]{4,}$/i, '')
    .split('-')
    .filter(Boolean)
    .map((word, index) =>
      index > 0 && NAME_PARTICLES.has(word.toLowerCase()) ? word.toLowerCase() : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join(' ')
}

/** Valor ao lado do nome: o endereço, o número formatado, o usuário ou o nome no LinkedIn. */
function rowValue(kind: keyof PortfolioContacts, contacts: PortfolioContacts) {
  const raw = contacts[kind]?.trim() ?? ''
  if (kind === 'whatsapp') return formatPhone(raw.replace(/\D/g, ''))
  if (kind === 'instagram') return `@${raw.replace(/^@/, '')}`
  if (kind === 'linkedin') return linkedinName(raw)
  return raw
}

/**
 * Linhas do Contato. Os destinos e a regra de "vazio não aparece" vêm do `contactLinks()` do template
 * antigo (CA-06/07); aqui só muda a ordem e o valor mostrado (S-13).
 */
export function contactRows(contacts: PortfolioContacts): ContactRow[] {
  return contactLinks(contacts)
    .map((link) => ({
      kind: link.kind,
      name: link.name,
      value: rowValue(link.kind, contacts),
      href: link.href,
      external: link.external,
    }))
    .sort((a, b) => ROW_ORDER.indexOf(a.kind) - ROW_ORDER.indexOf(b.kind))
}
