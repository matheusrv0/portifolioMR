# PLAN — Base do portfólio

Status: **aprovado em 2026-12-02** · SPEC: [`SPEC.md`](SPEC.md)

## Tarefas (na ordem)

Cada tarefa termina com `npm run check` verde e pode virar um commit sozinha.

1. **Tipo do conteúdo** — `design-system/templates/portfolio/data.ts`
   - Criar o tipo `PortfolioContent` (perfil, sobre, contatos, experiência, stack, especialidades,
     formação, projetos, fechamento). Campos de projeto como imagens, paleta e métricas ficam opcionais.
   - O conteúdo de exemplo atual vira `EXAMPLE_CONTENT`, desse tipo.
   - Depende de: nada.

2. **Seções recebem o conteúdo** — `Hero`, `About`, `StackSection`, `ProjectsDivider`,
   `ProjectsGrid`, `CaseView`, `Closing`, `SiteNav`, `PortfolioTemplate`
   - Cada seção lê o que precisa de uma prop `content`. O padrão é `EXAMPLE_CONTENT`, para o
     `/design-system` continuar igual (CA-13).
   - Estados vazios: sem projetos (CA-03), case sem imagens, paleta ou métricas (CA-05), sem
     contatos e sem experiência (CA-06).
   - Links de contato corretos (CA-07), montados por `contactLinks()` em
     `templates/portfolio/contacts.ts` (novo; acrescentado durante a implementação), para o crachá
     e o fechamento usarem a mesma regra.
   - Testes: `PortfolioTemplate.test.tsx` ganha um teste por critério (CA-03 a CA-08, CA-13).
   - Depende de: 1.

3. **Ícone do LinkedIn** — `design-system/components/actions/icons.ts`
   - O `lucide-react` 1.x não tem mais ícones de marca, então ele é recriado do `lucide-static`,
     como já foi feito com GitHub e Instagram.
   - Testes: `Icon.test.tsx`.
   - Depende de: nada.

4. **Celular** — as mesmas seções da tarefa 2 e `tokens/components.css`
   - Menu que cabe em 360 px.
   - Mosaico do case em uma coluna no celular.
   - Pilha de cards da Stack e nome no rodapé sem sobrepor o texto.
   - Verificação: Playwright em 390 px e em 1280 px, conferindo que não há rolagem horizontal (CA-09).
   - Depende de: 2.

5. **Conteúdo do site** — `src/content/site.ts` (novo)
   - O conteúdo real, do tipo `PortfolioContent`.
   - Projetos e experiência ficam vazios. O GitHub vem do repositório. Os textos que eu escrevi
     ficam marcados com `// REVISAR`.
   - Depende de: 1.

6. **Home de verdade** — `src/pages/HomePage.tsx`
   - Usa o `PortfolioTemplate` com o conteúdo de `src/content/site.ts`.
   - Ganha o "Pular para o conteúdo", a região `<main>` e o rodapé (CA-01, CA-12).
   - Testes: `src/App.test.tsx`.
   - Depende de: 2, 5.

7. **SEO** — `index.html`
   - Meta description e Open Graph: título, descrição, tipo e idioma (CA-11).
   - Depende de: nada.

8. **Docs** — `README.md` (troca a linha "O projeto ainda não tem código") e
   `design-system/README.md` (conteúdo por prop).
   - Depende de: 2, 5.

9. **Sem stack nem especialidades** (CA-14, CA-15). Arquivos: `PortfolioTemplate.tsx` e `SiteNav.tsx`
   (prop `links`), `src/content/site.ts` e os testes.
   - `PortfolioTemplate` não renderiza a `StackSection` quando os quatro blocos estão vazios, e passa
     ao `SiteNav` só os itens de seções que existem.
   - No conteúdo, "Sobre" passa a falar só de quem o dono é e da formação.
   - Depende de: 2, 5.

## Riscos e decisões para você revisar

- **D1 — Conteúdo por prop.** As seções do template passam a receber o conteúdo em vez de lê-lo
  fixo. O exemplo continua como padrão, e o showcase não muda.
- **D2 — Textos provisórios meus.** O "Sobre", a stack (React, TypeScript, Tailwind, Vite) e a
  formação (T.I.) partem do que eu sei sobre você. Ficam marcados com `// REVISAR` até você
  confirmar ou trocar.
- **D3 — Contatos.** Só o GitHub vem preenchido (`github.com/matheusrv0`, o mesmo do repositório).
  E-mail, WhatsApp, LinkedIn e Instagram ficam vazios, e portanto escondidos, até você me passar.
- **D4 — Componentes do 21st.dev depois.** Eles costumam trazer cores e medidas cruas, e o lint do
  design system bloqueia isso. Cada um vai precisar ser adaptado aos tokens na hora de entrar.
- Nenhuma dependência nova.

## Notas da implementação

- **Tarefa 4 (celular):** para caber em 360px, alguns tokens viraram `clamp()`. No desktop o valor
  continua o mesmo; no celular ele diminui.
  - Hero: `--fs-hero`, mínimo de 72px para 56px. O DESIGN.md foi atualizado antes.
  - Quadro de seleção: `--fs-frame-title`, `--frame-pad`, `--frame-reserve` (120px no desktop, 80px no
    celular) e `--frame-label-offset`, que agora é derivado da reserva.
  - `--profile-body-pad` e os `--tpl-*` de espaçamento.
  - Tokens novos: `--nav-item-pad-x-sm` e `--tpl-case-image-col`.
  - No celular, o botão da marca e a pilha de cards da Stack ficam escondidos.
- **Case:** a ordem passou a ser título, texto, imagens, paleta e métricas, link, crédito. Antes era um
  mosaico fixo de 3 colunas, que não cabia no celular.
- **Botão "abrir" do projeto:** ganhou `aria-label="Abrir <nome>"`, para não ser confundido com o filtro
  de mesmo texto.
- **Fora do escopo:** a página `/design-system` em si continua pensada para computador. O template
  embutido nela funciona no celular.
