import type { SiteContent } from '@ds'

/*
 * TODO o conteúdo do site fica aqui. Para mudar um texto, um contato, a foto, um vídeo ou adicionar
 * um projeto, edite só este arquivo: a página se ajusta sozinha.
 *
 * - Lista vazia ([]) = a seção some da página (e o item do menu também).
 * - Campo vazio ('') = o bloco some (contato, texto do sistema, botão "Ver site no ar").
 * - Linhas com "REVISAR" estão esperando um dado seu: confirme ou preencha.
 * - Tom: o site afirma, não conversa com quem lê (nada de "bem-vindo", "você", "aqui você encontra").
 *
 * Imagens e vídeos: coloque os arquivos em `public/` e use o caminho começando com "/".
 *   - Prints dos sites: `public/projetos/<nome>-desktop.jpg` (1440 × 900) e `-mobile.jpg` (390 × 844).
 *   - Logos dos clientes: `public/clientes/<nome>.png`, desenho branco em fundo transparente (a cor
 *     vem do tema). `ratio` = largura ÷ altura do desenho.
 *   - Vídeos dos sistemas: `public/videos/<nome>.mp4`. Grave a tela e exporte com quadro-chave
 *     frequente (ex.: a cada 10 quadros), senão o vídeo engasga ao acompanhar a rolagem.
 *   - Foto: `public/foto.jpg`, em pé (proporção ~129 × 218).
 *
 * Números (`stats`): `n` conta de 0 até o valor quando o projeto aparece; `pre`/`suf` vão antes e
 * depois ('+', ' mil'); `text` aparece no lugar do número, sem contar.
 *
 * Para adicionar um site, copie um item de `projects` e troque os campos.
 */
