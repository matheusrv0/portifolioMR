import { Button, Card, FolderTab, Icon, InfoList, ProfileCard, ProjectCard, Tag } from '@ds'
import { ShowcaseSection } from './ShowcaseSection'
import { Specimen } from './Specimen'
import { ThemePanes } from './ThemePanes'

const EXPERIENCE = [
  { label: 'Studio Norte', meta: '2023' },
  { label: 'Freelance', meta: '2024–' },
  { label: 'Next.js', meta: 'Avançado', level: 5 },
  { label: 'Figma', meta: 'Intermediário', level: 3 },
]

const STACK_TAGS = [
  <Tag key="next" variant="code" size="sm">
    Next.js
  </Tag>,
  <Tag key="sanity" variant="code" size="sm">
    Sanity
  </Tag>,
]

/** Card, FolderTab, InfoList, ProfileCard e ProjectCard. */
export function SurfacesSection() {
  return (
    <>
      <ShowcaseSection id="card" title="Card" description="Sem borda e sem sombra; o tom separa da página. dark e light fixam o escopo de tema.">
        <ThemePanes>
          {() => (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(var(--tpl-stack-block),1fr))] gap-4">
              <Card padding="var(--space-6)">
                <Specimen label="dark (padrão)">
                  <p className="m-0 text-small">Texto do card escuro.</p>
                </Specimen>
              </Card>
              <Card tone="light" padding="var(--space-6)">
                <Specimen label="light">
                  <p className="m-0 text-small">Texto do card claro.</p>
                </Specimen>
              </Card>
              <Card tone="glass" padding="var(--space-6)">
                <Specimen label="glass">
                  <p className="m-0 text-small">Texto do card de vidro.</p>
                </Specimen>
              </Card>
              <Card>
                <Specimen label="padding padrão (--card-pad) · radius padrão">
                  <p className="m-0 text-small">--card-pad</p>
                </Specimen>
              </Card>
            </div>
          )}
        </ThemePanes>
      </ShowcaseSection>

      <ShowcaseSection id="folder-tab" title="FolderTab" description="Rótulo de seção em forma de aba de pasta.">
        <ThemePanes>
          {() => (
            <div className="flex flex-wrap gap-7">
              <Specimen label="light">
                <FolderTab>Experiência</FolderTab>
              </Specimen>
              <Specimen label="light · icon">
                <FolderTab icon={<Icon name="heart" size={16} />}>Habilidades</FolderTab>
              </Specimen>
              <Specimen label="dark">
                <FolderTab tone="dark">Stack</FolderTab>
              </Specimen>
              <Specimen label="dark · icon">
                <FolderTab tone="dark" icon={<Icon name="heart" size={16} />}>
                  Habilidades
                </FolderTab>
              </Specimen>
            </div>
          )}
        </ThemePanes>
      </ShowcaseSection>

      <ShowcaseSection id="info-list" title="InfoList" description="Lista rótulo/meta. level (0–5) desenha bolinhas cobalto.">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,var(--tpl-grid-col)),1fr))] gap-4">
          <Card tone="light" padding="var(--tpl-stack-card-pad)">
            <Specimen label="light · com níveis">
              <InfoList items={EXPERIENCE} />
            </Specimen>
          </Card>
          <Card padding="var(--tpl-stack-card-pad)">
            <Specimen label="dark · com níveis">
              <InfoList tone="dark" items={EXPERIENCE} />
            </Specimen>
          </Card>
          <Card tone="light" padding="var(--tpl-stack-card-pad)">
            <Specimen label="vazio">
              <InfoList items={[]} />
            </Specimen>
          </Card>
        </div>
      </ShowcaseSection>

      <ShowcaseSection id="profile-card" title="ProfileCard" description="Crachá da seção Sobre. Largura fixa (token --profile-width).">
        <div className="flex flex-wrap gap-10 pt-9 pl-6">
          <Specimen label="com contatos · sem foto (placeholder)">
            <ProfileCard
              name="Matheus Rondon"
              role="Web Developer"
              contacts={[
                { icon: <Icon name="instagram" size={18} />, label: '@matheusrondon' },
                { icon: <Icon name="github" size={18} />, label: 'github.com/matheusrondon' },
                { icon: <Icon name="mail" size={18} />, label: 'contato@matheusrondon.dev' },
              ]}
            />
          </Specimen>
          <Specimen label="mínimo (só nome)">
            <ProfileCard name="Matheus Rondon" />
          </Specimen>
        </div>
      </ShowcaseSection>

      <ShowcaseSection id="project-card" title="ProjectCard" description="Inclinado em repouso; endireita e sobe (--project-lift) no hover e no foco. Clicável com onClick (Enter/Espaço).">
        <ThemePanes>
          {() => (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(var(--tpl-stack-block),1fr))] gap-6 p-4">
              <Specimen label="default · tilt −3">
                <ProjectCard title="Atlas Studio" description="Site institucional com CMS headless." tags={STACK_TAGS} tilt={-3} />
              </Specimen>
              <Specimen label="hover forçado">
                <ProjectCard title="Atlas Studio" tags={STACK_TAGS} tilt={3} data-preview-state="hover" />
              </Specimen>
              <Specimen label="focus forçado · clicável">
                <ProjectCard title="Verde Café" tilt={-2} onClick={() => undefined} data-preview-state="focus" />
              </Specimen>
              <Specimen label="com cta">
                <ProjectCard title="Pulse" description="SaaS de agendamento." cta={<Button size="sm">Ver case</Button>} />
              </Specimen>
              <Specimen label="vazio (só título)">
                <ProjectCard title="Sem screenshot" />
              </Specimen>
            </div>
          )}
        </ThemePanes>
      </ShowcaseSection>
    </>
  )
}
