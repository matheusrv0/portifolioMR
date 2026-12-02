import type { CSSProperties } from 'react'
import { Button } from '../../components/actions/Button'
import { Icon } from '../../components/actions/Icon'
import { Tag } from '../../components/actions/Tag'
import { DisplayHeading } from '../../components/brand/DisplayHeading'
import { GlowBackground } from '../../components/brand/GlowBackground'
import { cn } from '../../lib/utils'
import { PROJECTS } from './data'

export interface CaseViewProps {
  id: string
  onBack: () => void
}

const METRICS = [
  ['Lighthouse', '98'],
  ['LCP', '0.9s'],
  ['Prazo', '6 semanas'],
] as const

const SWATCH_ROTATION = [-8, -6, -10] as const

function Placeholder({ label, className, style }: { label: string; className?: string; style?: CSSProperties }) {
  return (
    <div
      className={cn(
        'grid min-h-(--tpl-ph-min-h) place-items-center rounded-md bg-(image:--grad-placeholder) font-mono text-caption text-placeholder',
        className,
      )}
      style={style}
    >
      {label}
    </div>
  )
}

/** Página de case: título, tags, mosaico de screenshots, paleta do cliente e métricas. */
export function CaseView({ id, onBack }: CaseViewProps) {
  const project = PROJECTS.find((item) => item.id === id)

  if (!project) {
    return (
      <GlowBackground preset="corner">
        <section className="mx-auto flex max-w-content flex-col items-start gap-5 pt-(--tpl-case-pad-top) pb-10 px-gutter">
          <p role="alert" className="m-0 text-body text-fg-body">
            Projeto não encontrado.
          </p>
          <Button variant="ghost" size="sm" onClick={onBack} icon={<Icon name="arrow-left" size={16} />}>
            Projetos
          </Button>
        </section>
      </GlowBackground>
    )
  }

  return (
    <GlowBackground preset="corner" className="min-h-screen">
      <section className="mx-auto box-border flex max-w-content flex-col gap-(--tpl-case-gap) pt-(--tpl-case-pad-top) pb-(--tpl-section-pad-y) px-gutter">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="flex flex-col gap-(--tpl-case-head-gap)">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              icon={<Icon name="arrow-left" size={16} />}
              className="self-start"
            >
              Projetos
            </Button>
            <DisplayHeading size="display" align="left">
              {project.name}
            </DisplayHeading>
          </div>
          <div className="flex flex-wrap gap-2">
            <Tag variant="cobalt">{project.type}</Tag>
            <Tag variant="glass">{project.year}</Tag>
            {project.stack.map((item) => (
              <Tag key={item} variant="code" size="sm">
                {item}
              </Tag>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-[1.7fr_1fr_1.8fr] grid-rows-[auto_auto] gap-(--tpl-grid-gutter)">
          <Placeholder label="screenshot · home desktop" className="aspect-square" />
          <Placeholder label="screenshot · mobile" />
          <div className="grid grid-rows-2 gap-(--tpl-grid-gutter)">
            <Placeholder label="detalhe de componente" />
            <Placeholder label="animação / interação" />
          </div>
          <div className="relative min-h-(--tpl-palette-min-h) overflow-hidden rounded-md border border-white-alpha-40 bg-ink-800">
            {project.palette.map((color, index) => (
              <div
                key={color}
                className={cn(
                  'absolute box-border h-[120%] w-[60%] rounded-(--tpl-swatch-radius) p-(--tpl-swatch-pad) font-mono text-small font-medium',
                  index === 0 ? 'text-ink-600' : 'text-white-alpha-85',
                )}
                style={{
                  left: `${8 + index * 30}%`,
                  top: `${30 - index * 8}%`,
                  background: color,
                  rotate: `${SWATCH_ROTATION[index]}deg`,
                }}
              >
                {color}
              </div>
            ))}
          </div>
          <Placeholder label="screenshot · checkout" />
          <div className="flex flex-col justify-center gap-4 rounded-md bg-ink-700 p-(--tpl-metrics-pad)">
            {METRICS.map(([key, value]) => (
              <div key={key} className="flex items-baseline justify-between border-b border-border-subtle pb-3">
                <span className="text-small text-fg-muted">{key}</span>
                <span className="text-h3 font-medium tracking-heading text-cream-100">{value}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="self-center rounded-pill bg-white-alpha-08 p-(--tpl-credit-pad) text-small text-fg-body">
          Desenvolvimento de <b className="font-semibold italic">Site e Interface</b>
        </div>
      </section>
    </GlowBackground>
  )
}
