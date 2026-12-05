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

## Correções depois da entrega (2026-12-03)

Pedido do Matheus depois de ver o site: o movimento estava travado, o "Opa!" invadia o texto do Sobre e
havia um fundo escuro em retângulo atrás da foto aberta. Nenhum critério da SPEC muda; são defeitos
contra S-03 e S-04 e contra o próprio movimento.

Medição antes da correção (Playwright, 1637 × 814, rolando cada seção por 4 s):
- O Início ocupava 42% do processador gráfico. A pílula da foto cresce 3,2× e era redesenhada a cada
  quadro, junto com a sombra borrada.
- A pilha de Sites e o primeiro capítulo de Sistemas tinham quadros de até 24 ms; em tela de 144 Hz,
  cada quadro tem 7 ms.

Tarefas, na ordem:

15. **"Opa!" sem invadir o texto (S-04)**
    - Arquivo: `site.css`.
    - A coluna do "Opa!" nunca fica mais estreita que a palavra, como já é no Contato. A inclinação do
      itálico entra na conta.
16. **Foto do Início sem redesenho nem retângulo escuro (S-03)**
    - Arquivos: `HeroSection.tsx` e `site.css`.
    - A foto ganha camada própria (`will-change: transform`).
    - A sombra sai da pílula e vira uma camada separada, que some enquanto a foto cresce. Assim, a sombra
      não é mais ampliada 3,2×, e é a sombra ampliada a causa mais provável do retângulo escuro.
17. **Camada própria para o que muda a cada quadro**
    - Arquivo: `site.css`.
    - Itens: o escurecimento das telas da pilha, o texto, o tempo e a barra do painel de Sistemas, e as
      barras do gráfico de demonstração.
    - Mudar a opacidade ou o tamanho deles deixa de repintar a tela inteira junto.
18. **Laço mais leve e com o mesmo ritmo em qualquer tela**
    - Arquivos: `motion/math.ts`, `motion/frame.ts` e os componentes que usam `useFrame`.
    - A suavização passa a contar tempo, não quadros. Hoje ela anda 2,4× mais rápido em tela de 144 Hz
      e dá trancos quando um quadro atrasa.
    - Seções longe da tela param de trabalhar (`IntersectionObserver`). Quando voltam para perto,
      encostam no alvo de uma vez, ainda fora da vista.
    - Nas listas (palavras do Sobre, telas da pilha), o estilo só é escrito quando o valor muda.
19. **Validação**
    - `npm run check`.
    - Repetir a medição por seção e comparar com a de antes.
    - Prints no Playwright em 1470 e 1637 de largura e em 390.

### Resultado (2026-12-03)

- `npm run check` verde: 410 testes, lint sem avisos, build.
- A medição achou mais quatro pontos de redesenho, que entraram na tarefa 17:
  - as linhas do nome no Início, que andam frações de pixel e eram redesenhadas em todo quadro;
  - a frase e a seta do Início, que somem com a rolagem;
  - a barra de progresso, que repintava o menu junto;
  - o cabeçalho de seção, que fica por cima da pilha 3D.
- Também entrou a seta do Início. Ela pulava no `svg` e com `var()` nos quadros-chave, e essa animação
  rodava no processador principal o tempo todo. Agora pula no link, em porcentagem (14% de 44 px ≈ 6 px),
  e o token `--site-bob` saiu.
- Uso do processador gráfico rolando cada seção (antes → depois):
  - Início: 42% → 0%;
  - Sites: 13% → 3–4%;
  - Sobre: 2% → 3–4%;
  - Contato: 1% → 0%;
  - Sistemas: 6–8% → 9–12%. A medição com e sem as camadas novas, na mesma sessão, deu 12–20% sem elas.
- O pior quadro do Início caiu de 14 ms para 1–3 ms.
- Com a página no topo, só o Início trabalha; as outras seções esperam chegar perto.
- O "Opa!" fica a cerca de 30 px do texto em 1470 px de largura, mesmo com o mouse no canto direito.
- Uma foto de teste no lugar da silhueta sai igual com e sem a camada própria: não borra ao crescer.

Diferenças e limites, para revisar:
- **A sombra da foto some no Início aberto.** No protótipo, ela crescia junto com a foto.
- **O retângulo escuro não apareceu no navegador de teste.** A causa provável, a sombra ampliada, foi
  removida, mas a confirmação depende do navegador do Matheus.
- **O painel de Sistemas ainda repinta a cada quadro.** O recorte que abre o painel (`clip-path`) é
  repintado pelo navegador; trocar a técnica mudaria o desenho do efeito.
- **Os marcadores da pilha repintam o cabeçalho ao trocar de projeto.** A transição de largura dura uns
  200 ms a cada troca.

## Segunda rodada (2026-12-03): sem frase e rolagem lisa

Pedido: tirar as frases de efeito e deixar o site "totalmente liso". Medição antes da mudança
(Playwright, roda do mouse com 12 cliques seguidos): a página pula 100 px num único quadro e fica parada
nos 13 seguintes. São 12 quadros andando e 134 parados. O desenho já roda a 144 quadros por segundo; o
tranco vem da rolagem em degraus.

20. **Sem frase de efeito (S-02, S-03, S-12)**
    - Arquivos: `content.ts` (sai o campo `tagline`), `HeroSection.tsx`, `SiteTemplate.tsx`, `site.css`,
      `src/content/site.ts`, os testes, `DESIGN.md` e os tokens (`site-tagline`, `--site-tagline-bottom`).
21. **Rolagem lisa (S-24)**
    - Arquivos: `motion/scroll.ts` + `scroll.test.ts` (novo), `motion/frame.ts`.
    - A roda do mouse deixa de rolar direto. Ela move um alvo, e o laço desliza a página até ele, no começo
      de cada quadro e antes das seções. Assim, tudo anda no mesmo quadro.
    - A roda fica com o navegador quando:
      - o sistema pede menos movimento (S-18);
      - o Ctrl está apertado (zoom);
      - o gesto é para os lados;
      - a página do projeto está aberta;
      - o mouse está sobre algo que rola sozinho.
    - Se alguém rolar por fora no meio do deslize (teclado, barra de rolagem, menu, marcador), o deslize
      para e quem rolou manda.
    - Sem biblioteca nova (D2 continua valendo).
22. **Nenhuma leitura de layout por quadro**
    - Arquivos: `motion/frame.ts` e as seções.
    - Hoje cada seção, e o menu (5×), mede a si mesma com `getBoundingClientRect` em todo quadro, entre uma
      escrita de estilo e outra, e isso força o navegador a recalcular o estilo várias vezes por quadro.
    - Passa a existir `boxOf`, que mede uma vez e só mede de novo quando a página muda de tamanho
      (`ResizeObserver`). O quadro recebe o `scrollY` já lido.
23. **Relógio de Sistemas sem renderizar o React**
    - O tempo (`00:03`) é escrito direto no DOM, sem renderizar o capítulo e a demonstração a cada segundo.
24. **Validação**
    - `npm run check`.
    - Repetir a medição da roda: quadros parados durante a rolagem devem ir a zero.
    - Medir por seção de novo.
    - Conferir no Playwright: teclado, menu, marcadores e página do projeto continuam rolando certo.
