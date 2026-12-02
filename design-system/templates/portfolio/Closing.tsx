import { Button } from '../../components/actions/Button'
import { Icon } from '../../components/actions/Icon'
import { DisplayHeading } from '../../components/brand/DisplayHeading'
import { GlowBackground } from '../../components/brand/GlowBackground'
import { Sticker } from '../../components/brand/Sticker'
import { CONTACTS } from './data'

/** Fechamento: "Obrigado!" com sticker, chamada e os três botões de contato (um único accent). */
export function Closing() {
  return (
    <GlowBackground preset="side" className="min-h-screen">
      <section
        id="contato"
        className="relative box-border flex min-h-screen flex-col items-center justify-center gap-(--tpl-closing-gap) py-(--tpl-section-pad-y) px-gutter"
      >
        <div className="relative">
          <div className="absolute top-[-.2em] left-1/2 z-3 -translate-x-1/2">
            <Sticker rotate={3} cursor={false}>
              <span className="text-(length:--fs-sticker-note) font-light">Se acompanhou até aqui</span>
            </Sticker>
          </div>
          <DisplayHeading size="hero" as="h2">
            Obrigado!
          </DisplayHeading>
        </div>
        <p className="m-0 max-w-(--tpl-closing-text-w) text-center text-body leading-body text-pretty text-fg-body">
          Tem um projeto em mente? Me conta o que você precisa e eu respondo em até 24 horas.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button variant="accent" href={`mailto:${CONTACTS.email}`} iconRight={<Icon name="arrow-up-right" />}>
            Iniciar projeto
          </Button>
          <Button variant="pill" icon={<Icon name="message-circle" />}>
            WhatsApp
          </Button>
          <Button variant="ghost" icon={<Icon name="github" />}>
            GitHub
          </Button>
        </div>
        <div className="absolute right-gutter bottom-7 text-ui-lg text-cream-100">Matheus Rondon</div>
      </section>
    </GlowBackground>
  )
}
