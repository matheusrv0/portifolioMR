import { useState } from 'react'
import { About } from './About'
import { CaseView } from './CaseView'
import { Closing } from './Closing'
import { EXAMPLE_CONTENT, NAV_LINKS, type PortfolioContent, type SectionId } from './data'
import { Hero } from './Hero'
import { ProjectsDivider } from './ProjectsDivider'
import { ProjectsGrid } from './ProjectsGrid'
import { SiteNav } from './SiteNav'
import { StackSection } from './StackSection'

export interface PortfolioTemplateProps {
  /** Conteúdo da página. Padrão: o conteúdo de exemplo (usado no showcase). */
  content?: PortfolioContent
  /** `static` para embutir a navegação no showcase sem prender no topo da janela. */
  navPosition?: 'fixed' | 'static'
  /**
   * Embutido em outra página (showcase): troca `<main>` e `<footer>` por `<div>`, para não repetir
   * as regiões da página que o contém. Como página própria, o `<main>` tem `id="conteudo"`.
   */
  embedded?: boolean
}

type View = { kind: 'home' } | { kind: 'case'; id: string }

const prefersReducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

/**
 * Página única: Home → Sobre → Stack → Projetos → Case → Contato. Composição de referência do
 * sistema; o site real passa o próprio `content`.
 */
export function PortfolioTemplate({ content = EXAMPLE_CONTENT, navPosition = 'fixed', embedded = false }: PortfolioTemplateProps) {
  const [view, setView] = useState<View>({ kind: 'home' })
  const [active, setActive] = useState<SectionId>('home')
  const Main = embedded ? 'div' : 'main'
  const Footer = embedded ? 'div' : 'footer'
  const mainProps = embedded ? {} : { id: 'conteudo', tabIndex: -1, className: 'outline-none' }

  const nav = (id: SectionId) => {
    setView({ kind: 'home' })
    setActive(id)
    window.setTimeout(() => {
      const element = document.getElementById(id)
      window.scrollTo({
        top: element ? element.getBoundingClientRect().top + window.scrollY : 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      })
    }, 30)
  }

  // Seção Stack só existe se algum dos seus blocos tiver conteúdo; sem ela, o menu também não a mostra.
  const hasStack = [content.experience, content.stack, content.specialties, content.education].some((list) => list.length > 0)
  const links = hasStack ? NAV_LINKS : NAV_LINKS.filter(([id]) => id !== 'stack')
  const header = (
    <SiteNav
      onNav={nav}
      links={links}
      active={view.kind === 'case' ? 'projetos' : active}
      brand={content.role}
      position={navPosition}
    />
  )
  const footer = (
    <Footer>
      <Closing content={content} />
    </Footer>
  )

  if (view.kind === 'case') {
    return (
      <>
        {header}
        <Main {...mainProps}>
          <CaseView id={view.id} projects={content.projects} onBack={() => nav('projetos')} />
        </Main>
        {footer}
      </>
    )
  }

  return (
    <>
      {header}
      <Main {...mainProps}>
        <Hero content={content} />
        <About content={content} />
        {hasStack ? <StackSection content={content} /> : null}
        <ProjectsDivider label={content.projectsLabel} />
        <ProjectsGrid
          content={content}
          onOpen={(id) => {
            setView({ kind: 'case', id })
            window.scrollTo(0, 0)
          }}
        />
      </Main>
      {footer}
    </>
  )
}
