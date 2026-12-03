import { Button } from '../../components/actions/Button'
import { Icon } from '../../components/actions/Icon'
import { DisplayHeading } from '../../components/brand/DisplayHeading'
import { GlowBackground } from '../../components/brand/GlowBackground'
import { Sticker } from '../../components/brand/Sticker'
import { contactLinks, externalProps, type ContactLink } from './contacts'
import { EXAMPLE_CONTENT, type PortfolioContent } from './data'

export interface ClosingProps {
  content?: Pick<PortfolioContent, 'name' | 'closing' | 'contacts'>
}

/** E-mail é o CTA principal (único accent); WhatsApp em pílula; redes em ghost. */
function variantFor(link: ContactLink) {
  if (link.kind === 'email') return 'accent'
  if (link.kind === 'whatsapp') return 'pill'
  return 'ghost'
}

/** Fechamento: título com sticker, chamada e um botão por contato preenchido. */
export function Closing({ content = EXAMPLE_CONTENT }: ClosingProps) {
  const { name, closing, contacts } = content
  const links = contactLinks(contacts)

  return (
    <GlowBackground preset="side" className="min-h-screen">
      <section
        id="contato"
        className="relative box-border flex min-h-screen flex-col items-center justify-center gap-(--tpl-closing-gap) py-(--tpl-section-pad-y) px-gutter"
      >
        <div className="relative">
          {closing.note ? (
            <div className="absolute top-[-.2em] left-1/2 z-3 -translate-x-1/2 max-sm:-translate-y-full">
              <Sticker rotate={3} cursor={false}>
                <span className="text-(length:--fs-sticker-note) font-light whitespace-nowrap">{closing.note}</span>
              </Sticker>
            </div>
          ) : null}
          <DisplayHeading size="hero" as="h2">
            {closing.title}
          </DisplayHeading>
        </div>
        <p className="m-0 max-w-(--tpl-closing-text-w) text-center text-body leading-body text-pretty text-fg-body">
          {closing.text}
        </p>
        {links.length > 0 ? (
          <div className="flex flex-wrap justify-center gap-3">
            {links.map((link) => (
              <Button
                key={link.kind}
                variant={variantFor(link)}
                href={link.href}
                {...externalProps(link.external)}
                icon={link.kind === 'email' ? undefined : <Icon name={link.icon} />}
                iconRight={link.kind === 'email' ? <Icon name="arrow-up-right" /> : undefined}
              >
                {link.kind === 'email' ? closing.cta : link.name}
              </Button>
            ))}
          </div>
        ) : null}
        <div className="absolute right-gutter bottom-7 text-ui-lg text-cream-100">{name}</div>
      </section>
    </GlowBackground>
  )
}
