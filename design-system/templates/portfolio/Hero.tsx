import { DisplayHeading } from '../../components/brand/DisplayHeading'
import { GlowBackground } from '../../components/brand/GlowBackground'
import { Sticker } from '../../components/brand/Sticker'

/** Abertura: "Bem-vindo ao meu Portfólio" com o sticker 2026 e o nome no canto inferior direito. */
export function Hero() {
  return (
    <GlowBackground preset="dusk" className="min-h-screen">
      <section
        id="home"
        className="relative box-border flex min-h-screen items-center justify-center py-(--tpl-section-pad-y) px-gutter"
      >
        <DisplayHeading kicker="Bem-vindo ao meu" sticker={<Sticker rotate={-7}>2026</Sticker>}>
          Portfólio
        </DisplayHeading>
        <div className="absolute right-gutter bottom-7 text-ui-lg text-cream-100">Matheus Rondon</div>
      </section>
    </GlowBackground>
  )
}
