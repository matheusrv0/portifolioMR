import type { ReactNode } from 'react'
import { Icon } from '../../components/actions/Icon'
import { GlowBackground } from '../../components/brand/GlowBackground'
import { Card } from '../../components/surfaces/Card'
import { FolderTab } from '../../components/surfaces/FolderTab'
import { InfoList } from '../../components/surfaces/InfoList'
import { ProjectCard } from '../../components/surfaces/ProjectCard'
import { cn } from '../../lib/utils'
import { EXAMPLE_CONTENT, type PortfolioContent } from './data'

/** Pilha de cards inclinados: inclinação e posição de cada um (composição do dump). */
const PILE = [
  { tilt: -8, left: '22%', top: 'var(--space-0)' },
  { tilt: 10, left: '40%', top: 'var(--tpl-pile-top-2)' },
  { tilt: -14, left: '6%', top: 'var(--tpl-pile-top-3)' },
] as const

function Block({ label, icon, children }: { label: string; icon?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-col gap-(--tpl-block-gap)">
      <FolderTab icon={icon}>{label}</FolderTab>
      <Card tone="light" padding="var(--tpl-stack-card-pad)" radius="var(--tpl-stack-card-radius)">
        {children}
      </Card>
    </div>
  )
}

export interface StackSectionProps {
  content?: Pick<PortfolioContent, 'experience' | 'stack' | 'specialties' | 'education' | 'projects'>
}

/**
 * Seção "Stack" no chão claro: experiência, ferramentas, especialidades, formação + pilha com os
 * primeiros projetos. Blocos sem conteúdo (e a pilha, sem projetos) não aparecem.
 */
export function StackSection({ content = EXAMPLE_CONTENT }: StackSectionProps) {
  const { experience, stack, specialties, education, projects } = content
  const pile = projects.slice(0, PILE.length)

  return (
    <GlowBackground light grain={false}>
      <section
        id="stack"
        className={cn(
          'mx-auto box-border grid max-w-content items-center gap-8 py-10 px-gutter',
          pile.length > 0 && 'grid-cols-[repeat(auto-fit,minmax(min(100%,var(--tpl-stack-col)),1fr))]',
        )}
      >
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,var(--tpl-stack-block)),1fr))] items-start gap-x-(--tpl-stack-gap-x) gap-y-8">
          {experience.length > 0 ? (
            <Block label="Experiência">
              <InfoList items={experience} />
            </Block>
          ) : null}
          {stack.length > 0 ? (
            <Block label="Stack">
              <InfoList
                items={stack.map(({ label, meta }) => ({
                  label,
                  meta,
                  icon: (
                    <span
                      aria-hidden="true"
                      className="grid size-(--tpl-logo-size) shrink-0 place-items-center rounded-sm bg-ink-800 font-mono text-(length:--fs-logo) font-medium text-cream-100"
                    >
                      {label.slice(0, 2)}
                    </span>
                  ),
                }))}
              />
            </Block>
          ) : null}
          {specialties.length > 0 ? (
            <Block label="Especialidades" icon={<Icon name="heart" size={16} />}>
              <InfoList className="gap-y-(--tpl-specialties-gap)" items={specialties} />
            </Block>
          ) : null}
          {education.length > 0 ? (
            <Block label="Formação">
              <div className="flex flex-col gap-3">
                {education.map((item) => (
                  <div key={item.label} className="text-ui-lg font-medium leading-(--lh-formation) text-fg-on-light">
                    {item.label}
                    {item.meta ? <span className="text-label font-light"> — {item.meta}</span> : null}
                  </div>
                ))}
              </div>
            </Block>
          ) : null}
        </div>
        {pile.length > 0 ? (
          <div className="relative min-h-(--tpl-pile-height) max-sm:hidden">
            {pile.map((project, index) => (
              <ProjectCard
                key={project.id}
                title={project.name}
                image={project.images?.find((image) => image.src)?.src}
                tilt={PILE[index].tilt}
                className="absolute w-[58%] shadow-card"
                style={{ left: PILE[index].left, top: PILE[index].top }}
              />
            ))}
          </div>
        ) : null}
      </section>
    </GlowBackground>
  )
}
