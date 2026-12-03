# PLAN — Site do portfólio (versão do protótipo aprovado)

Status: **aprovado em 2026-12-03** · SPEC: [`SPEC.md`](SPEC.md)

Cada tarefa termina com `npm run check` verde e pode virar um commit sozinha.

## Visão geral

O site novo vira um template próprio, `design-system/templates/site/`, exportado por `@ds` como
`SiteTemplate`. O template antigo (`templates/portfolio/`) continua existindo só para o `/design-system`
(S-23). A home passa a usar o `SiteTemplate` com o conteúdo de `src/content/site.ts`.

O movimento usa o mesmo método do protótipo:

- Um laço único de animação (`requestAnimationFrame`) lê a rolagem e o mouse e move os elementos direto
  no DOM, sem renderizar o React a cada quadro.
- O React só renderiza quando algo discreto muda: o projeto da frente, o segundo do vídeo, o menu ou o
  diálogo.
- As contas do movimento ficam em funções puras e testáveis: pilha, abertura do painel, palavras
  acesas e tempo do vídeo.

## Tarefas (na ordem)

1. **Tokens do site**
   - Arquivos: `DESIGN.md`, `design-system/tokens/colors.css`, `typography.css` e `components.css`.
   - Cores semânticas `site-*`, com versão escura e clara: fundo, fundo alternado, texto, texto
     apagado, fios, acento, nome, menu, cartão, halo, anel, contorno e trilho do interruptor. A paleta
     é a da marca; os valores vêm do protótipo.
   - Tamanhos de texto `site-*`: nome, Opa!, texto do Sobre, faixas, nome do projeto, nome do sistema,
     Contato, título do case, frase do Início, texto, linhas de contato e marca MR.
   - Medidas do template (`--site-*`) e cores dos aparelhos de demonstração (`--mock-*`) vão em
     `components.css`.
   - No `DESIGN.md`:
     - "Voice & Content" passa a dizer tom afirmativo, sem "você", e caixa alta permitida em títulos e
       rótulos (via CSS; o texto fica normal no código).
     - "Motion" ganha os movimentos do site.
   - Verificação: `npm test` (paridade DESIGN.md ↔ CSS) e `npm run lint:design`.
   - Depende de: nada.

2. **Contas do movimento (TDD)**
   - Arquivos: `design-system/templates/site/motion/math.ts` + `math.test.ts`.
   - Funções:
     - progresso de uma seção presa na tela;
     - suavização (smoothstep);
     - posição de cada tela da pilha;
     - projeto da frente;
     - ponto de rolagem de cada marcador (S-06);
     - abertura do painel (recorte);
     - palavras acesas;
     - relógio `00:12`.
   - Depende de: nada.

3. **Laço de animação**
   - Arquivos: `motion/frame.ts` + `frame.test.ts`.
   - Um `requestAnimationFrame` só para o site inteiro. As seções se inscrevem com o hook `useFrame`.
   - Guarda o mouse suavizado e a posição do cursor, e detecta "menos movimento" (S-18).
   - Inclui um pequeno estado global para o rótulo do cursor ("Abrir").
   - Depende de: 2.

4. **Tipo do conteúdo**
   - Arquivos: `templates/site/content.ts` + `content.test.ts`.
   - Tipos:
     - `SiteContent`: nome, frase, sobre (texto com destaques, três informações, faixa), contatos,
       rodapé, foto;
     - `SiteProject`: nome, tipo, ano, status, texto, link, endereço, imagens do computador e do
       celular;
     - `SiteSystem`: tipo de aparelho, nome, rótulo, texto, vídeo, cor do painel. Acrescentados na
       implementação: `ghost` (título em contorno ao fundo; o do Portal é "Portal ROC", diferente do
       nome) e `demoTitle` (título da tela de demonstração do navegador, "Requisições de exame").
   - `contactRows()` reaproveita o `contactLinks()` que já existe e formata o valor de cada linha:
     e-mail, telefone, usuário.
   - Depende de: nada.

5. **Casca do site**
   - Arquivos: `SiteTemplate.tsx`, `SiteHeader.tsx`, `ThemeSwitch.tsx`, `ScrollProgress.tsx`,
     `CursorRing.tsx` e `site.css` (efeitos que o Tailwind não expressa bem: contorno de texto, preenchimento
     das linhas no hover, quadros-chave e colunas do celular; só `var(--token)`).
   - Conteúdo da casca: menu com item ativo (S-14), interruptor de tema usando o `ThemeProvider` que já
     existe (S-15), barra de progresso (S-17), cursor (S-16) e "Pular para o conteúdo" (S-20).
   - Testes: `SiteTemplate.test.tsx`.
   - Depende de: 1, 3, 4.

6. **Início**
   - Arquivos: `HeroSection.tsx`, `PhotoPill.tsx` (foto ou silhueta, S-02b).
   - Letras com desfoque, nome em contorno dentro da foto, abertura ao rolar e mouse (S-02, S-03).
   - Depende de: 5.

