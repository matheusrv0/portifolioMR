# SPEC — Site do portfólio (versão do protótipo aprovado)

Status: **aprovado em 2026-12-03** · Referência visual: protótipo aprovado no Claude Artifact
(<https://claude.ai/artifact/AN9Uqknfz4KLthEdgzWq9z>, versão `1796270324-3247`, 2026-12-03).

Mudanças pedidas pelo Matheus em 2026-12-03, depois de ver o site:
- O site fica sem frase de efeito ("Sites, sistemas e aplicativos."): sai do Início (S-02, S-03) e do
  rodapé (S-12).
- A rolagem com a roda do mouse passa a deslizar (S-24).

## Objetivo

Levar para o código o site que foi aprovado no protótipo: uma página única, com seções de tela inteira,
muito movimento sincronizado com a rolagem e com o mouse, e uma página de projeto que sobe por cima do
site. O visual e o movimento do protótipo são a referência; em caso de dúvida, vale o protótipo.

## Relação com as specs anteriores

- **`portfolio-base`**: continuam valendo a CA-02 (aqui, S-21), a CA-06/07 (contatos), a CA-09 (aqui,
  S-19), a CA-10, a CA-11, a CA-12 (aqui, S-20), a CA-13, a CA-15 e a CA-16. São **substituídas** por esta
  spec a CA-01 (ordem das seções), a CA-03 (sem projetos), a CA-04/05 (página do projeto), a CA-08 (menu) e
  a CA-14 (seção Stack, que deixa de existir).
- **`portfolio-projetos`** (rascunho, grade de 2 colunas): **substituída** por esta spec.

## Critérios de aceite

### Estrutura e navegação

| ID | Dado (Given) | Quando (When) | Então (Then) |
|---|---|---|---|
| S-01 | um visitante | abre `/` | vê, nesta ordem: Início, Sobre, Sites, Sistemas e aplicativos e Contato. Enquanto uma seção está em foco, ela ocupa a tela inteira. |
| S-14 | qualquer ponto da página | o visitante abre o menu e escolhe INÍCIO, SOBRE, PROJETOS, SISTEMAS ou CONTATO | a página rola até a seção e o menu fecha. O item da seção atual fica destacado. |
| S-15 | qualquer tela | o visitante usa o interruptor de tema | o site inteiro, inclusive a página do projeto, troca entre escuro e claro. A escolha fica salva para a próxima visita. |
| S-17 | qualquer ponto da página | o visitante rola | uma barra fina no topo mostra quanto da página já foi percorrido. |

### Início

| ID | Dado (Given) | Quando (When) | Então (Then) |
|---|---|---|---|
| S-02 | a página abrindo | o Início aparece | o nome MATHEUS / RONDON surge letra a letra, saindo do desfoque. Entre as duas linhas fica a foto em pílula, e dentro dela a linha de cima aparece em contorno. Embaixo aparece uma seta para a próxima seção. Não há frase de efeito. |
| S-03 | o Início na tela | o visitante rola | as duas linhas do nome se afastam para os lados, a foto cresce e a seta some. |
| S-02b | nenhuma foto cadastrada | o Início e o Contato aparecem | a pílula mostra uma silhueta neutra, sem texto. |

### Sobre

| ID | Dado (Given) | Quando (When) | Então (Then) |
|---|---|---|---|
| S-04 | o Sobre na tela | o visitante rola | aparece "Opa!" em tamanho grande. As palavras do texto acendem uma a uma, e as palavras de destaque (formação e inteligência artificial) ficam na cor de acento. Depois surgem três informações: Formação, Atuação e Processo. No pé da seção corre uma faixa com "Sites — Sistemas — Aplicativos". |

### Sites

| ID | Dado (Given) | Quando (When) | Então (Then) |
|---|---|---|---|
| S-05 | projetos cadastrados | a seção Sites aparece e o visitante rola | os projetos formam uma pilha de telas. A cada trecho de rolagem, a tela da frente tomba para trás e revela a próxima. Ao lado ficam o número, o tipo, o nome, o texto, o ano e a etiqueta de status do projeto da frente. Um contador ("01 / 05") e marcadores mostram qual projeto está na frente. |
| S-06 | a seção Sites | o visitante clica no marcador de um projeto | a rolagem vai até o ponto em que aquele projeto fica na frente. |
| S-07 | um projeto na frente | o visitante clica na tela dele ou em "Ver projeto" | abre a página daquele projeto. |

### Página do projeto

| ID | Dado (Given) | Quando (When) | Então (Then) |
|---|---|---|---|
| S-08 | um projeto | a página dele abre | ela sobe por cima do site e mostra: número, tipo e ano; o nome em tamanho grande; o texto; as linhas Tipo, Ano e Status (Status só se houver); a tela do computador numa moldura de navegador com o endereço; e a tela do celular sobreposta. O botão "Ver site no ar" só aparece quando o projeto tem link, e abre em nova aba. |
| S-09 | a página de um projeto aberta | o visitante clica em "Próximo projeto" | ela mostra o projeto seguinte. Depois do último, volta ao primeiro. |
| S-09b | a página de um projeto aberta | o visitante clica em "Projetos" ou aperta Esc | a página fecha, o site continua no mesmo ponto da rolagem e o foco volta para onde estava. |

### Sistemas e aplicativos

| ID | Dado (Given) | Quando (When) | Então (Then) |
|---|---|---|---|
| S-10 | sistemas cadastrados | o capítulo de um sistema aparece e o visitante rola | um painel colorido se abre do centro até a tela inteira, com o aparelho dentro (celular para aplicativo, navegador para sistema). Surgem o tipo, o nome e o texto, e uma barra de tempo avança com a rolagem. |
| S-11 | um sistema com vídeo cadastrado | o visitante rola para frente ou para trás | o vídeo avança e volta junto com a rolagem, e o tempo mostra a posição real do vídeo. |
| S-11b | um sistema sem vídeo | o capítulo aparece | uma animação de demonstração ocupa a tela do aparelho e acompanha a rolagem. A legenda diz "Vídeo · em gravação". |

### Contato

| ID | Dado (Given) | Quando (When) | Então (Then) |
|---|---|---|---|
| S-12 | o Contato na tela | a seção aparece | o nome corre numa faixa grande. Aparecem o título "Contato" com a foto pequena, a frase "Disponível para novos projetos e oportunidades.", uma linha para cada contato preenchido e o rodapé com "© 2026 Matheus Rondon" e "Voltar ao topo". |
| S-13 | um contato (e-mail, WhatsApp, LinkedIn, GitHub, Instagram) | está vazio / está preenchido | vazio: a linha não aparece. Preenchido: a linha leva ao destino certo (`mailto:`, `wa.me`, perfis em nova aba). Vale a CA-06/07 da base. |

### Movimento, acessibilidade e celular

| ID | Dado (Given) | Quando (When) | Então (Then) |
|---|---|---|---|
| S-16 | um computador com mouse | o visitante mexe o mouse | o nome, a foto, a pilha de telas e os aparelhos se deslocam e inclinam de leve, seguindo o mouse com atraso suave. Um cursor em anel acompanha o mouse e vira um círculo com "Abrir" sobre a tela da frente da pilha. Em tela de toque, não há cursor próprio. |
| S-18 | o sistema pedindo menos movimento | o visitante usa o site | não há animações automáticas (faixas correndo, seta pulando, letras saindo do desfoque), nem movimento pelo mouse, nem rolagem suave. Todo o conteúdo continua visível e legível, e a rolagem ainda avança as seções. |
| S-24 | um computador com mouse de roda ou touchpad | o visitante rola | a página desliza de forma contínua, sem saltos de um clique da roda para o outro, e as seções presas à tela andam junto, sem trancos. Teclado, barra de rolagem, menu e links continuam funcionando como sempre. Com a página do projeto aberta, a roda rola só ela. Em tela de toque, a rolagem é a do próprio aparelho. |
| S-19 | um celular (360 a 430 px de largura) | o visitante percorre o site e abre um projeto | nada vaza para os lados, as colunas viram uma só, os textos ficam legíveis, o menu cabe na tela e nada essencial fica atrás da barra do navegador. |
| S-20 | quem navega por teclado ou leitor de tela | usa o site | existe "Pular para o conteúdo"; o foco é visível em tudo que é clicável; o nome tem título legível ("Matheus Rondon") mesmo animado letra a letra; a página do projeto é um diálogo: o foco entra nele, o Tab não volta para o site atrás e o Esc fecha. |

### Conteúdo e tom

| ID | Dado (Given) | Quando (When) | Então (Then) |
|---|---|---|---|
| S-21 | o dono quer trocar um texto, projeto, sistema, contato, a foto ou um vídeo | edita o arquivo de conteúdo | a página muda sem nenhuma alteração em componente. Projetos e sistemas podem ser de 0 a N. |
| S-22 | qualquer texto do site | alguém lê | o tom é profissional e afirmativo, sem conversar com quem lê (CA-16 da base). O site não lista linguagens nem ferramentas (CA-15 da base). |
| S-23 | a rota `/design-system` | é aberta | continua mostrando o template antigo, como hoje (CA-13 da base). |

## Casos de borda

- **Vazio:**
  - Sem projetos, a seção Sites e o item PROJETOS do menu somem. O mesmo vale para Sistemas.
  - Com um projeto só, a pilha tem uma tela e não há marcadores.
- **Imagem:**
  - Projeto sem a tela do celular mostra só a moldura do computador. Sem imagem nenhuma, a moldura fica com
    fundo neutro, sem texto técnico.
  - Imagem que não carrega mantém o tamanho do espaço e não quebra o layout.
- **Vídeo:** um vídeo que não carrega (link errado, demora) não mostra erro: a animação de demonstração
  continua no lugar.
- **Texto longo:** o nome de um projeto grande (ex.: "Designer Brasil Eventos") quebra a linha sem estourar.
- **Cliques rápidos:** abrir, fechar e "Próximo projeto" em sequência rápida não travam a página nem
  misturam dois projetos.
- **Menu:** abrir um projeto fecha o menu.
- **Redimensionar ou girar o celular:** as seções se reajustam ao novo tamanho.
- **Movimento reduzido:** coberto em S-18.

## Fora de escopo

- A foto real, os vídeos reais, o e-mail, o WhatsApp, o LinkedIn e a descrição do Komune. O dono manda
  depois, e eles entram só no arquivo de conteúdo.
- Endereço próprio para cada projeto (link direto para um case).
- Mostrar o template novo dentro do `/design-system`.
- Biblioteca de rolagem (Lenis ou parecida): a rolagem lisa da S-24 é feita no próprio código do site.
- Publicar na internet, domínio, analytics, versão em inglês.
