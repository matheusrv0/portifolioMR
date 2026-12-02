import { GlowBackground } from '@ds'
import { ShowcaseSection } from './ShowcaseSection'
import { ThemePanes } from './ThemePanes'
import { GRADIENTS, MOTION, PALETTE, RADII, SEMANTIC, SHADOWS, SPACING, TYPE_SCALE } from './tokenLists'

function Swatch({ token, wide = false }: { token: string; wide?: boolean }) {
  return (
    <div className="flex flex-col gap-1">
      <div
        className={wide ? 'h-9 w-full rounded-sm inset-ring inset-ring-border-subtle' : 'size-8 rounded-sm inset-ring inset-ring-border-subtle'}
        style={{ background: `var(${token})` }}
      />
      <code className="font-mono text-micro text-fg-muted">{token}</code>
    </div>
  )
}

/** Cores, gradientes, tipografia, espaçamento, raios, sombras, movimento e os dois chãos. */
export function FoundationsSection() {
  return (
    <>
      <ShowcaseSection id="cores" title="Cores" description="Paleta primitiva (fixa) e aliases semânticos (mudam com o tema). Componentes usam os semânticos.">
        <div className="flex flex-col gap-5">
          {PALETTE.map(([group, tokens]) => (
            <div key={group} className="flex flex-col gap-2">
              <span className="text-label text-fg-body">{group}</span>
              <div className="flex flex-wrap gap-4">
                {tokens.map((token) => (
                  <Swatch key={token} token={token} />
                ))}
              </div>
            </div>
          ))}
        </div>
        <ThemePanes>
          {() => (
            <div className="flex flex-wrap gap-4">
              {SEMANTIC.map((token) => (
                <Swatch key={token} token={token} />
              ))}
            </div>
          )}
        </ThemePanes>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(var(--tpl-stack-block),1fr))] gap-4">
          {GRADIENTS.map((token) => (
            <Swatch key={token} token={token} wide />
          ))}
        </div>
      </ShowcaseSection>

      <ShowcaseSection id="tipografia" title="Tipografia" description="Instrument Sans (uma família, display 600 com tracking apertado) + JetBrains Mono só para stack e código.">
        <ThemePanes>
          {() => (
            <div className="flex flex-col gap-3 overflow-hidden">
              {TYPE_SCALE.map(([token, label]) => (
                <div key={token} className="flex items-baseline gap-4">
                  <code className="w-(--tpl-logo-size) shrink-0 font-mono text-micro text-fg-muted">{label}</code>
                  <span
                    className="truncate font-semibold leading-tight tracking-display text-fg-display"
                    style={{ fontSize: `var(${token})` }}
                  >
                    Portfólio
                  </span>
                </div>
              ))}
              <p className="m-0 text-body text-fg-body">
                Desenvolvo sites rápidos e acessíveis. <b className="font-semibold text-fg-display">Cada projeto une estratégia, design e código limpo.</b>
              </p>
              <code className="font-mono text-small text-cobalt-300">&lt;Site/&gt; · Next.js · 98 Lighthouse</code>
              <span className="mr-display-grad text-h1 font-semibold tracking-display">Gradiente creme</span>
            </div>
          )}
        </ThemePanes>
      </ShowcaseSection>

      <ShowcaseSection id="espaco" title="Espaçamento, raios e sombras" description="Escala 4 → 140. No Tailwind, p-1 … p-10 seguem esta escala (não a padrão).">
        <div className="flex flex-wrap items-end gap-4">
          {SPACING.map((token) => (
            <div key={token} className="flex flex-col items-center gap-1">
              <div className="bg-sand-300" style={{ width: `var(${token})`, height: `var(${token})` }} />
              <code className="font-mono text-micro text-fg-muted">{token.replace('--space-', '')}</code>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-5">
          {RADII.map((token) => (
            <div key={token} className="flex flex-col items-center gap-1">
              <div className="h-8 w-9 bg-card-raised" style={{ borderRadius: `var(${token})` }} />
              <code className="font-mono text-micro text-fg-muted">{token}</code>
            </div>
          ))}
        </div>
        <div className="light flex flex-wrap gap-6 rounded-lg bg-page p-6">
          {SHADOWS.map((token) => (
            <div key={token} className="flex h-9 w-10 items-end rounded-md bg-card-light p-3" style={{ boxShadow: `var(${token})` }}>
              <code className="font-mono text-micro text-fg-muted">{token}</code>
            </div>
          ))}
        </div>
      </ShowcaseSection>

      <ShowcaseSection id="movimento" title="Movimento" description="Calmo: cubic-bezier(.22,1,.36,1). Hover sobe --button-lift; press escala .97; sem bounce em texto. Respeita prefers-reduced-motion.">
        <div className="flex flex-wrap gap-5">
          {MOTION.map(([token, use]) => (
            <div key={token} className="flex flex-col gap-1">
              <code className="font-mono text-small text-fg-display">{token}</code>
              <span className="text-caption text-fg-muted">{use}</span>
            </div>
          ))}
        </div>
      </ShowcaseSection>

      <ShowcaseSection id="chaos" title="Chãos" description="Escuro (tinta + brilhos + grão) e claro (areia). Seções alternam escuro → claro → escuro.">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(var(--tpl-stack-block),1fr))] gap-4">
          {(['dusk', 'corner', 'side'] as const).map((preset) => (
            <GlowBackground key={preset} preset={preset} className="h-10 rounded-lg">
              <span className="block p-4 font-mono text-caption text-fg-muted">preset {preset}</span>
            </GlowBackground>
          ))}
          <GlowBackground light grain={false} className="h-10 rounded-lg">
            <span className="block p-4 font-mono text-caption text-fg-muted">light</span>
          </GlowBackground>
        </div>
      </ShowcaseSection>
    </>
  )
}
