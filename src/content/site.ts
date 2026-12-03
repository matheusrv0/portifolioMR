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
 *   - Vídeos dos sistemas: `public/videos/<nome>.mp4`. Grave a tela e exporte com quadro-chave
 *     frequente (ex.: a cada 10 quadros), senão o vídeo engasga ao acompanhar a rolagem.
 *   - Foto: `public/foto.jpg`, em pé (proporção ~129 × 218).
 *
 * Para adicionar um site, copie um item de `projects` e troque os campos.
 */
export const SITE: SiteContent = {
  name: 'Matheus Rondon',
  tagline: 'Sites, sistemas e aplicativos.',
  photo: '', // REVISAR: ex.: '/foto.jpg'. Vazio = silhueta.

  about: {
    title: 'Opa!',
    // Trechos entre *asteriscos* ficam na cor de acento.
    text: 'Matheus Rondon. Formado em *Tecnologia da Informação.* Desenvolvimento de sites, sistemas e aplicativos, com *inteligência artificial* integrada ao processo de trabalho.',
    facts: [
      { label: 'Formação', value: 'Tecnologia da Informação' },
      { label: 'Atuação', value: 'Sites, sistemas e aplicativos' },
      { label: 'Processo', value: 'Inteligência artificial integrada' },
    ],
    marquee: 'Sites — Sistemas — Aplicativos —',
  },

  projects: [
    {
      name: 'MCR Receptivo',
      type: 'Site e catálogo de passeios',
      year: '2026',
      text: 'Passeios e traslados em Natal/RN. Catálogo com busca por lugar e data, carrinho de compra e painel administrativo.',
      url: 'https://mcrreceptivo.com.br',
      desktop: '/projetos/mcr-receptivo-desktop.jpg',
      mobile: '/projetos/mcr-receptivo-mobile.jpg',
    },
    {
      name: 'MetaNutri',
      type: 'Software para nutricionistas',
      year: '2026',
      text: 'Calcula a adequação de 20 vitaminas e minerais do plano alimentar e sugere os alimentos, em gramas, para completar o que falta. O paciente acompanha pelo celular.',
      url: 'https://metanutri.com.br',
      desktop: '/projetos/metanutri-desktop.jpg',
      mobile: '/projetos/metanutri-mobile.jpg',
    },
    {
      name: 'Sports Hub',
      type: 'Loja online',
      year: '2026',
      text: 'Loja de camisas de time, seleções e tênis, com pronta entrega em Natal e Parnamirim e envio para todo o Brasil.',
      url: 'https://sports-hub.fly.dev',
      desktop: '/projetos/sports-hub-desktop.jpg',
      mobile: '/projetos/sports-hub-mobile.jpg',
    },
    {
      name: 'ROC Natal',
      type: 'Site institucional',
      year: '2026',
      text: 'Site da ROC Radiologia Odontológica: radiografias digitais, tomografia, escaneamento e planejamento 3D. A requisição de exame feita no site chega direto ao portal interno.',
      url: '', // REVISAR: link quando a nova versão estiver no ar
      host: 'rocnatal.com.br · nova versão',
      desktop: '/projetos/roc-natal-desktop.jpg',
      mobile: '/projetos/roc-natal-mobile.jpg',
    },
    {
      name: 'Designer Brasil Eventos',
      type: 'Site institucional',
      year: '2026',
      status: 'Em desenvolvimento',
      text: 'Novo site da Designer Brasil Eventos, empresa de decoração e organização de eventos em Natal desde 1988.',
      url: '',
      host: 'nova versão · em desenvolvimento',
      desktop: '/projetos/designer-brasil-desktop.jpg',
      mobile: '/projetos/designer-brasil-mobile.jpg',
    },
  ],

  systems: [
    {
      device: 'phone',
      name: 'Komune',
      label: 'Aplicativo',
      text: '', // REVISAR: descrição do Komune (vazio = parágrafo escondido)
      video: '', // REVISAR: ex.: '/videos/komune.mp4'. Vazio = demonstração animada.
      panel: 'cobalt',
    },
    {
      device: 'browser',
      name: 'ROC Natal',
      label: 'Sistema interno · 2026',
      text: 'Portal interno da ROC Radiologia Odontológica. As requisições de exame feitas no site chegam direto a ele.',
      video: '', // REVISAR: ex.: '/videos/portal-roc.mp4'. Vazio = demonstração animada.
      ghost: 'Portal ROC',
      demoTitle: 'Requisições de exame',
      panel: 'green',
    },
  ],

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
