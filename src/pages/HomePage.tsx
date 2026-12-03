import { SiteTemplate } from '@ds'
import { SITE } from '../content/site'

/** O portfólio: o template do site com o conteúdo de `src/content/site.ts`. */
export function HomePage() {
  return <SiteTemplate content={SITE} />
}
