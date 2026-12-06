# Design system — Matheus Rondon

Biblioteca de UI do portfólio: tokens, 12 componentes React tipados, o template do site e as
referências visuais originais. Tudo é renderizado, em todos os estados e nos dois temas, na rota
**`/design-system`** (`npm run dev` → <http://localhost:5173/design-system>).

## Regras

1. **[`DESIGN.md`](../DESIGN.md) (raiz) é o contrato visual e a fonte da verdade dos tokens.** Os arquivos
   `tokens/*.css` espelham esse contrato, e `tokens/tokens.test.ts` falha se os dois divergirem.
2. **Componentes novos saem daqui**, importados por `@ds` (`import { Button } from '@ds'`). Fora desta
   pasta, o lint proíbe importar arquivos internos (`@ds/components/...`).
3. **Nada cru no código:** nem cor, nem fonte, nem espaçamento, nem raio. Use as classes do tema
   (`bg-page`, `text-fg-body`, `p-5`, `rounded-pill`) ou `var(--token)`. O `npm run lint` bloqueia hex,
   `rgb()/hsl()/oklch()`, `NNpx`, `font-family` e `fontFamily`.
4. Faltou um valor? **Crie o token primeiro**: no `DESIGN.md` (se for de marca) ou em
   `tokens/components.css` (se for medida de um componente). Só depois use.

## Mapa

```text
design-system/
├── index.ts               ponto único de importação (@ds)
├── theme.css              liga os tokens ao Tailwind v4 (@theme) e ao contrato do shadcn/ui
├── styles.css             só os tokens (sem Tailwind); importado pelo theme.css
├── tokens/
│   ├── colors.css         paleta, gradientes, brilhos, translúcidos, aliases semânticos (escuro + .light)
│   ├── typography.css     famílias, tamanhos (clamp), pesos, entrelinhas, tracking
│   ├── spacing.css        escala 0–10, calha, largura máxima, raios, sombras, blur, easing, durações
│   ├── components.css     medidas por componente (--button-*, --tag-*…), dos templates (--tpl-*, --site-*)
│   │                      e das telas de demonstração (--mock-*, --panel-*)
│   ├── base.css           .mr-grain, .mr-display-grad, links, prefers-reduced-motion
│   ├── fonts.css          @import do Google Fonts — só para os HTMLs de referência
│   └── tokens.test.ts     paridade DESIGN.md ↔ CSS
├── assets/grain.png       ruído 256px do grão de filme
├── lib/utils.ts           cn() (merge de classes que conhece o tema) e tipos de preview
├── components/
│   ├── actions/           Button, Tag, Icon (+ icons.ts, o registro de ícones)
│   ├── brand/             DisplayHeading, GlowBackground, SelectionFrame, Sticker (+ Cursor interno)
│   └── surfaces/          Card, FolderTab, InfoList, ProfileCard, ProjectCard
├── theme/                 ThemeProvider, ThemeToggle, useTheme (tema escuro padrão, claro opcional)
├── templates/site/        o site publicado em / (SiteTemplate), suas seções e o motor de movimento
├── templates/portfolio/   template antigo (PortfolioTemplate); segue só no showcase /design-system
├── lint/ds-adherence.js   regra ds/restricted-syntax do oxlint (seletores ficam no .oxlintrc.json)
└── reference/             HTMLs originais do dump, congelados (ver "Referências HTML")
```

O showcase vive fora desta pasta, em `src/pages/DesignSystemPage.tsx` + `src/pages/showcase/`.

## Componentes

Todo componente aceita `className` e `style`. Estados de interação (hover, active, focus) usam as
variantes `ds-hover:`, `ds-active:` e `ds-focus:`, que também reagem a `data-preview-state="hover|active|focus"`.
É assim que o showcase e os testes mostram um estado sem precisar do mouse.

### Ações

| Componente | Quando usar | Variantes | Estados |
|---|---|---|---|
| `Button` | Pílula de ação. `pill` (areia) para links de projeto e ações secundárias; `accent` (cobalto) para **o** CTA principal da tela. | `pill` · `accent` · `dark` · `ghost`; `sm` · `md` · `lg`; `icon`, `iconRight`; `href` vira `<a>` | hover (sobe 2px, brilho, sombra), active (escala .97), focus (contorno cobalto), disabled, loading (spinner + `aria-busy`), selected (`aria-pressed`, pinta como accent) |
| `Tag` | Rótulo estático para categoria (Front-end, Landing Page), stack e metadados. Não é clicável. | `cobalt` · `sand` · `glass` · `outline` · `code` (mono); `sm` · `md` · `lg` | estático |
| `Icon` | Ícone de linha do Lucide em `currentColor`: linhas de contato, setas, navegação. Decorativo (`aria-hidden`). | 52 nomes registrados em `icons.ts` (marcas: GitHub, Instagram, LinkedIn, WhatsApp); `size`, `color` | nome não registrado → espaço vazio do mesmo tamanho |

```tsx
<Button variant="accent" iconRight={<Icon name="arrow-up-right" />}>Iniciar projeto</Button>
<Button>Ver case</Button>
<Tag variant="cobalt" size="lg">Front-end</Tag>
<Tag variant="code" size="sm">Next.js</Tag>
<Icon name="mail" size={18} />
```

### Marca

| Componente | Quando usar | Variantes | Estados |
|---|---|---|---|
| `DisplayHeading` | Título do hero ou do fechamento ("Portfólio", "Obrigado!") em gradiente creme. **Um por tela.** | `hero` · `display` · `h1`; `center` · `left`; `kicker`, `sticker`; `as` h1/h2/p | — |
| `GlowBackground` | Fundo de seção em largura total: tinta + brilhos + grão. Atrás do hero, sobre e fechamento. Define o escopo de tema dos filhos. | `dusk` (hero) · `corner` (conteúdo) · `side` (fechamento) · `light` (areia); `grain` | — |
| `SelectionFrame` | Abertura de seção ("Projetos" + pílula de categoria) no estilo objeto selecionado numa ferramenta de design. Reserve `--frame-reserve` à esquerda para a pílula (120px no desktop, 80px no celular). | `tone` dark (páginas tinta) · light (páginas areia); `labelVariant` cobalt · sand | sem `label` → sem pílula e sem cursor |
| `Sticker` | Chip de vidro inclinado sobre um título grande (ano, tagline). **Máximo um por tela.** | `rotate` (graus, padrão −6); `cursor` | — |

```tsx
<DisplayHeading kicker="Bem-vindo ao meu" sticker={<Sticker>2026</Sticker>}>Portfólio</DisplayHeading>
<GlowBackground preset="dusk" className="min-h-screen">…</GlowBackground>
<SelectionFrame title="Projetos" label="Landing Pages" labelVariant="sand" />
```

### Superfícies

| Componente | Quando usar | Variantes | Estados |
|---|---|---|---|
| `Card` | Contêiner sem borda para blocos de texto e listas: `dark` em páginas tinta, `light` em páginas areia. | `dark` (gradiente sutil) · `light` (sand-200) · `glass` (desfocado, fio cobalto); `padding`, `radius` (passe tokens) | — |
| `FolderTab` | Rótulo de seção acima de um card ("Experiência", "Stack"). A borda traseira deslocada lembra uma aba de pasta. | `light` · `dark`; `icon` (selo circular) | — |
| `InfoList` | Linhas rótulo + meta (empresa · ano, ferramenta · nível) dentro de um `Card`, sob uma `FolderTab`. | `light` · `dark`; `level` 0–5 desenha bolinhas cobalto | vazio → `emptyLabel` ("Nada por aqui ainda.") |
| `ProfileCard` | Crachá da seção Sobre: foto, nome + cargo, linhas de contato, card tinta inclinado atrás. Largura fixa (`--profile-width`, 420px). | `photo`, `contacts` | sem foto → placeholder "foto"; sem contatos → sem lista |
| `ProjectCard` | Card de site/case na seção de trabalhos. Inclinado em repouso; endireita e sobe no hover/foco. | `tilt` (−4…4 no grid; até ±14 em pilhas); `tags`; `cta`; `image` | hover, focus, active (com `onClick`: `role="button"`, Enter/Espaço), sem imagem → placeholder |

```tsx
<Card tone="dark"><p>…</p></Card>
<FolderTab icon={<Icon name="heart" size={16} />}>Habilidades</FolderTab>
<InfoList items={[{ label: 'Agência X', meta: '2023' }, { label: 'Next.js', meta: 'Avançado', level: 5 }]} />
<ProfileCard name="Matheus Rondon" role="Web Developer" contacts={[{ icon: <Icon name="mail" size={16} />, label: 'contato@…' }]} />
<ProjectCard title="Atlas Studio" description="Site institucional…" tags={[<Tag key="n" variant="code" size="sm">Next.js</Tag>]} tilt={-3} />
```

### Tema

`ThemeProvider` põe `.dark` (padrão da marca) ou `.light` no `<html>` e guarda a escolha em
`localStorage` (`mr-theme`). `ThemeToggle` é um `Button` que alterna os dois. O tema claro troca só os
aliases semânticos (bloco `.light` em `tokens/colors.css`, grupo `colors.light` no DESIGN.md).

### Template do site

`templates/site/`: `SiteTemplate`, o site publicado em `/` (SPEC
[`portfolio-site`](../specs/portfolio-site/SPEC.md)). Uma página com seções de tela inteira ligadas à
rolagem: Início → Sobre → faixa de palavras → Sites → Sistemas (o título vem de `systemsTitle`) →
Melhoria de sites → Contato, e a página do projeto (`CaseDialog`) subindo por cima como diálogo. Os
Sites são um índice seguido de um capítulo de tela inteira por projeto, empilhados com `position:
sticky`; o próximo cobre o anterior.

**Conteúdo por prop.** Recebe `content` do tipo `SiteContent` (`content.ts`); o site real passa
`src/content/site.ts`. Regras:

- `projects`, `systems` ou `services.items` vazios = a seção e o item do menu somem. `band` vazio = sem
  a faixa. Um projeto só = sem o trilho lateral.
- `heroLines` = as duas linhas grandes do Início (sem ele, o nome é quebrado em duas).
- `about.clients` = a faixa "Clientes", com logos de uma cor só (a imagem vira máscara). `ratio` é
  largura ÷ altura da logo; `logoSize()` equilibra o tamanho para logos largas e quadradas pesarem igual.
- `stats` (projeto e sistema) = números de destaque. Com `n`, o número conta até o valor quando o
  capítulo entra; com `text`, aparece pronto. `statValue()` monta o texto.
- Projeto sem `url` = sem "Ver site no ar". Sem `desktop`/`mobile` = moldura vazia / sem celular.
- Sistema sem `video` (ou com vídeo que falha) = tela de demonstração animada (`PhoneMock`,
  `BrowserMock`) e a legenda "Vídeo · em gravação". Com vídeo, ele avança e volta com a rolagem.
- Sem `photo` = silhueta na pílula. Contato vazio = linha escondida (`contactRows()`, que usa o
  `contactLinks()` do template antigo).

**Movimento.** Um laço único de `requestAnimationFrame` (`motion/frame.ts`) entrega a cada quadro a
posição do mouse (suavizada) e a preferência de movimento; cada seção assina com `useFrame` e escreve os
`transform` direto no DOM (sem re-render). As contas são funções puras e testadas em `motion/math.ts`.
Com `prefers-reduced-motion`, nada anda sozinho nem segue o mouse, mas a rolagem ainda avança as seções.

**Só na descida.** A entrada das seções (Sobre, faixa, capítulos, aplicativo, Melhoria, Contato) só anda
para a frente: subir a página não desfaz o que já apareceu. Use `descend()` (`motion/descent.ts`) no
lugar de `easeToward()` para isso. Quando o Início volta a cobrir a tela, ele chama `resetDescent()` e
tudo recomeça do ponto atual, sem animar de volta. O escurecer do capítulo coberto anda nos dois
sentidos.

**Rolagem lisa.** O `SiteTemplate` chama `useSmoothScroll()`. A roda do mouse deixa de pular ~100 px por
clique: ela move um alvo, e o laço desliza a página até ele no começo de cada quadro, antes das seções
(contas em `motion/scroll.ts`). Teclado, barra de rolagem, menu, links e tela de toque ficam com o
navegador. A roda também fica com o navegador quando:
- o sistema pede menos movimento;
- o Ctrl está apertado (zoom);
- a página está travada (`overflow: hidden` no `html`);
- o mouse está sobre algo que rola sozinho.

Regras para o movimento continuar leve:

- **Suavização por tempo.** Passe o `step` do quadro para `easeToward(atual, alvo, k, reduced, step)`. Assim o
  ritmo é o mesmo em telas de 60 e de 144 Hz.
- **Não meça a cada quadro.** Use `boxOf(seção).top - frame.scrollY` em vez de `getBoundingClientRect()`:
  `boxOf` mede uma vez e só mede de novo quando a página muda de tamanho. Serve só para elementos que o
  movimento não desloca (a seção, não o que está dentro dela). Para a altura da página, use `pageHeight()`.
- **Seção longe da tela não trabalha.** Passe o elemento da seção como segundo argumento de `useFrame`.
  Quando ela volta para perto da tela, chega com `reduced: true` no primeiro quadro e encosta no alvo
  de uma vez.
- **Listas grandes escrevem só o que mudou.** Use `setStyle(elemento, propriedade, valor)`.
- **O que muda a cada quadro precisa de camada própria.** Dê `will-change: transform` ou `opacity` a
  esses elementos, senão o navegador repinta o bloco inteiro em volta deles. Confira com uma medição
  antes e depois.
- **Animação CSS contínua vai em elemento HTML, com valores fixos nos quadros-chave.** Em `svg` ou com
  `var()` nos quadros-chave, ela roda no processador principal o tempo todo.

**Estilo.** `site.css` (importado pelo `SiteTemplate`) usa só `var(--token)`: tokens `site-*` em
`colors.css`/`typography.css`, medidas `--site-*` e cores das telas de demonstração `--mock-*` em
`components.css`. Os aliases `--site-*` de cor trocam com `.light`, como o resto do tema.

### Template antigo (portfólio)

`templates/portfolio/`: `PortfolioTemplate` (Home → Sobre → Stack → Projetos → Case → Contato) e as
seções avulsas `SiteNav`, `Hero`, `About`, `StackSection`, `ProjectsDivider`, `ProjectsGrid`, `CaseView`
(com estado de erro "Projeto não encontrado") e `Closing`.

**Conteúdo por prop.** Todas as seções recebem `content` do tipo `PortfolioContent` (`data.ts`). Sem
`content`, usam o `EXAMPLE_CONTENT` (projetos e contatos fictícios do dump), e é assim que o showcase as
mostra (é o que aparece em `/design-system`). Regras:

- Lista vazia ou contato vazio = o bloco some (sem projetos, a seção mostra `projectsEmpty`; o filtro só
  aparece a partir de 2 projetos; a pilha de cards da Stack só aparece com projetos). Com experiência,
  stack, especialidades e formação todas vazias, a seção Stack e o item "Stack" do menu somem.
- No case, imagens, paleta, métricas, link e crédito são opcionais; imagem sem `src` vira placeholder.
- Contatos viram links por `contactLinks()` (`contacts.ts`): e-mail é o CTA `accent`, WhatsApp em pílula,
  redes em `ghost`, abrindo em nova aba.
- `PortfolioTemplate embedded` troca `<main>`/`<footer>` por `<div>`, para embutir em outra página.

As paletas de cliente em `data.ts` são a única exceção documentada à regra do hex (são conteúdo, não
estilo).

## Como criar um componente

1. **Spec primeiro** (SDD): o comportamento vai em `specs/<feature>/SPEC.md` e só depois vira código.
2. Crie `components/<grupo>/<Nome>.tsx`: componente funcional, um por arquivo, export nomeado, props
   tipadas com JSDoc. Variantes com `cva` (sem exportar o objeto de variantes). Classes juntas com `cn`.
3. Estilo só com classes do tema ou `var(--token)`. Se precisar de uma medida nova, crie
   `--<nome>-<propriedade>` em `tokens/components.css` e use `p-(--nome-pad)`.
4. Estados interativos com `ds-hover:`/`ds-active:`/`ds-focus:` e `PreviewStateProps`, para que o
   showcase consiga forçá-los.
5. Exporte em `index.ts` (componente + tipo das props).
6. Adicione ao `.oxlintrc.json` as props e os valores permitidos do componente (seletor
   `JSXOpeningElement[name.name='Nome']`), como os outros.
7. Teste cada variante e estado (`*.test.tsx` ao lado) e mostre-os no showcase (`src/pages/showcase/`).
8. Rode `npm run check` (typecheck + lint + testes + build).

**Ícone novo:** importe-o de `lucide-react` em `components/actions/icons.ts` e registre o nome
kebab-case em `ICONS`. A nota original dizia que qualquer nome do `lucide-static` funcionava (era
carregado por URL); aqui o registro mantém o bundle pequeno e o nome tipado.

**Componente do shadcn/ui:** `npx shadcn@latest add <nome>`. O `components.json` aponta os aliases para
`@ds`, então ele cai em `design-system/components/ui/` e herda as cores do tema pelo contrato do shadcn
(`--background`, `--primary`…, mapeados em `theme.css`). Revise o resultado contra estas regras antes de
usar.

## Tokens

| Onde | O quê |
|---|---|
| `DESIGN.md` (front matter) | cores (paleta + semânticas + `light`), tipografia, raios, espaçamento, componentes |
| `tokens/*.css` | os mesmos valores como variáveis CSS, mais o que o schema do DESIGN.md não cobre (gradientes, brilhos, sombras, movimento, clamp) |
| `theme.css` | `@theme inline reference`: zera as escalas padrão do Tailwind e expõe só as do sistema (`bg-accent`, `text-hero`, `p-5`, `rounded-pill`, `shadow-float`…) |

Para mudar um token: edite o DESIGN.md → edite o CSS → `npm test` (paridade) → `npm run lint:design`
(formato do DESIGN.md). Se for um nome novo de tamanho de texto, raio, sombra etc., adicione-o também
em `THEME_MERGE_KEYS` (`lib/utils.ts`); um teste avisa se faltar.

## Lint de aderência

`npm run lint` = `oxlint` + `designmd lint DESIGN.md`. A regra `ds/restricted-syntax` (plugin em
`lint/ds-adherence.js`, seletores no `.oxlintrc.json`) veio do `_adherence.oxlintrc.json` do dump e
bloqueia:

- valores crus: hex, `rgb()/hsl()/oklch()`, `NNpx`, `font-family:` fora das duas famílias, `fontFamily`;
- props ou valores que um componente do sistema não tem (ex.: `<Button variant="primary">`);
- import de arquivos internos do design system fora desta pasta (`no-restricted-imports`).

Exceção pontual: `// oxlint-disable-next-line ds/restricted-syntax -- motivo`, com o motivo escrito.

## Referências HTML

`reference/` guarda os arquivos visuais do dump original, **congelados**: não edite, não importe no app
(o Tailwind e o lint ignoram a pasta). Eles leem os tokens vivos via `reference/styles.css`, então mostram
o estado atual das cores e medidas. Abra direto no navegador (duplo clique; funciona em `file://`).
Os cards de componente e o UI kit carregam React e Babel do unpkg, então precisam de internet.

| Arquivo | Mostra |
|---|---|
| `reference/guidelines/colors-{ink,cream,sand,accent,semantic,gradients}.html` | paleta e gradientes |
| `reference/guidelines/type-{hero,headings,body,labels}.html` | tipografia |
| `reference/guidelines/{spacing-scale,radii,shadows}.html` | espaço, raios, sombras |
| `reference/guidelines/brand-{glow,light,selection,wordmark}.html` | chãos, seleção, assinatura |
| `reference/components/{actions,brand,surfaces,profile}.card.html` | os componentes originais (JSX) |
| `reference/ui-kit/index.html` | o site completo original (os JSX foram embutidos no HTML para abrir em `file://`) |
| `reference/thumbnail.html` | capa do sistema |
| `reference/screenshots/` | capturas do UI kit (`01-kit.jpg` + `01…04-kit2.jpg`) |
| `reference/vendor/ds-bundle.js` | bundle dos componentes originais, usado pelos cards e pelo UI kit |
| `reference/ORIGINAL-README.md` | o readme do dump, na íntegra (em inglês; os caminhos citados nele são da estrutura antiga) |
