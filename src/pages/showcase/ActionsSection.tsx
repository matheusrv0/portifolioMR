import { Button, ICONS, Icon, Tag, type IconName } from '@ds'
import { ShowcaseSection } from './ShowcaseSection'
import { Specimen } from './Specimen'
import { ThemePanes } from './ThemePanes'

const BUTTON_VARIANTS = ['pill', 'accent', 'dark', 'ghost'] as const
const SIZES = ['sm', 'md', 'lg'] as const
const TAG_VARIANTS = ['cobalt', 'sand', 'glass', 'outline', 'code'] as const
const FORCED = ['hover', 'active', 'focus'] as const

/** Button, Tag e Icon: todas as variantes, tamanhos e estados, nos dois temas. */
export function ActionsSection() {
  return (
    <>
      <ShowcaseSection
        id="button"
        title="Button"
        description="Pílula. Um único accent (cobalto) por tela. Estados de hover/active/focus abaixo são forçados com data-preview-state; passe o mouse para ver os reais."
      >
        <ThemePanes>
          {() => (
            <div className="flex flex-col gap-5">
              {BUTTON_VARIANTS.map((variant) => (
                <div key={variant} className="flex flex-wrap gap-4">
                  <Specimen label={`${variant} · default`}>
                    <Button variant={variant}>Ver case</Button>
                  </Specimen>
                  {FORCED.map((state) => (
                    <Specimen key={state} label={state}>
                      <Button variant={variant} data-preview-state={state}>
                        Ver case
                      </Button>
                    </Specimen>
                  ))}
                  <Specimen label="disabled">
                    <Button variant={variant} disabled>
                      Indisponível
                    </Button>
                  </Specimen>
                  <Specimen label="loading">
                    <Button variant={variant} loading>
                      Enviando
                    </Button>
                  </Specimen>
                </div>
              ))}
              <div className="flex flex-wrap gap-4">
                {SIZES.map((size) => (
                  <Specimen key={size} label={`size ${size}`}>
                    <Button size={size}>{size}</Button>
                  </Specimen>
                ))}
                <Specimen label="selected / não selecionado">
                  <Button selected>Atlas</Button>
                  <Button selected={false}>Verde</Button>
                </Specimen>
                <Specimen label="icon · iconRight · link">
                  <Button size="sm" icon={<Icon name="github" size={18} />}>
                    GitHub
                  </Button>
                  <Button variant="accent" href="#button" iconRight={<Icon name="arrow-up-right" />}>
                    Iniciar projeto
                  </Button>
                </Specimen>
              </div>
            </div>
          )}
        </ThemePanes>
      </ShowcaseSection>

      <ShowcaseSection id="tag" title="Tag" description="Rótulo estático (não clicável) para categoria, stack e metadados.">
        <ThemePanes>
          {() => (
            <div className="flex flex-col gap-4">
              {SIZES.map((size) => (
                <Specimen key={size} label={`size ${size}`}>
                  {TAG_VARIANTS.map((variant) => (
                    <Tag key={variant} variant={variant} size={size}>
                      {variant === 'code' ? 'Next.js' : variant}
                    </Tag>
                  ))}
                </Specimen>
              ))}
            </div>
          )}
        </ThemePanes>
      </ShowcaseSection>

      <ShowcaseSection id="icon" title="Icon" description="Lucide, herda a cor do texto. Só nomes registrados em icons.ts.">
        <ThemePanes>
          {() => (
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap gap-5 text-fg-display">
                {(Object.keys(ICONS) as IconName[]).map((name) => (
                  <Specimen key={name} label={name}>
                    <Icon name={name} />
                  </Specimen>
                ))}
              </div>
              <Specimen label="tamanhos 16 · 20 (padrão) · 32 · cor accent">
                <Icon name="heart" size={16} />
                <Icon name="heart" />
                <Icon name="heart" size={32} />
                <Icon name="heart" color="var(--accent)" />
              </Specimen>
            </div>
          )}
        </ThemePanes>
      </ShowcaseSection>
    </>
  )
}