export const SITE: SiteContent = {
  name: 'Matheus Rondon',
  // As duas linhas grandes do Início.
  heroLines: ['Matheus R.', 'Portfólio'],
  photo: '/foto.jpg',

  about: {
    title: 'Opa!',
    // Trechos entre *asteriscos* ficam na cor de acento.
    text: 'Matheus Rondon. Formado em *Tecnologia da Informação.* Desenvolvimento de sites, sistemas e aplicativos.',
    clients: [
      { name: 'MCR Receptivo', logo: '/clientes/mcr.png', ratio: 1.004 },
      { name: 'MetaNutri', logo: '/clientes/metanutri.png', ratio: 6.197 },
      { name: 'Sports Hub', logo: '/clientes/sportshub.png', ratio: 1.562 },
      { name: 'ROC Radiologia Odontológica', logo: '/clientes/roc.png', ratio: 2.271 },
      { name: 'Bradotec', logo: '/clientes/bradotec.png', ratio: 2.783 },
      { name: 'Designer Brasil Eventos', logo: '/clientes/designer.png', ratio: 2.458 },
      { name: 'Komune', logo: '/clientes/komune.png', ratio: 2.512 },
    ],
  },

  band: ['Sites', 'Sistemas', 'Aplicativos'],

  projects: [
    {
      name: 'MCR Receptivo',
      type: 'Site e catálogo de passeios',
      year: '2026',
      text: 'Passeios e traslados em Natal desde 2005. Reserva confirmada na hora, por Pix ou cartão, montador de roteiro e painel administrativo.',
      stats: [
        { n: 10, suf: ' mil', label: 'acessos em novembro de 2026' },
        { n: 21, suf: ' anos', label: 'de receptivo em Natal' },
      ],
      url: 'https://mcrreceptivo.com.br',
      desktop: '/projetos/mcr-receptivo-desktop.jpg',
      mobile: '/projetos/mcr-receptivo-mobile.jpg',
    },
    {
      name: 'MetaNutri',
      type: 'Software para nutricionistas',
      year: '2026',
      text: 'Software de nutrição que diz o que comer: aponta o que falta no plano e sugere o alimento e a porção que fecham a conta. O paciente segue o plano em missões diárias no celular, e o nutricionista vê quem está sumindo.',
      url: 'https://metanutri.com.br',
      desktop: '/projetos/metanutri-desktop.jpg',
      mobile: '/projetos/metanutri-mobile.jpg',
    },
    {
      name: 'Sports Hub',
      type: 'Loja online',
      year: '2026',
      text: 'Loja online de artigos esportivos de Parnamirim (RN): camisas de clubes e seleções com nome e número, tênis e moda fitness, com Pix, cartão ou boleto e entrega para todo o Brasil.',
      url: 'https://sportshubrn.com',
      desktop: '/projetos/sports-hub-desktop.jpg',
      mobile: '/projetos/sports-hub-mobile.jpg',
    },
    {
      name: 'ROC Natal',
      type: 'Site institucional',
      year: '2026',
      text: 'Radiologia odontológica em fluxo digital: da tomografia e do escaneamento oral até o planejamento e a impressão 3D de guias cirúrgicos.',
      stats: [{ n: 2, label: 'unidades em Natal, no Tirol e em Lagoa Nova' }],
      url: '', // REVISAR: link quando a nova versão estiver no ar
      host: 'rocnatal.com.br · nova versão',
      desktop: '/projetos/roc-natal-desktop.jpg',
      mobile: '/projetos/roc-natal-mobile.jpg',
    },
    {
      name: 'Bradotec',
      type: 'Site institucional',
      year: '2026',
      text: 'Regularização, licenças e segurança contra incêndio em João Pessoa (PB). Site feito para ser encontrado no Google, com artigos, diagnóstico em 4 perguntas e orçamento direto no WhatsApp.',
      stats: [{ text: 'Único', label: 'despachante do CRDD com atuação em segurança contra incêndio na Paraíba' }],
      url: 'https://bradotec.com.br',
      desktop: '/projetos/bradotec-desktop.jpg',
      mobile: '/projetos/bradotec-mobile.jpg',
    },
    {
      name: 'Designer Brasil Eventos',
      type: 'Site institucional',
      year: '2026',
      status: 'Em desenvolvimento',
      // REVISAR: "a maior de Natal". Anos: a empresa é de 1988 (38 em 2026); "+35" segue verdadeiro nos próximos anos.
      text: 'A maior empresa de decoração e organização de eventos de Natal: casamentos, formaturas e eventos corporativos, do planejamento à montagem, com acervo próprio para locação.',
      stats: [
        { n: 35, pre: '+', suf: ' anos', label: 'no mercado de eventos' },
        { n: 4, pre: '+', suf: ' mil', label: 'eventos realizados' },
      ],
      url: '',
      host: 'nova versão · em desenvolvimento',
      desktop: '/projetos/designer-brasil-desktop.jpg',
      mobile: '/projetos/designer-brasil-mobile.jpg',
    },
  ],

  systemsTitle: 'Aplicativo',
  systems: [
    {
      device: 'phone',
      name: 'Komune',
      label: 'Aplicativo · Startup',
      text: 'App de eventos. Quem vai acha o evento e compra o ingresso; quem organiza publica, vende e contrata buffet, som e decoração no mesmo app, com Pix e cartão.',
      stats: [{ n: 30, pre: '+', suf: ' mil', label: 'usuários no iOS e no Android' }],
      demo: 'komune',
      panel: 'green',
    },
  ],

  services: {
    label: 'Melhoria',
    title: 'Melhoria de sites',
    text: 'Para empresas que já têm site: mais visibilidade no Google, mais segurança e mais vendas, com suporte depois da entrega.',
    items: [
      { title: 'SEO', text: 'Aparecer no Google para quem procura o seu serviço na sua cidade.' },
      { title: 'Velocidade', text: 'Páginas que abrem rápido no celular, o que também conta pontos no Google.' },
      { title: 'Segurança', text: 'Site protegido contra ataques, com os dados dos clientes bem guardados.' },
      { title: 'Suporte', text: 'Ajustes, páginas novas e acompanhamento depois que o site está no ar.' },
    ],
  },

  contacts: {
    email: '', // REVISAR: ex.: 'nome@email.com'
    whatsapp: '', // REVISAR: só números, com 55 e DDD. Ex.: '5584912345678'
    linkedin: '', // REVISAR: o que vem depois de linkedin.com/in/
    github: 'matheusrv0',
    instagram: '', // sem @ (vazio = linha escondida)
  },
  contact: {
    title: 'Contato',
    text: 'Disponível para novos projetos e oportunidades.',
  },
  footer: { copyright: '© 2026 Matheus Rondon' },
}
