import { PortfolioTemplate, ThemeToggle } from '@ds'
import { ActionsSection } from './showcase/ActionsSection'
import { BrandSection } from './showcase/BrandSection'
import { FoundationsSection } from './showcase/FoundationsSection'
import { ShowcaseSection } from './showcase/ShowcaseSection'
import { SurfacesSection } from './showcase/SurfacesSection'

const TOC = [
  ['cores', 'Cores'],
  ['tipografia', 'Tipografia'],
  ['espaco', 'Espaço'],
  ['movimento', 'Movimento'],
  ['chaos', 'Chãos'],
  ['button', 'Button'],
  ['tag', 'Tag'],
  ['icon', 'Icon'],
  ['display-heading', 'DisplayHeading'],
  ['glow-background', 'GlowBackground'],
  ['selection-frame', 'SelectionFrame'],
  ['sticker', 'Sticker'],
  ['card', 'Card'],
  ['folder-tab', 'FolderTab'],
  ['info-list', 'InfoList'],
  ['profile-card', 'ProfileCard'],
  ['project-card', 'ProjectCard'],
  ['template', 'Template'],
] as const

/** Rota /design-system: a biblioteca inteira, todos os estados, nos dois temas. */
export function DesignSystemPage() {
  return (
    <div className="min-h-screen bg-page font-sans text-fg-body">
      <header className="mx-auto flex max-w-content flex-col gap-5 pt-9 pb-6 px-gutter">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <a href="/" className="text-small">
            ← Início
          </a>
          <ThemeToggle />
        </div>
        <h1 className="mr-display-grad m-0 pb-(--heading-pad-bottom) text-display font-semibold leading-tight tracking-display">Design system</h1>
        <p className="m-0 max-w-(--tpl-closing-text-w) text-body text-fg-body">
          Matheus Rondon — tokens, 12 componentes e o template do portfólio. Fonte da verdade dos tokens: DESIGN.md.
        </p>
        <nav aria-label="Índice" className="flex flex-wrap gap-2">
          {TOC.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="rounded-pill bg-card-raised py-1 px-3 text-caption text-fg-body no-underline">
              {label}
            </a>
          ))}
        </nav>
      </header>
      <main className="mx-auto flex max-w-content flex-col px-gutter pb-10">
        <FoundationsSection />
        <ActionsSection />
        <BrandSection />
        <SurfacesSection />
        <ShowcaseSection id="template" title="Template: portfólio" description="Composição completa (Home → Sobre → Stack → Projetos → Case → Contato), com a navegação estática.">
          <div className="overflow-hidden rounded-lg inset-ring inset-ring-border-subtle">
            <PortfolioTemplate navPosition="static" embedded />
          </div>
        </ShowcaseSection>
      </main>
    </div>
  )
}
