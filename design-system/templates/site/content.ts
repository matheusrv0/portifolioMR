import { contactLinks } from '../portfolio/contacts'
import type { PortfolioContacts } from '../portfolio/data'

/*
 * Formato do conteúdo do site (templates/site). O site real passa o próprio conteúdo
 * (`src/content/site.ts`); aqui ficam só os tipos e as regras de exibição.
 */

export interface SiteProject {
  name: string
  /** Ex.: "Site institucional", "Loja online". */
  type: string
  year: string
  /** Etiqueta, ex.: "Em desenvolvimento". Vazio = sem etiqueta. */
  status?: string
  text: string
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
  /** Vídeo da tela (mp4/webm). Vazio = animação de demonstração. */
  video?: string
  /** Título grande em contorno ao fundo. Padrão: o nome. */
  ghost?: string
  /** Título da tela de demonstração do navegador (enquanto não há vídeo). */
  demoTitle?: string
  /** Cor do painel. */
  panel: 'cobalt' | 'green'
}

export interface SiteContent {
  /** Nome completo: a primeira palavra é a linha de cima do Início, o resto a de baixo. */
  name: string
  /** Frase do Início e do rodapé, ex.: "Sites, sistemas e aplicativos." */
  tagline: string
  /** Foto (retrato, ~129 × 218). Vazio = silhueta neutra. */
  photo?: string
  about: {
    title: string
    /** Texto que acende palavra por palavra. Trechos entre *asteriscos* ficam na cor de acento. */
    text: string
    facts: { label: string; value: string }[]
    /** Texto da faixa que corre no pé da seção. */
    marquee: string
  }
  projects: SiteProject[]
  systems: SiteSystem[]
  contacts: PortfolioContacts
  contact: { title: string; text: string }
  footer: { copyright: string }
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

/** Valor ao lado do nome: o endereço, o número formatado ou o usuário. */
function rowValue(kind: keyof PortfolioContacts, contacts: PortfolioContacts) {
  const raw = contacts[kind]?.trim() ?? ''
  if (kind === 'whatsapp') return formatPhone(raw.replace(/\D/g, ''))
  if (kind === 'instagram') return `@${raw.replace(/^@/, '')}`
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
