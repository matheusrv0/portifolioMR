import type { PortfolioContent } from '@ds'

/*
 * TODO o conteúdo do site fica aqui. Para mudar um texto, um contato ou adicionar um projeto,
 * edite só este arquivo: a página se ajusta sozinha.
 *
 * - Lista vazia ([]) ou contato vazio = o bloco some da página.
 * - Linhas com "REVISAR" são textos provisórios: confirme ou troque pelos seus.
 *
 * Para adicionar um projeto, copie o modelo abaixo para dentro de `projects: [ ... ]`:
 *
 *   {
 *     id: 'meu-projeto',              // sem espaços nem acentos; precisa ser único
 *     name: 'Meu Projeto',
 *     type: 'Site institucional',     // ou Landing page, E-commerce, App...
 *     stack: ['React', 'TypeScript'],
 *     year: '2026',
 *     text: 'O que é o projeto e o que você fez nele.',
 *     bold: 'Uma frase de resultado, em destaque.',            // opcional
 *     link: 'https://meuprojeto.com',                          // opcional
 *     images: [{ src: '/projetos/meu-projeto.jpg', alt: 'Home do Meu Projeto' }], // opcional
 *   },
 *
 * Imagens: coloque os arquivos em `public/projetos/` e use o caminho começando com /projetos/.
 */
export const SITE: PortfolioContent = {
  name: 'Matheus Rondon',
  role: 'Desenvolvedor', // REVISAR: aparece no crachá e no botão do menu
  // Tom: o site afirma, não conversa com quem lê (nada de "bem-vindo", "aqui você encontra"...).
  hero: { kicker: '', title: 'Portfólio', sticker: '2026' },
  about: {
    title: 'Opa!',
    // Só quem você é e a sua formação. REVISAR: confira se o texto te representa.
    paragraphs: [
      'Matheus Rondon. Formado em Tecnologia da Informação.',
      'Desenvolvimento de sites, sistemas e aplicativos, com inteligência artificial integrada ao processo de trabalho.',
    ],
  },
  contacts: {
    github: 'matheusrv0',
    email: '', // ex.: 'voce@email.com'
    whatsapp: '', // só números, com 55 e DDD. Ex.: '5511912345678'
    linkedin: '', // o que vem depois de linkedin.com/in/
    instagram: '', // sem @
  },
  // Seção "Stack": de propósito vazia (o site não lista linguagens nem especialidades). Com as quatro
  // listas vazias, a seção e o item "Stack" do menu somem; a formação está no texto do "Sobre".
  experience: [],
  stack: [],
  specialties: [],
  education: [],
  projects: [],
  projectsLabel: 'Selecionados',
  projectsEmpty: 'Em breve.',
  closing: {
    title: 'Contato',
    text: 'Disponível para novos projetos e oportunidades.',
    cta: 'E-mail',
  },
}
