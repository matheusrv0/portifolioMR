import { useState, type KeyboardEvent, type MouseEvent } from 'react'
import { Icon } from '../../components/actions/Icon'
import { boxOf, useFrame } from './motion/frame'
import { ThemeSwitch } from './ThemeSwitch'

export interface SiteSection {
  id: string
  label: string
}

export interface SiteHeaderProps {
  /** Seções que existem na página, na ordem. */
  sections: SiteSection[]
}

/** Parte da janela, a partir do topo, em que uma seção passa a contar como "atual". */
const ACTIVE_LINE = 0.4

/** Cabeçalho fixo: menu (S-14), a marca MR e o interruptor de tema (S-15). */
export function SiteHeader({ sections }: SiteHeaderProps) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(sections[0]?.id ?? '')

  // A seção atual é a última cujo topo já passou da linha de 40% da janela.
  useFrame(({ viewport, scrollY }) => {
    let current = sections[0]?.id ?? ''
    for (const section of sections) {
      const element = document.getElementById(section.id)
      if (element && boxOf(element).top - scrollY <= viewport * ACTIVE_LINE) current = section.id
    }
    if (current !== active) setActive(current)
  })

  const go = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault()
    setOpen(false)
    const element = document.getElementById(id)
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    window.scrollTo({
      top: element ? element.getBoundingClientRect().top + window.scrollY : 0,
      behavior: reduced ? 'auto' : 'smooth',
    })
    setActive(id)
  }

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' && open) {
      event.stopPropagation()
      setOpen(false)
    }
  }

  return (
    <header className="site-header">
      <div className="site-header-menu" onKeyDown={onKeyDown}>
        <button
          type="button"
          className="site-icon-btn"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? 'x' : 'menu'} size={30} />
        </button>
        {open ? (
          <nav id="site-menu" className="site-menu" aria-label="Seções">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                aria-current={section.id === active ? 'true' : undefined}
                onClick={(event) => go(event, section.id)}
              >
                {section.label}
              </a>
            ))}
          </nav>
        ) : null}
      </div>
      <span className="site-mark" aria-hidden="true">
        MR
      </span>
      <ThemeSwitch />
    </header>
  )
}
