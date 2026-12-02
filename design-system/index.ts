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

// Templates (página completa + seções avulsas para compor outras páginas)
export { PortfolioTemplate, type PortfolioTemplateProps } from './templates/portfolio/PortfolioTemplate'
export { About } from './templates/portfolio/About'
export { CaseView, type CaseViewProps } from './templates/portfolio/CaseView'
export { Closing } from './templates/portfolio/Closing'
export { Hero } from './templates/portfolio/Hero'
export { ProjectsDivider, type ProjectsDividerProps } from './templates/portfolio/ProjectsDivider'
export { ProjectsGrid, type ProjectsGridProps } from './templates/portfolio/ProjectsGrid'
export { SiteNav, type SiteNavProps } from './templates/portfolio/SiteNav'
export { StackSection } from './templates/portfolio/StackSection'
export { CONTACTS, NAV_LINKS, PROJECTS, type PortfolioProject, type SectionId } from './templates/portfolio/data'

// Utilitários
export { cn, type PreviewState } from './lib/utils'
