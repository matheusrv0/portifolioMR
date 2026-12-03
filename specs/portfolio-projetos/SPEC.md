# SPEC — Vitrine de projetos

Status: **substituída** em 2026-12-03 pela [`portfolio-site`](../portfolio-site/SPEC.md) (nunca foi aprovada nem
implementada; fica só como histórico) · Depende de: [`../portfolio-base/SPEC.md`](../portfolio-base/SPEC.md)

## Objetivo

Mostrar os projetos do portfólio como uma vitrine visual: cards grandes com imagem, nome e tipo,
todos juntos numa lista só. O clique abre a página do projeto. O tom segue a CA-16 da base:
profissional e afirmativo, sem conversa com quem lê.

## Decisões do dono (2026-12-03)

- Layout: **vitrine com imagens**, 2 cards por linha no computador e 1 no celular.
- **Tudo junto**, sem separar por tipo e sem filtro.
- Clique: **abre a página do projeto**, com imagens, descrição e o link do site no ar quando existir.

## Critérios de aceite

| ID | Dado (Given) | Quando (When) | Então (Then) |
|---|---|---|---|
| PV-01 | projetos cadastrados | o visitante chega em Projetos | vê um card por projeto, na ordem do arquivo de conteúdo, cada um com imagem, nome e tipo. |
| PV-02 | um computador (≥ 768 px) | a vitrine aparece | mostra 2 cards por linha. No celular, 1 por linha, sem rolagem para os lados. |
| PV-03 | um projeto sem imagem | o card aparece | mostra um espaço reservado neutro, do mesmo tamanho, sem texto técnico como "screenshot". |
| PV-04 | um card | o visitante clica nele, ou usa Enter/Espaço pelo teclado | abre a página daquele projeto. "Projetos" volta para a vitrine. |
| PV-05 | a vitrine | aparece | não tem filtro, nem pílulas de tecnologia, nem lista de linguagens. |
| PV-06 | um projeto em andamento | o card e a página aparecem | uma etiqueta "Em desenvolvimento" indica isso. |
| PV-07 | um projeto com site no ar | a página dele abre | há um botão para o site, que abre em nova aba. Sistema interno, sem link, não mostra o botão. |
| PV-08 | nenhum projeto | a seção aparece | mostra uma frase neutra ("Em breve."). Esse comportamento já existe e continua. |

## Casos de borda

- Nome longo (ex.: "Design Brasil Eventos") quebra a linha dentro do card, sem estourar.
- Número ímpar de projetos: o último card fica sozinho na linha, com o mesmo tamanho dos outros.
- Imagem que não carrega: o card mantém o tamanho e não quebra o layout.

## Fora de escopo

- As imagens reais de cada projeto. Entram depois: prints dos sites no ar e prints que o dono mandar.
- Textos finais de cada projeto. Os de agora são curtos, tirados dos READMEs, e ficam marcados com REVISAR.
- Categorias, filtro, busca, ordenação.
