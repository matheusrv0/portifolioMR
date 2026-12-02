import { useState } from 'react'
import { About } from './About'
import { CaseView } from './CaseView'
import { Closing } from './Closing'
import type { SectionId } from './data'
import { Hero } from './Hero'
import { ProjectsDivider } from './ProjectsDivider'
import { ProjectsGrid } from './ProjectsGrid'
import { SiteNav } from './SiteNav'
import { StackSection } from './StackSection'

export interface PortfolioTemplateProps {
  /** `static` para embutir a navegação no showcase sem prender no topo da janela. */
  navPosition?: 'fixed' | 'static'
}

type View = { kind: 'home' } | { kind: 'case'; id: string }

/**
 * Página única: Home → Sobre → Stack → Projetos → Case → Contato. Composição de referência do sistema.
 */
export function PortfolioTemplate({ navPosition = 'fixed' }: PortfolioTemplateProps) {
  const [view, setView] = useState<View>({ kind: 'home' })
  const [active, setActive] = useState<SectionId>('home')

  const nav = (id: SectionId) => {
    setView({ kind: 'home' })
    setActive(id)
    window.setTimeout(() => {
      const element = document.getElementById(id)
      window.scrollTo({ top: element ? element.getBoundingClientRect().top + window.scrollY : 0, behavior: 'smooth' })
    }, 30)
  }

  if (view.kind === 'case') {
    return (
      <>
        <SiteNav onNav={nav} active="projetos" position={navPosition} />
        <CaseView id={view.id} onBack={() => nav('projetos')} />
        <Closing />
      </>
    )
  }

  return (
    <>
      <SiteNav onNav={nav} active={active} position={navPosition} />
      <Hero />
      <About />
      <StackSection />
      <ProjectsDivider />
      <ProjectsGrid
        onOpen={(id) => {
          setView({ kind: 'case', id })
          window.scrollTo(0, 0)
        }}
      />
      <Closing />
    </>
  )
}
