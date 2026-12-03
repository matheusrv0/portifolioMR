import { DisplayHeading } from '../../components/brand/DisplayHeading'
import { GlowBackground } from '../../components/brand/GlowBackground'
import { Sticker } from '../../components/brand/Sticker'
import { EXAMPLE_CONTENT, type PortfolioContent } from './data'

export interface HeroProps {
  content?: Pick<PortfolioContent, 'name' | 'hero'>
}

/** Abertura: "Bem-vindo ao meu Portfólio" com o sticker e o nome no canto inferior direito. */
export function Hero({ content = EXAMPLE_CONTENT }: HeroProps) {
  const { name, hero } = content
  return (
    <GlowBackground preset="dusk" className="min-h-screen">
      <section
        id="home"
        className="relative box-border flex min-h-screen items-center justify-center py-(--tpl-section-pad-y) px-gutter"
      >
        <DisplayHeading
          kicker={hero.kicker}
          sticker={hero.sticker ? <Sticker rotate={-7}>{hero.sticker}</Sticker> : undefined}
        >
          {hero.title}
        </DisplayHeading>
        <div className="absolute right-gutter bottom-7 text-ui-lg text-cream-100">{name}</div>
      </section>
    </GlowBackground>
  )
}
