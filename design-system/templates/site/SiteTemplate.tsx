import { useCallback, useEffect, useRef, useState } from 'react'
import { Icon } from '../../components/actions/Icon'
import { AboutSection } from './AboutSection'
import { CaseDialog } from './CaseDialog'
import { ContactSection } from './ContactSection'
import type { SiteContent } from './content'
import { CursorRing } from './CursorRing'
import { HeroSection } from './HeroSection'
import { setCursorLabel, useSmoothScroll } from './motion/frame'
import { ScrollProgress } from './ScrollProgress'
import { ServicesSection } from './ServicesSection'
import { SiteBand } from './SiteBand'
import { SiteHeader, type SiteSection } from './SiteHeader'
import { SitesSection } from './SitesSection'
import { SystemsSection } from './SystemsSection'
import './site.css'

export interface SiteTemplateProps {
  content: SiteContent
}

/**
 * O site do portfólio (SPEC `portfolio-site`, com o protótipo v2 de 2026-12-04): Início, Sobre, a faixa
 * de palavras, Sites, Aplicativo (sistemas), Melhoria de sites e Contato, com seções de tela inteira
 * ligadas à rolagem e a página do projeto por cima. Lista vazia = a seção e o item do menu somem.
 */
export function SiteTemplate({ content }: SiteTemplateProps) {
  const [caseState, setCaseState] = useState({ open: false, index: 0 })
  const pageRef = useRef<HTMLDivElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  /** Seção dos sistemas: com sites antes, ela continua a pilha deles (o app sobe por cima do último site). */
  const systemsRef = useRef<HTMLElement>(null)
  // A roda do mouse desliza em vez de saltar (S-24).
  useSmoothScroll()

  const hasProjects = content.projects.length > 0
  const hasSystems = content.systems.length > 0
  const hasServices = content.services.items.length > 0
  const sections: SiteSection[] = [
    { id: 'home', label: 'Início' },
    { id: 'sobre', label: 'Sobre' },
    ...(hasProjects ? [{ id: 'projetos', label: 'Projetos' }] : []),
    ...(hasSystems ? [{ id: 'sistemas', label: content.systemsTitle }] : []),
    ...(hasServices ? [{ id: 'melhoria', label: content.services.label }] : []),
    { id: 'contato', label: 'Contato' },
  ]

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
          <AboutSection content={content} />
          {content.band.length > 0 ? <SiteBand words={content.band} /> : null}
          {hasProjects ? (
            <SitesSection projects={content.projects} onOpen={openCase} next={hasSystems ? systemsRef : undefined} />
          ) : null}
          {hasSystems ? (
            <SystemsSection
              title={content.systemsTitle}
              systems={content.systems}
              owner={{ name: content.name, photo: content.photo }}
              continues={hasProjects}
              sectionRef={systemsRef}
            />
          ) : null}
          {hasServices ? <ServicesSection services={content.services} /> : null}
          <ContactSection content={content} />
        </main>
        <footer className="site-footer">
          <span>{content.footer.copyright}</span>
          <a href="#home">
            Voltar ao topo <Icon name="arrow-up" size={16} />
          </a>
        </footer>
      </div>
      {hasProjects ? (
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
