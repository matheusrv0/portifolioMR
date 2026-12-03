import { GlowBackground } from '../../components/brand/GlowBackground'
import { SelectionFrame } from '../../components/brand/SelectionFrame'

export interface ProjectsDividerProps {
  label?: string
  /** Chão claro (padrão) ou escuro. */
  light?: boolean
}

/** Abertura da seção Projetos com o motivo de seleção. */
export function ProjectsDivider({ label = 'Sites', light = true }: ProjectsDividerProps) {
  return (
    <GlowBackground light={light} preset="corner" grain={!light}>
      <section
        id="projetos"
        className="flex justify-center overflow-hidden py-(--tpl-divider-pad-y) pr-gutter pl-[calc(var(--page-gutter)+var(--frame-reserve))]"
      >
        <SelectionFrame
          title="Projetos"
          label={label}
          labelVariant={light ? 'cobalt' : 'sand'}
          tone={light ? 'light' : 'dark'}
        />
      </section>
    </GlowBackground>
  )
}
