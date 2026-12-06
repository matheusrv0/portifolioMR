import { useRef, useState, type RefObject } from 'react'
import type { SiteProject } from './content'
import { boxOf, setStyle, useFrame } from './motion/frame'
import { currentChapter } from './motion/math'

export interface ProjectRailProps {
  projects: SiteProject[]
  /** Elemento com os capítulos, um filho por projeto. */
  stack: RefObject<HTMLDivElement | null>
  /** O que continua a pilha depois dos sites: com ele no meio da tela, o trilho some. */
  after?: RefObject<HTMLElement | null>
  /** Rola até o capítulo do projeto (S-06). */
  onJump: (index: number) => void
}

const pad = (value: number) => String(value).padStart(2, '0')

/**
 * Trilho na lateral direita enquanto os capítulos ocupam a tela: uma barra por projeto (a atual mais
 * alta) e o contador. Atalho só para o mouse; o teclado usa o índice no topo da seção. Some no celular.
 */
export function ProjectRail({ projects, stack, after, onJump }: ProjectRailProps) {
  const [current, setCurrent] = useState(0)
  const rail = useRef<HTMLDivElement>(null)

  // Sem `target`: precisa rodar também longe da seção, para sumir quando a página pula para outra.
  useFrame(({ viewport, scrollY }) => {
    const list = stack.current
    const node = rail.current
    if (!list || !node) return
    const box = boxOf(list)
    const middle = viewport * 0.5
    const covered = after?.current ? boxOf(after.current).top - scrollY < middle : false
    const inside = box.top - scrollY < middle && box.top + box.height - scrollY > middle && !covered
    setStyle(node, 'opacity', inside ? '1' : '0')
    setStyle(node, 'pointerEvents', inside ? 'auto' : 'none')
    if (!inside) return
    const tops = Array.from(list.children, (chapter) => boxOf(chapter).top - scrollY)
    const next = Math.max(0, currentChapter(tops, viewport))
    if (next !== current) setCurrent(next)
  })

  return (
    <div ref={rail} className="site-rail" aria-hidden="true">
      {projects.map((project, index) => (
        <button
          key={`${index}-${project.name}`}
          type="button"
          className="site-rail-bar"
          tabIndex={-1}
          data-current={index === current || undefined}
          onClick={() => onJump(index)}
        >
          <span />
        </button>
      ))}
      <span className="site-rail-count">
        {pad(current + 1)} / {pad(projects.length)}
      </span>
    </div>
  )
}
