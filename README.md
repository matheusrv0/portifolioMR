# Portfólio MR

Portfólio pessoal. Ainda em construção.

## Stack

- React 18 + TypeScript
- Tailwind CSS
- Vite
- Vitest + Testing Library e Playwright para os testes

## Status

A página inicial é o site do protótipo aprovado (SPEC [`portfolio-site`](specs/portfolio-site/SPEC.md)):
Início, Sobre, Sites, Sistemas e aplicativos e Contato. Faltam a foto, os vídeos dos sistemas, alguns
contatos e o texto do Komune. Todo o conteúdo fica em [`src/content/site.ts`](src/content/site.ts);
trechos marcados com `REVISAR` esperam esses dados.

## Design system

A interface sai de uma biblioteca própria, em [`design-system/`](design-system/README.md).

- **[`DESIGN.md`](DESIGN.md)** é o contrato visual e a fonte da verdade dos tokens (cores, tipografia,
  espaçamento, raios).
- **`/design-system`** é a rota que mostra a biblioteca inteira, com todos os estados e os dois temas.
- O mapa da biblioteca, como criar componentes e onde ficam as referências visuais originais estão em
  [`design-system/README.md`](design-system/README.md).

```bash
npm install
npm run dev     # http://localhost:5173/design-system
npm run check   # typecheck + lint + testes + build
```
