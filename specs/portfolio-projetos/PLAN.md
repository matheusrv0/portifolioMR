# PLAN — Vitrine de projetos

Status: **substituído** em 2026-12-03 pelo [`portfolio-site`](../portfolio-site/PLAN.md) (não executado) · SPEC: [`SPEC.md`](SPEC.md)

## Tarefas (na ordem)

1. **Campo de status** — `design-system/templates/portfolio/data.ts`
   - O `PortfolioProject` ganha `status?: string`, para a etiqueta "Em desenvolvimento" (PV-06).
   - Depende de: nada.

2. **Vitrine** — `design-system/templates/portfolio/ProjectsGrid.tsx`
   - Troca os cards de texto com filtro por uma grade de `ProjectCard` (componente que já existe):
     imagem, nome e tipo, sem inclinação. A grade usa 2 colunas a partir de 768 px e 1 abaixo disso
     (PV-01, PV-02, PV-05).
   - O card inteiro é clicável e funciona pelo teclado (PV-04).
   - Saem o rótulo "Direcionamento de Projetos" e as pílulas de filtro.
   - Depende de: 1.

3. **Espaço reservado neutro** — `design-system/components/surfaces/ProjectCard.tsx`
   - Sem imagem, o card mostra o gradiente sem o texto "screenshot do site" (PV-03).
   - Testes: `surfaces.test.tsx`.
   - Depende de: nada.

4. **Status no case** — `CaseView.tsx`
   - Mostra a etiqueta de status junto ao tipo e ao ano (PV-06). O botão "Ver site no ar" já existe
     (PV-07).
   - Depende de: 1.

5. **Projetos no conteúdo** — `src/content/site.ts`
   - Os 7 projetos, na ordem abaixo, com nome, tipo, ano, uma frase factual tirada do README e o
     link quando houver. Sem imagens por enquanto. Textos marcados com REVISAR.
     1. Komune — aplicativo. Não achei o código neste computador: o texto fica para o dono
        preencher.
     2. MetaNutri — software de nutrição.
     3. Sports Hub — loja online, no ar em sports-hub.fly.dev.
     4. MCR Receptivo — site e catálogo de passeios, com painel administrativo.
     5. ROC Natal — portal interno.
     6. ROC Natal — site institucional, no ar em rocnatal.com.br.
     7. Design Brasil Eventos — site, em desenvolvimento.
   - Depende de: 1.

6. **Testes e docs**
   - `PortfolioTemplate.test.tsx` (um teste por PV) e `src/App.test.tsx`.
   - `design-system/README.md` (seção do template).
   - Verificação no Playwright em 375 px e 1440 px.
   - Depende de: 2 a 5.

## Riscos e decisões para você revisar

- **R1 — O showcase muda junto.** A vitrine substitui a grade antiga no template, então o
  `/design-system` também perde o filtro. O estado "selecionado" do botão continua demonstrado na
  seção Button.
- **R2 — Sem imagens, a vitrine fica com cards cinza.** Depois desta entrega, o próximo passo é tirar
  prints dos sites que estão no ar e pedir a você prints dos sistemas internos (ROC portal, MetaNutri,
  Komune).
- **R3 — Clientes.** Os dois projetos da ROC estão em outra conta do GitHub (do cliente). Listar no
  portfólio é decisão sua; por padrão, eles entram.
- Nenhuma dependência nova.