7. **Sobre**
   - Arquivos: `AboutSection.tsx`, `Marquee.tsx` (faixa usada também no Contato).
   - Palavras acesas, três informações e faixa (S-04).
   - Depende de: 5.

8. **Sites**
   - Arquivo: `SitesSection.tsx`.
   - Pilha 3D, bloco de informações, contador e marcadores (S-05, S-06, S-07).
   - As telas de trás não recebem foco do teclado. O caminho pelo teclado é marcador → "Ver projeto".
   - Depende de: 2, 5.

9. **Página do projeto**
   - Arquivo: `CaseDialog.tsx`.
   - Comportamento:
     - sobe por cima do site;
     - título revelado;
     - molduras de navegador e de celular com parallax;
     - "Ver site no ar" só com link;
     - "Próximo projeto".
   - Diálogo acessível:
     - foco no "Projetos" ao abrir;
     - o resto do site fica `inert` (o Tab não sai);
     - Esc fecha;
     - o foco volta ao botão de origem.
   - Cobre S-08, S-09, S-09b e S-20.
   - Depende de: 8.

10. **Sistemas e aplicativos**
    - Arquivos: `SystemsSection.tsx`, `SystemChapter.tsx`, `PhoneMock.tsx` (feed de demonstração) e
      `BrowserMock.tsx` (painel de demonstração).
    - Painel que abre, aparelho, título em contorno ao fundo e barra de tempo.
    - Com vídeo, o vídeo segue a rolagem. Sem vídeo, ou se o vídeo falhar, aparece a demonstração.
    - Cobre S-10, S-11 e S-11b.
    - Depende de: 2, 5.

11. **Contato**
    - Arquivo: `ContactSection.tsx`.
    - Faixa com o nome, título com foto, linhas de contato só para o que está preenchido, rodapé (S-12,
      S-13).
    - Depende de: 4, 7.

12. **Site real**
    - Exportar o `SiteTemplate` e os tipos em `design-system/index.ts`.
    - Reescrever `src/content/site.ts` no formato novo:
      - os 5 sites e os 2 sistemas do protótipo, com os mesmos textos;
      - o que falta fica vazio e marcado com `REVISAR`.
    - Copiar os 10 prints para `public/projetos/`.
    - `src/pages/HomePage.tsx` passa a usar o `SiteTemplate`.
    - Atualizar `src/App.test.tsx`: S-01, S-21, S-22, S-23 e os critérios da base que continuam valendo.
    - Depende de: 5 a 11.

13. **Documentação e limpeza**
    - `design-system/README.md`: seção "Template do site".
    - `README.md`: só se algo do uso mudar.
    - `specs/portfolio-projetos/*`: marcar como substituída.
    - `specs/portfolio-base/SPEC.md`: nota apontando os critérios substituídos.
    - `.gitignore`: acrescentar `.playwright-mcp/`.
    - Depende de: 12.

14. **Validação**
    - Rodar `npm run check`.
    - No Playwright, em 390 px e 1440 px:
      - sem rolagem para os lados;
      - percorrer as seções;
      - abrir, avançar e fechar um projeto;
      - trocar o tema;
      - comparar com o protótipo.
    - Apontar qualquer diferença entre código e spec.
    - Depende de: 13.

## Riscos e decisões para você revisar

- **D1 — Template novo ao lado do antigo.** O antigo não é apagado: ele continua no `/design-system`
  (S-23). Apagar fica para depois, se você quiser.
- **D2 — Sem `motion` e sem `lenis`.** O protótipo aprovado não usa nenhum dos dois, e o laço próprio
  reproduz o mesmo movimento. Assim, **nenhuma dependência nova** entra. A rolagem "amanteigada" do
  Lenis pode ser testada depois, como passo separado.
- **D3 — Muitos tokens novos.** O protótipo tem dezenas de cores e medidas que não existem no sistema.
  - As de marca (cores `site-*` e tamanhos de texto) entram no `DESIGN.md`.
  - As dos aparelhos de demonstração entram em `components.css`, marcadas como provisórias até os vídeos
    chegarem.
- **D4 — Caixa alta.** O `DESIGN.md` hoje diz "nada em CAIXA ALTA" e "fala com o visitante como
  você". Os dois mudam para bater com o protótipo aprovado e com a CA-16.
- **D5 — Contatos vazios ficam escondidos.** O protótipo mostrava `[SEU E-MAIL]`. No site real, só o
  GitHub aparece até você mandar os outros.
- **D6 — Komune sem descrição.** O parágrafo fica escondido até você mandar o texto. A legenda "Vídeo ·
  em gravação" aparece enquanto não houver vídeo.
- **D7 — Imagens.** Os 10 prints, cerca de 1,6 MB no total, vão para `public/projetos/`, em JPG.
- **D8 — Sem projetos ou sem sistemas, a seção some.** Antes aparecia "Em breve.".
- **D9 — Teste do movimento.** O jsdom não desenha nada, então os testes automáticos cobrem estrutura,
  cliques, teclado e as contas do movimento. O movimento em si é conferido no navegador real, pelo
  Playwright, na tarefa 14.
