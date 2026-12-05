/*
 * Ponto único de importação do design system: `import { Button } from '@ds'`.
 * O lint bloqueia import de arquivos internos (`@ds/components/...`) fora desta pasta.
 */

// Ações
export { Button, type ButtonProps } from './components/actions/Button'
export { Icon, type IconProps } from './components/actions/Icon'
export { ICONS, type IconName } from './components/actions/icons'
export { Tag, type TagProps } from './components/actions/Tag'

// Marca
export { DisplayHeading, type DisplayHeadingProps } from './components/brand/DisplayHeading'
export { GlowBackground, type GlowBackgroundProps } from './components/brand/GlowBackground'
export { SelectionFrame, type SelectionFrameProps } from './components/brand/SelectionFrame'
export { Sticker, type StickerProps } from './components/brand/Sticker'

// Superfícies
export { Card, type CardProps } from './components/surfaces/Card'
export { FolderTab, type FolderTabProps } from './components/surfaces/FolderTab'
export { InfoList, type InfoListItem, type InfoListProps } from './components/surfaces/InfoList'
export { ProfileCard, type ProfileCardProps, type ProfileContact } from './components/surfaces/ProfileCard'
export { ProjectCard, type ProjectCardProps } from './components/surfaces/ProjectCard'

// Tema
export { ThemeProvider, type ThemeProviderProps } from './theme/ThemeProvider'
export { ThemeToggle } from './theme/ThemeToggle'
export { useTheme } from './theme/useTheme'
export type { ResolvedTheme, Theme } from './theme/context'

// Template do site (o portfólio publicado em /)
export { SiteTemplate, type SiteTemplateProps } from './templates/site/SiteTemplate'
export {
  aboutWords,
  contactRows,
  formatPhone,
  hostOf,
  logoSize,
  nameLines,
  statValue,
  type AboutWord,
  type ContactRow,
  type SiteClient,
  type SiteContent,
  type SiteProject,
  type SiteService,
  type SiteStat,
  type SiteSystem,
} from './templates/site/content'

// Template antigo (página completa + seções avulsas; segue no showcase /design-system)
export { PortfolioTemplate, type PortfolioTemplateProps } from './templates/portfolio/PortfolioTemplate'
export { About, type AboutProps } from './templates/portfolio/About'
export { CaseView, type CaseViewProps } from './templates/portfolio/CaseView'
export { Closing, type ClosingProps } from './templates/portfolio/Closing'
export { Hero, type HeroProps } from './templates/portfolio/Hero'
export { ProjectsDivider, type ProjectsDividerProps } from './templates/portfolio/ProjectsDivider'
export { ProjectsGrid, type ProjectsGridProps } from './templates/portfolio/ProjectsGrid'
export { SiteNav, type SiteNavProps } from './templates/portfolio/SiteNav'
export { StackSection, type StackSectionProps } from './templates/portfolio/StackSection'
export { contactLinks, type ContactLink } from './templates/portfolio/contacts'
export {
  CONTACTS,
  EXAMPLE_CONTENT,
  NAV_LINKS,
  PROJECTS,
  type PortfolioContacts,
  type PortfolioContent,
  type PortfolioImage,
  type PortfolioListItem,
  type PortfolioMetric,
  type PortfolioProject,
  type SectionId,
} from './templates/portfolio/data'

// Utilitários
export { cn, type PreviewState } from './lib/utils'
