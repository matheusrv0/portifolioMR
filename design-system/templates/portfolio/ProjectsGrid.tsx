import { useState } from 'react'
import { Button } from '../../components/actions/Button'
import { Tag } from '../../components/actions/Tag'
import { GlowBackground } from '../../components/brand/GlowBackground'
import { Card } from '../../components/surfaces/Card'
import { EXAMPLE_CONTENT, type PortfolioContent } from './data'

export interface ProjectsGridProps {
  onOpen: (id: string) => void
  content?: Pick<PortfolioContent, 'projects' | 'projectsEmpty'>
}

const shortName = (name: string) => name.split(' ')[0]

/**
 * "Direcionamento de Projetos": filtro em pílulas (estado selecionado, a partir de 2 projetos) +
 * cards de texto. Sem projetos, mostra a mensagem de "em breve".
 */
export function ProjectsGrid({ onOpen, content = EXAMPLE_CONTENT }: ProjectsGridProps) {
  const { projects, projectsEmpty } = content
  const [filter, setFilter] = useState<string | null>(null)
  const list = projects.filter((project) => filter === null || project.id === filter)

  return (
    <GlowBackground preset="corner">
      <section className="mx-auto box-border flex max-w-content flex-col gap-(--tpl-grid-gap) pt-(--tpl-grid-pad-top) pb-10 px-gutter">
        <div className="flex flex-wrap items-center gap-(--tpl-filter-gap)">
          <div className="rounded-(--tpl-label-radius) bg-ink-600 p-(--tpl-label-pad) text-ui-lg tracking-ui text-cream-100">
            Direcionamento <b className="font-bold">de Projetos</b>
          </div>
          {projects.length > 1
            ? projects.map((project) => (
                <Button
                  key={project.id}
                  selected={filter === project.id}
                  onClick={() => setFilter(filter === project.id ? null : project.id)}
                  className="min-w-(--tpl-filter-min-w)"
                >
                  {shortName(project.name)}
                </Button>
              ))
            : null}
        </div>
        {projects.length === 0 ? (
          <Card padding="var(--tpl-project-card-pad)">
            <p data-empty="" className="m-0 text-body leading-relaxed text-pretty text-fg-body">{projectsEmpty}</p>
          </Card>
        ) : (
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,var(--tpl-grid-col)),1fr))] gap-(--tpl-grid-gutter)">
            {list.map((project) => (
              <Card key={project.id} padding="var(--tpl-project-card-pad)" className="flex min-w-0 flex-col gap-5">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <Tag key={item} variant="code" size="sm">
                      {item}
                    </Tag>
                  ))}
                </div>
                <p className="m-0 text-body leading-relaxed text-pretty break-words text-fg-body sm:pr-(--tpl-text-pad-r)">
                  {project.text}
                  {project.bold ? (
                    <>
                      {' '}
                      <b className="font-semibold text-cream-100">{project.bold}</b>
                    </>
                  ) : null}
                </p>
                <div className="self-end">
                  <Button
                    onClick={() => onOpen(project.id)}
                    aria-label={`Abrir ${project.name}`}
                    className="min-w-(--tpl-open-min-w)"
                  >
                    {shortName(project.name)}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>
    </GlowBackground>
  )
}
