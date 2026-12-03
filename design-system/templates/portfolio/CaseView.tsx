import { Button } from '../../components/actions/Button'
import { Icon } from '../../components/actions/Icon'
import { Tag } from '../../components/actions/Tag'
import { DisplayHeading } from '../../components/brand/DisplayHeading'
import { GlowBackground } from '../../components/brand/GlowBackground'
import { cn } from '../../lib/utils'
import { EXAMPLE_CONTENT, type PortfolioImage, type PortfolioProject } from './data'

export interface CaseViewProps {
  id: string
  onBack: () => void
  /** Lista onde o case é procurado. Padrão: projetos de exemplo. */
  projects?: PortfolioProject[]
}

const SWATCH_ROTATION = [-8, -6, -10] as const

/** Imagem do case; sem `src`, um placeholder com o texto alternativo. */
function CaseImage({ image }: { image: PortfolioImage }) {
  if (image.src) {
    return <img src={image.src} alt={image.alt} className="block h-full w-full rounded-md object-cover" />
  }
  return (
    <div
      data-empty=""
      className="grid h-full min-h-(--tpl-ph-min-h) place-items-center rounded-md bg-(image:--grad-placeholder) p-4 text-center font-mono text-caption text-placeholder"
    >
      {image.alt}
    </div>
  )
}

function BackButton({ onBack }: { onBack: () => void }) {
  return (
    <Button variant="ghost" size="sm" onClick={onBack} icon={<Icon name="arrow-left" size={16} />} className="self-start">
      Projetos
    </Button>
  )
}

/**
 * Página de case: título, tags e, quando existem, imagens, paleta do cliente, métricas, link e
 * crédito. Bloco sem conteúdo não aparece.
 */
export function CaseView({ id, onBack, projects = EXAMPLE_CONTENT.projects }: CaseViewProps) {
  const project = projects.find((item) => item.id === id)

  if (!project) {
    return (
      <GlowBackground preset="corner">
        <section className="mx-auto flex max-w-content flex-col items-start gap-5 pt-(--tpl-case-pad-top) pb-10 px-gutter">
          <p role="alert" className="m-0 text-body text-fg-body">
            Projeto não encontrado.
          </p>
          <BackButton onBack={onBack} />
        </section>
      </GlowBackground>
    )
  }

  const images = project.images ?? []
  const palette = project.palette ?? []
  const metrics = project.metrics ?? []

  return (
    <GlowBackground preset="corner" className="min-h-screen">
      <section className="mx-auto box-border flex max-w-content flex-col gap-(--tpl-case-gap) pt-(--tpl-case-pad-top) pb-(--tpl-section-pad-y) px-gutter">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="flex min-w-0 flex-col gap-(--tpl-case-head-gap)">
            <BackButton onBack={onBack} />
            <DisplayHeading size="display" align="left" className="break-words">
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

        <p className="m-0 max-w-(--tpl-closing-text-w) text-body leading-relaxed text-pretty text-fg-body">
          {project.text}
          {project.bold ? (
            <>
              {' '}
              <b className="font-semibold text-cream-100">{project.bold}</b>
            </>
          ) : null}
        </p>

        {images.length > 0 ? (
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,var(--tpl-case-image-col)),1fr))] gap-(--tpl-grid-gutter)">
            {images.map((image, index) => (
              <CaseImage key={`${image.alt}-${index}`} image={image} />
            ))}
          </div>
        ) : null}

        {palette.length > 0 || metrics.length > 0 ? (
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,var(--tpl-case-image-col)),1fr))] gap-(--tpl-grid-gutter)">
            {palette.length > 0 ? (
              <div
                aria-label="Paleta do cliente"
                role="img"
                className="relative min-h-(--tpl-palette-min-h) overflow-hidden rounded-md border border-white-alpha-40 bg-ink-800"
              >
                {palette.slice(0, SWATCH_ROTATION.length).map((color, index) => (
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
            ) : null}
            {metrics.length > 0 ? (
              <dl className="m-0 flex flex-col justify-center gap-4 rounded-md bg-ink-700 p-(--tpl-metrics-pad)">
                {metrics.map((metric) => (
                  <div key={metric.label} className="flex items-baseline justify-between gap-4 border-b border-border-subtle pb-3">
                    <dt className="text-small text-fg-muted">{metric.label}</dt>
                    <dd className="m-0 text-h3 font-medium tracking-heading text-cream-100">{metric.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
        ) : null}

        {project.link ? (
          <Button
            variant="accent"
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            iconRight={<Icon name="arrow-up-right" />}
            className="self-start"
          >
            Ver site no ar
          </Button>
        ) : null}

        {project.credit ? (
          <div className="self-center rounded-pill bg-white-alpha-08 p-(--tpl-credit-pad) text-center text-small text-fg-body">
            {project.credit}
          </div>
        ) : null}
      </section>
    </GlowBackground>
  )
}
