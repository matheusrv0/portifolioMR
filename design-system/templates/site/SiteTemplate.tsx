import { useCallback, useEffect, useRef, useState } from 'react'
import { Icon } from '../../components/actions/Icon'
import { AboutSection } from './AboutSection'
import { CaseDialog } from './CaseDialog'
import { ContactSection } from './ContactSection'
import type { SiteContent } from './content'
import { CursorRing } from './CursorRing'
import { HeroSection } from './HeroSection'
import { setCursorLabel } from './motion/frame'
import { ScrollProgress } from './ScrollProgress'
import { SiteHeader, type SiteSection } from './SiteHeader'
import { SitesSection } from './SitesSection'
import { SystemsSection } from './SystemsSection'
import './site.css'

export interface SiteTemplateProps {
  content: SiteContent
}

const pad = (value: number) => String(value).padStart(2, '0')

/**
 * O site do portfólio (SPEC `portfolio-site`): Início, Sobre, Sites, Sistemas e aplicativos e
 * Contato, com seções de tela inteira ligadas à rolagem e a página do projeto por cima.
 * Sem projetos (ou sem sistemas), a seção e o item do menu somem.
 */
export function SiteTemplate({ content }: SiteTemplateProps) {
  const [caseState, setCaseState] = useState({ open: false, index: 0 })
  const pageRef = useRef<HTMLDivElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)

  const sections: SiteSection[] = [
    { id: 'home', label: 'Início' },
    { id: 'sobre', label: 'Sobre' },
    ...(content.projects.length > 0 ? [{ id: 'projetos', label: 'Projetos' }] : []),
    ...(content.systems.length > 0 ? [{ id: 'sistemas', label: 'Sistemas' }] : []),
    { id: 'contato', label: 'Contato' },
  ]
  const number = (id: string) => pad(sections.findIndex((section) => section.id === id) + 1)

  const openCase = useCallback((index: number) => {
    if (document.activeElement instanceof HTMLElement && document.activeElement !== document.body) {
      returnFocus.current = document.activeElement
    }
    setCursorLabel('')
    setCaseState({ open: true, index })
  }, [])

  const closeCase = useCallback(() => {
    setCaseState((state) => ({ ...state, open: false }))
    // O site sai do `inert` no próximo render; só então o foco pode voltar.
    window.setTimeout(() => returnFocus.current?.focus({ preventScroll: true }), 0)
  }, [])

  const nextCase = useCallback(() => {
    setCaseState((state) => ({ open: true, index: (state.index + 1) % content.projects.length }))
  }, [content.projects.length])

  // Com a página do projeto aberta, o site atrás não rola nem recebe foco (S-20).
  useEffect(() => {
    const page = pageRef.current
    if (caseState.open) page?.setAttribute('inert', '')
    else page?.removeAttribute('inert')
    document.documentElement.style.overflow = caseState.open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [caseState.open])

  return (
    <div className="site-root">
      <ScrollProgress />
      <CursorRing />
      <div ref={pageRef}>
        {/* Dentro da parte que fica `inert`: com a página do projeto aberta, o Tab não chega aqui (S-20). */}
        <a
          href="#conteudo"
          className="sr-only z-100 rounded-pill bg-pill py-3 px-5 font-sans text-label text-fg-on-pill no-underline focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Pular para o conteúdo
        </a>
        <SiteHeader sections={sections} />
        <main id="conteudo" tabIndex={-1}>
          <HeroSection content={content} />
          <AboutSection content={content} number={number('sobre')} />
          {content.projects.length > 0 ? (
            <SitesSection projects={content.projects} number={number('projetos')} onOpen={openCase} />
          ) : null}
          {content.systems.length > 0 ? <SystemsSection systems={content.systems} number={number('sistemas')} /> : null}
          <ContactSection content={content} number={number('contato')} />
        </main>
        <footer className="site-footer">
          <span>{content.footer.copyright}</span>
          <span>{content.tagline}</span>
          <a href="#home">
            Voltar ao topo <Icon name="arrow-up" size={16} />
          </a>
        </footer>
      </div>
      {content.projects.length > 0 ? (
        <CaseDialog
          projects={content.projects}
          index={caseState.index}
          open={caseState.open}
          onClose={closeCase}
          onNext={nextCase}
        />
      ) : null}
    </div>
  )
}
