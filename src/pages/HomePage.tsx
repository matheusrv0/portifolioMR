import { PortfolioTemplate } from '@ds'
import { SITE } from '../content/site'

/** O portfólio: o template do design system com o conteúdo de `src/content/site.ts`. */
export function HomePage() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-100 rounded-pill bg-pill py-3 px-5 font-sans text-label text-fg-on-pill no-underline focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Pular para o conteúdo
      </a>
      <PortfolioTemplate content={SITE} />
    </>
  )
}
