import type { ReactNode } from 'react'
import { Icon } from '../../components/actions/Icon'
import { GlowBackground } from '../../components/brand/GlowBackground'
import { Card } from '../../components/surfaces/Card'
import { FolderTab } from '../../components/surfaces/FolderTab'
import { InfoList } from '../../components/surfaces/InfoList'
import { ProjectCard } from '../../components/surfaces/ProjectCard'
import { PROJECTS } from './data'

const TOOLS = [
  ['Next.js', 'Avançado'],
  ['React', 'Avançado'],
  ['Figma', 'Intermediário'],
] as const

/** Pilha de cards inclinados: inclinação e posição de cada um (composição do dump). */
const PILE = [
  { tilt: -8, left: '22%', top: 'var(--space-0)' },
  { tilt: 10, left: '40%', top: 'var(--tpl-pile-top-2)' },
  { tilt: -14, left: '6%', top: 'var(--tpl-pile-top-3)' },
] as const

function Block({ label, icon, children }: { label: string; icon?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-(--tpl-block-gap)">
      <FolderTab icon={icon}>{label}</FolderTab>
      <Card tone="light" padding="var(--tpl-stack-card-pad)" radius="var(--tpl-stack-card-radius)">
        {children}
      </Card>
    </div>
  )
}

/** Seção "Stack" no chão claro: experiência, ferramentas, especialidades, formação + pilha de projetos. */
export function StackSection() {
  return (
    <GlowBackground light grain={false}>
      <section
        id="stack"
        className="mx-auto box-border grid max-w-content grid-cols-[repeat(auto-fit,minmax(min(100%,var(--tpl-stack-col)),1fr))] items-center gap-8 py-10 px-gutter"
      >
        <div className="grid grid-cols-[repeat(auto-fit,minmax(var(--tpl-stack-block),1fr))] items-start gap-x-(--tpl-stack-gap-x) gap-y-8">
          <Block label="Experiência">
            <InfoList
              items={[
                { label: 'Studio Norte', meta: '2022' },
                { label: 'Agência Pixel', meta: '2023 (Freelance)' },
                { label: 'Lume Digital', meta: '2024–2025' },
                { label: 'Freelance', meta: '2025–' },
              ]}
            />
          </Block>
          <Block label="Stack">
            <InfoList
              items={TOOLS.map(([label, meta]) => ({
                label,
                meta,
                icon: (
                  <span className="grid size-(--tpl-logo-size) place-items-center rounded-sm bg-ink-800 font-mono text-(length:--fs-logo) font-medium text-cream-100">
                    {label.slice(0, 2)}
                  </span>
                ),
              }))}
            />
          </Block>
          <Block label="Especialidades" icon={<Icon name="heart" size={16} />}>
            <InfoList
              className="gap-y-(--tpl-specialties-gap)"
              items={[
                { label: 'Front-end', level: 5 },
                { label: 'Landing Pages' },
                { label: 'E-commerce' },
                { label: 'Performance / SEO' },
                { label: 'UX/UI' },
              ]}
            />
          </Block>
          <Block label="Formação">
            <div className="text-ui-lg font-medium leading-(--lh-formation) text-fg-on-light">
              Ciência da Computação <span className="text-label font-light">— Cursando</span>
            </div>
          </Block>
        </div>
        <div className="relative min-h-(--tpl-pile-height)">
          {PROJECTS.slice(0, PILE.length).map((project, index) => (
            <ProjectCard
              key={project.id}
              title={project.name}
              tilt={PILE[index].tilt}
              className="absolute w-[58%] shadow-card"
              style={{ left: PILE[index].left, top: PILE[index].top }}
            />
          ))}
        </div>
      </section>
    </GlowBackground>
  )
}
