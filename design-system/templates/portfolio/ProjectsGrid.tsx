import { useState } from 'react'
import { Button } from '../../components/actions/Button'
import { Tag } from '../../components/actions/Tag'
import { GlowBackground } from '../../components/brand/GlowBackground'
import { Card } from '../../components/surfaces/Card'
import { PROJECTS } from './data'

export interface ProjectsGridProps {
  onOpen: (id: string) => void
}

/** "Direcionamento de Projetos": filtro em pílulas (estado selecionado) + cards de texto. */
export function ProjectsGrid({ onOpen }: ProjectsGridProps) {
  const [filter, setFilter] = useState<string | null>(null)
  const list = PROJECTS.filter((project) => filter === null || project.id === filter)

  return (
    <GlowBackground preset="corner">
      <section className="mx-auto box-border flex max-w-content flex-col gap-(--tpl-grid-gap) pt-(--tpl-grid-pad-top) pb-10 px-gutter">
        <div className="flex flex-wrap items-center gap-(--tpl-filter-gap)">
          <div className="rounded-(--tpl-label-radius) bg-ink-600 p-(--tpl-label-pad) text-ui-lg tracking-ui text-cream-100">
            Direcionamento <b className="font-bold">de Projetos</b>
          </div>
          {PROJECTS.map((project) => (
            <Button
              key={project.id}
              selected={filter === project.id}
              onClick={() => setFilter(filter === project.id ? null : project.id)}
              className="min-w-(--tpl-filter-min-w)"
            >
              {project.name.split(' ')[0]}
            </Button>
          ))}
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,var(--tpl-grid-col)),1fr))] gap-(--tpl-grid-gutter)">
          {list.map((project) => (
            <Card key={project.id} padding="var(--tpl-project-card-pad)" className="flex flex-col gap-5">
              <div className="flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <Tag key={item} variant="code" size="sm">
                    {item}
                  </Tag>
                ))}
              </div>
              <p className="m-0 pr-(--tpl-text-pad-r) text-body leading-relaxed text-pretty text-fg-body">
                {project.text} <b className="font-semibold text-cream-100">{project.bold}</b>
              </p>
              <div className="self-end">
                <Button onClick={() => onOpen(project.id)} className="min-w-(--tpl-open-min-w)">
                  {project.name.split(' ')[0]}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </GlowBackground>
  )
}
