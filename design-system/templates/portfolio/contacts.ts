import type { IconName } from '../../components/actions/icons'
import type { PortfolioContacts } from './data'

export interface ContactLink {
  kind: keyof PortfolioContacts
  /** Texto curto mostrado no crachá (ex.: "@usuario", "github.com/usuario"). */
  label: string
  /** Nome do botão no fechamento. */
  name: string
  href: string
  icon: IconName
  /** Rede social: abre em nova aba. */
  external: boolean
}

/** Ordem de exibição; contatos vazios (ou só com espaços) ficam de fora. */
export function contactLinks(contacts: PortfolioContacts): ContactLink[] {
  const links: ContactLink[] = []
  const email = contacts.email?.trim()
  const whatsapp = contacts.whatsapp?.replace(/\D/g, '')
  const github = contacts.github?.trim()
  const linkedin = contacts.linkedin?.trim()
  const instagram = contacts.instagram?.trim().replace(/^@/, '')

  if (email) {
    links.push({ kind: 'email', label: email, name: 'E-mail', href: `mailto:${email}`, icon: 'mail', external: false })
  }
  if (whatsapp) {
    links.push({
      kind: 'whatsapp',
      label: 'WhatsApp',
      name: 'WhatsApp',
      href: `https://wa.me/${whatsapp}`,
      icon: 'message-circle',
      external: true,
    })
  }
  if (github) {
    links.push({
      kind: 'github',
      label: `github.com/${github}`,
      name: 'GitHub',
      href: `https://github.com/${github}`,
      icon: 'github',
      external: true,
    })
  }
  if (linkedin) {
    links.push({
      kind: 'linkedin',
      label: `linkedin.com/in/${linkedin}`,
      name: 'LinkedIn',
      href: `https://www.linkedin.com/in/${linkedin}`,
      icon: 'linkedin',
      external: true,
    })
  }
  if (instagram) {
    links.push({
      kind: 'instagram',
      label: `@${instagram}`,
      name: 'Instagram',
      href: `https://www.instagram.com/${instagram}`,
      icon: 'instagram',
      external: true,
    })
  }
  return links
}

/** Atributos de link externo seguro. */
export function externalProps(external: boolean) {
  return external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}
