# AGENTS.md — portfólio MR

Site-portfólio de Matheus Rondon. React 18 + TypeScript strict + Vite 8 + Tailwind v4 + shadcn/ui.
Idioma do projeto (código, UI, docs, commits): português do Brasil.

## Comandos

| Comando | O que faz |
|---|---|
| `npm run dev` | servidor local; a biblioteca inteira fica em `/design-system` |
| `npm run check` | typecheck + lint + testes + build — rode antes de dizer que terminou |
| `npm run lint` | oxlint (com a regra de aderência ao design system) + `designmd lint DESIGN.md` |
| `npm test` | Vitest (o script normaliza `c:`/`C:` no Windows; use ele, não `npx vitest`) |

## Design system (obrigatório)

- **`DESIGN.md` (raiz, versionado) é o contrato visual e a fonte da verdade dos tokens.** Mudou um
  token? Mude no DESIGN.md primeiro, depois em `design-system/tokens/*.css`; o teste de paridade
  (`design-system/tokens/tokens.test.ts`) falha se os dois divergirem.
- **Toda UI nova sai de `design-system/`**, importada por `@ds` (`import { Button, Card } from '@ds'`).
  Não importe arquivos internos (`@ds/components/...`) de fora da pasta.
- **Nada de cor, fonte, espaçamento ou raio cru** (`#fff`, `rgba()`, `12px`, `font-family`). Use
  as classes do tema (`bg-page`, `text-fg-body`, `p-5`, `rounded-pill`) ou `var(--token)`. A paleta e a
  escala padrão do Tailwind estão desligadas. O lint bloqueia valores crus e props que os componentes
  não têm.
- Faltou um valor: crie o token (DESIGN.md + CSS, ou `tokens/components.css` para medidas de
  componente) antes de usar.
- **Mapa da biblioteca, como criar um componente e onde ficam os HTMLs de referência:**
  [`design-system/README.md`](design-system/README.md). As referências visuais originais ficam em
  `design-system/reference/` (congeladas; não edite nem importe).

## Convenções

- Metodologia SDD: spec (`specs/<feature>/SPEC.md`) e plano aprovados antes de código de feature.
- Componentes funcionais, um por arquivo, export nomeado. Sem `any` sem comentário explicando.
- Estado local primeiro. Sem dependência nova sem pedir.
- Testes ao lado do código (`*.test.tsx`), um por variante/estado ou critério de aceite.
- Commits em Conventional Commits.
- Não crie arquivo só por criar; `graphify-out/` é saída gerada (já no `.gitignore`).
