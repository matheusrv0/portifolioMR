import { Button, DisplayHeading, GlowBackground, Icon, Sticker } from '@ds'

/**
 * Página inicial provisória. O site real ainda depende de SPEC aprovada (SDD); até lá esta página
 * só confirma que a base está de pé e aponta para a biblioteca.
 */
export function HomePage() {
  return (
    <GlowBackground preset="dusk" className="min-h-screen">
      <main className="flex min-h-screen flex-col items-center justify-center gap-8 px-gutter">
        <DisplayHeading kicker="Em construção" sticker={<Sticker rotate={-6}>2026</Sticker>}>
          Portfólio
        </DisplayHeading>
        <Button variant="accent" href="/design-system" iconRight={<Icon name="arrow-up-right" />}>
          Ver design system
        </Button>
      </main>
    </GlowBackground>
  )
}
