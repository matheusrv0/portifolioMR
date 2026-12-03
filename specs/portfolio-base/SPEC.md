# SPEC — Base do portfólio

Status: **aprovado em 2026-12-02** · CA-14 e CA-15 acrescentados a pedido do dono (sem stack nem
especialidades; só quem ele é e a formação).

> **Nota (2026-12-03):** a [`portfolio-site`](../portfolio-site/SPEC.md) substitui a CA-01, a CA-03, a
> CA-04/05, a CA-08 e a CA-14. As demais continuam valendo (ver "Relação com as specs anteriores" lá).

## Objetivo

Trocar a página provisória ("Em construção") pelo portfólio de verdade, montado com o design system.
Todo o conteúdo (textos, contatos, stack, projetos) fica em um único arquivo, para o dono editar
sem mexer em componentes. A base precisa funcionar bem **antes** de existir qualquer projeto
cadastrado, e precisa aceitar seções novas depois (componentes do 21st.dev) sem refazer o resto.

## Critérios de aceite

| ID | Dado (Given) | Quando (When) | Então (Then) |
|---|---|---|---|
| CA-01 | um visitante | abre `/` | vê o portfólio: abertura, Sobre, Stack, Projetos e Contato, nessa ordem. Não vê mais "Em construção". |
| CA-02 | o dono quer trocar um texto, contato ou projeto | edita o arquivo de conteúdo | a página mostra a mudança sem nenhuma alteração em componente. |
| CA-03 | a lista de projetos está vazia | o visitante chega em Projetos | vê uma mensagem de "em breve". Não vê filtros, cards vazios, nem a pilha de cards na seção Stack. |
| CA-04 | existe ao menos um projeto | o visitante abre um projeto | vê o case com nome, tipo, ano, tecnologias e texto; o botão "Projetos" volta para a lista. |
| CA-05 | um projeto sem imagens, paleta ou métricas | o case abre | só aparecem os blocos que têm conteúdo. Nenhum "screenshot · ..." de mentira. |
| CA-06 | um contato não preenchido (e-mail, WhatsApp, GitHub, LinkedIn, Instagram) | a página carrega | o botão e a linha desse contato não aparecem. Sem nenhum contato, o fechamento mostra só o texto. |
| CA-07 | um contato preenchido | o visitante clica nele | abre o destino certo: `mailto:`, `wa.me`, perfil do GitHub/LinkedIn/Instagram (redes em nova aba). |
| CA-08 | um visitante | clica em Sobre, Stack, Projetos ou Contato no menu | a página rola até a seção e o item fica marcado como ativo. |
| CA-09 | uma tela de celular (360 a 430 px de largura) | o visitante percorre a página inteira e um case | nada vaza para os lados (sem rolagem horizontal), o menu cabe na tela e os textos ficam legíveis. |
| CA-10 | a home publicada | alguém lê o conteúdo | não existe empresa, projeto, métrica ou contato inventado. Texto que o dono ainda não confirmou fica marcado no arquivo de conteúdo. |
| CA-11 | um buscador ou app de mensagem | lê a página | encontra título, descrição e prévia de compartilhamento (Open Graph) em pt-BR. |
| CA-12 | quem navega por teclado ou leitor de tela | entra na página | tem "Pular para o conteúdo", foco visível e regiões marcadas (cabeçalho, navegação, conteúdo principal, rodapé). |
| CA-13 | a rota `/design-system` | é aberta | continua mostrando o template com o conteúdo de exemplo, como hoje. |
| CA-14 | experiência, stack, especialidades e formação estão todas vazias | a página carrega | a seção Stack inteira some, e o item "Stack" sai do menu. A página fica: abertura, Sobre, Projetos, Contato. |
| CA-16 | qualquer texto da home | alguém lê | o tom é profissional e afirmativo, sem conversar com quem lê: nada de "bem-vindo", "você", "aqui você encontra", "se acompanhou até aqui", "obrigado", "volte em breve". |
| CA-15 | o conteúdo do site | alguém lê a home | ela diz quem o dono é e a formação dele, no "Sobre". Não lista linguagens, ferramentas nem especialidades. |

## Casos de borda

- **Vazio:** sem projetos (CA-03), sem contatos (CA-06), sem experiência profissional (o bloco
  "Experiência" some), case sem imagens (CA-05).
- **Erro:** case de um projeto que não existe mostra "Projeto não encontrado" e o botão de voltar.
- **Texto longo:** nome de projeto ou de tecnologia grande quebra linha, não estoura o card.
- **Movimento reduzido:** quem pede menos animação no sistema não vê rolagem suave nem transições.

## Fora de escopo

- Os projetos reais (o dono cadastra depois).
- Componentes do 21st.dev (entram depois, como seções novas).
- Publicar na internet, domínio, formulário de contato, blog, inglês, analytics.
- Endereço próprio por case (o case abre na mesma página, como no template).
