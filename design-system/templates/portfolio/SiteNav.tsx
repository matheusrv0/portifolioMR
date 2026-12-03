import { cn } from '../../lib/utils'
import { NAV_LINKS, type SectionId } from './data'

export interface SiteNavProps {
  active: SectionId
  onNav: (id: SectionId) => void
  /** Itens do menu. Padrão: todas as seções. */
  links?: ReadonlyArray<(typeof NAV_LINKS)[number]>
  /** Texto do botão da marca, à esquerda (some no celular para o menu caber). */
  brand?: string
  /** `fixed` (padrão, no site) ou `static` (para mostrar dentro do showcase). */
  position?: 'fixed' | 'static'
}

/** Navegação em pílula de vidro: marca à esquerda, seções à direita. */
export function SiteNav({ active, onNav, links = NAV_LINKS, brand = 'Web Developer', position = 'fixed' }: SiteNavProps) {
  return (
    <header
      className={cn(
        'pointer-events-none z-50 flex items-center justify-center gap-5 py-(--nav-pad-y) px-gutter font-sans sm:justify-between',
        position === 'fixed' ? 'fixed inset-x-0 top-0' : 'relative',
      )}
    >
      <button
        type="button"
        onClick={() => onNav('home')}
        className="pointer-events-auto cursor-pointer rounded-pill border-0 bg-nav-glass py-(--nav-item-pad-y) px-(--nav-item-pad-x) font-sans text-body tracking-ui text-cream-100 backdrop-blur-glass ds-focus:outline-2 ds-focus:outline-selection max-sm:hidden"
      >
        {brand}
      </button>
      <nav
        aria-label="Seções"
        className="pointer-events-auto flex gap-1 rounded-pill bg-nav-glass p-(--nav-pad) inset-ring inset-ring-white-alpha-08 backdrop-blur-glass"
      >
        {links.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-current={active === id ? 'true' : undefined}
            onClick={() => onNav(id)}
            className={cn(
              'cursor-pointer rounded-pill border-0 py-(--nav-item-pad-y) px-(--nav-item-pad-x-sm) font-sans text-label transition-colors duration-(--dur-fast) ds-focus:outline-2 ds-focus:outline-selection sm:px-(--nav-item-pad-x)',
              active === id ? 'bg-sand-300 text-fg-on-pill' : 'bg-transparent text-cream-100 ds-hover:bg-white-alpha-08',
            )}
          >
            {label}
          </button>
        ))}
      </nav>
    </header>
  )
}
