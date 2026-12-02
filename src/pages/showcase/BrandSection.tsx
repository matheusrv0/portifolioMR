import { DisplayHeading, GlowBackground, SelectionFrame, Sticker } from '@ds'
import { ShowcaseSection } from './ShowcaseSection'
import { Specimen } from './Specimen'

/** DisplayHeading, GlowBackground, SelectionFrame e Sticker. */
export function BrandSection() {
  return (
    <>
      <ShowcaseSection id="display-heading" title="DisplayHeading" description="Título enorme em gradiente creme. Um por tela.">
        <GlowBackground preset="dusk" className="rounded-lg">
          <div className="flex flex-col gap-8 p-8">
            <Specimen label="hero · kicker · sticker">
              <DisplayHeading as="p" kicker="Bem-vindo ao meu" sticker={<Sticker rotate={-6}>2026</Sticker>}>
                Portfólio
              </DisplayHeading>
            </Specimen>
            <Specimen label="display · left">
              <DisplayHeading as="p" size="display" align="left">
                Atlas Studio
              </DisplayHeading>
            </Specimen>
            <Specimen label="h1">
              <DisplayHeading as="p" size="h1">
                Obrigado!
              </DisplayHeading>
            </Specimen>
          </div>
        </GlowBackground>
      </ShowcaseSection>

      <ShowcaseSection id="glow-background" title="GlowBackground" description="Fundo de seção. Também define o escopo de tema dos filhos.">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(var(--tpl-stack-block),1fr))] gap-4">
          <GlowBackground preset="dusk" className="h-10 rounded-lg">
            <span className="block p-4 text-small text-fg-body">dusk · grão</span>
          </GlowBackground>
          <GlowBackground preset="corner" grain={false} className="h-10 rounded-lg">
            <span className="block p-4 text-small text-fg-body">corner · sem grão</span>
          </GlowBackground>
          <GlowBackground preset="side" className="h-10 rounded-lg">
            <span className="block p-4 text-small text-fg-body">side</span>
          </GlowBackground>
          <GlowBackground light className="h-10 rounded-lg">
            <span className="block p-4 text-small text-fg-body">light · grão</span>
          </GlowBackground>
        </div>
      </ShowcaseSection>

      <ShowcaseSection id="selection-frame" title="SelectionFrame" description="Abertura de seção no estilo objeto selecionado. Reserve o token --frame-reserve à esquerda para a pílula.">
        {/* Abre seção e ocupa a largura toda: os dois chãos ficam empilhados, não lado a lado. */}
        <div className="flex flex-col gap-4">
          <GlowBackground preset="corner" className="rounded-lg">
            <div className="flex flex-col gap-7 py-7 pr-6 pl-[calc(var(--frame-reserve)+var(--space-6))]">
              <Specimen label="dark · cobalt">
                <SelectionFrame title="Projetos" label="Landing Pages" />
              </Specimen>
              <Specimen label="dark · sand">
                <SelectionFrame title="Sites" label="E-commerce" labelVariant="sand" />
              </Specimen>
              <Specimen label="sem label">
                <SelectionFrame title="Stack" />
              </Specimen>
            </div>
          </GlowBackground>
          <GlowBackground light grain={false} className="rounded-lg">
            <div className="flex flex-col gap-7 py-7 pr-6 pl-[calc(var(--frame-reserve)+var(--space-6))]">
              <Specimen label="light · cobalt">
                <SelectionFrame title="Projetos" label="Sites" tone="light" />
              </Specimen>
              <Specimen label="light · sand">
                <SelectionFrame title="Projetos" label="SaaS" tone="light" labelVariant="sand" />
              </Specimen>
            </div>
          </GlowBackground>
        </div>
      </ShowcaseSection>

      <ShowcaseSection id="sticker" title="Sticker" description="Chip de vidro inclinado sobre um título. Máximo um por tela.">
        <GlowBackground preset="dusk" className="rounded-lg">
          <div className="flex flex-wrap items-center gap-9 p-8">
            <Specimen label="rotate −6 · cursor">
              <Sticker>2026</Sticker>
            </Specimen>
            <Specimen label="rotate 3 · sem cursor">
              <Sticker rotate={3} cursor={false}>
                Se acompanhou até aqui
              </Sticker>
            </Specimen>
            <Specimen label="rotate 0">
              <Sticker rotate={0}>Disponível</Sticker>
            </Specimen>
          </div>
        </GlowBackground>
      </ShowcaseSection>
    </>
  )
}
