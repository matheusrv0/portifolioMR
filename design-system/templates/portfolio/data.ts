/*
 * Formato do conteúdo do template + o conteúdo de EXEMPLO (projetos fictícios vindos do dump do
 * Claude Design). O site real passa o próprio conteúdo por prop; o exemplo só abastece o showcase.
 */

/** Imagem de um case. Sem `src`, mostra um placeholder com o texto de `alt`. */
export interface PortfolioImage {
  src?: string
  alt: string
}

export interface PortfolioMetric {
  label: string
  value: string
}

export interface PortfolioProject {
  id: string
  name: string
  type: string
  stack: string[]
  year: string
  text: string
  /** Frase final em destaque (negrito). */
  bold?: string
  /** Site no ar. */
  link?: string
  images?: PortfolioImage[]
  /**
   * Paleta da marca DO CLIENTE, exibida no case como conteúdo (não é estilo do sistema).
   * Por isso é a única exceção documentada à regra "nada de hex no código".
   */
  palette?: string[]
  metrics?: PortfolioMetric[]
  /** Pílula no fim do case, ex.: "Desenvolvimento de Site e Interface". */
  credit?: string
}

/** Contatos. Campo vazio = botão e linha escondidos. */
export interface PortfolioContacts {
  email?: string
  /** Só números, com DDI e DDD. Ex.: 5511912345678. */
  whatsapp?: string
  /** Usuário do GitHub (sem a URL). */
  github?: string
  /** Usuário do LinkedIn (o que vem depois de linkedin.com/in/). */
  linkedin?: string
  /** Usuário do Instagram, sem @. */
  instagram?: string
}

export interface PortfolioListItem {
  label: string
  meta?: string
}

export interface PortfolioContent {
  name: string
  /** Cargo: aparece no crachá e no botão da marca, no menu. */
  role: string
  hero: { kicker: string; title: string; sticker?: string }
  about: {
    title: string
    paragraphs: string[]
    /** Fecho do último parágrafo, em negrito. */
    highlight?: string
    photo?: string
  }
  contacts: PortfolioContacts
  /** Vazio = bloco "Experiência" escondido. */
  experience: PortfolioListItem[]
  stack: PortfolioListItem[]
  specialties: { label: string; level?: number }[]
  education: PortfolioListItem[]
  projects: PortfolioProject[]
  /** Etiqueta do quadro "Projetos" (ex.: "Sites"). */
  projectsLabel: string
  /** Mensagem da seção Projetos enquanto a lista está vazia. */
  projectsEmpty: string
  closing: { title: string; note?: string; text: string; cta: string }
}

const EXAMPLE_IMAGES: PortfolioImage[] = [
  { alt: 'screenshot · home desktop' },
  { alt: 'screenshot · mobile' },
  { alt: 'detalhe de componente' },
  { alt: 'animação / interação' },
  { alt: 'screenshot · checkout' },
]

const EXAMPLE_METRICS: PortfolioMetric[] = [
  { label: 'Lighthouse', value: '98' },
  { label: 'LCP', value: '0.9s' },
  { label: 'Prazo', value: '6 semanas' },
]

const EXAMPLE_CASE = {
  images: EXAMPLE_IMAGES,
  metrics: EXAMPLE_METRICS,
  credit: 'Desenvolvimento de Site e Interface',
}

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'atlas',
    name: 'Atlas Studio',
    type: 'Site institucional',
    stack: ['Next.js', 'Sanity', 'Vercel'],
    year: '2025',
    // oxlint-disable-next-line ds/restricted-syntax -- paleta do cliente é conteúdo, não estilo
    palette: ['#F2EBDD', '#1B2647', '#B5A79C'],
    text: 'O Atlas Studio é um escritório de interiores que precisava de um site à altura do próprio portfólio. Desenvolvi do zero o layout, o CMS e as animações de entrada.',
    bold: 'Resultado: carregamento abaixo de 1s e 3× mais pedidos de orçamento pelo site.',
    ...EXAMPLE_CASE,
  },
  {
    id: 'verde',
    name: 'Verde Café',
    type: 'E-commerce',
    stack: ['Shopify', 'Liquid', 'Klaviyo'],
    year: '2025',
    // oxlint-disable-next-line ds/restricted-syntax -- paleta do cliente é conteúdo, não estilo
    palette: ['#EFE6D2', '#2F4A35', '#C98B4A'],
    text: 'A Verde Café vende cafés especiais por assinatura. O desafio foi transformar uma loja genérica em uma experiência com cara de marca, sem perder a velocidade no checkout.',
    bold: 'Tema sob medida, assinatura recorrente e páginas de produto que contam a origem de cada grão.',
    ...EXAMPLE_CASE,
  },
  {
    id: 'norte',
    name: 'Norte Arquitetura',
    type: 'Landing page',
    stack: ['Astro', 'GSAP', 'Netlify'],
    year: '2024',
    // oxlint-disable-next-line ds/restricted-syntax -- paleta do cliente é conteúdo, não estilo
    palette: ['#F0ECEB', '#08315F', '#B8A07C'],
    text: 'Landing page para o lançamento de um empreendimento residencial. Grid rigoroso, tipografia grande e scroll guiado para apresentar plantas e acabamentos.',
    bold: 'Uma página, um objetivo: levar o visitante até o formulário de visita.',
    ...EXAMPLE_CASE,
  },
  {
    id: 'pulse',
    name: 'Pulse',
    type: 'SaaS',
    stack: ['React', 'TypeScript', 'Tailwind'],
    year: '2024',
    // oxlint-disable-next-line ds/restricted-syntax -- paleta do cliente é conteúdo, não estilo
    palette: ['#F4F3F2', '#8E45FF', '#FF9222'],
    text: 'Site de produto e dashboard de onboarding para uma plataforma de agendamento. Componentes reutilizáveis e um design system enxuto para o time continuar evoluindo.',
    bold: 'Do Figma ao deploy em seis semanas, com acessibilidade AA em todas as telas.',
    ...EXAMPLE_CASE,
  },
]

/** Contatos de EXEMPLO (placeholders do dump). */
export const CONTACTS: PortfolioContacts = {
  instagram: 'matheusrondon',
  github: 'matheusrondon',
  email: 'contato@matheusrondon.dev',
}

/** Conteúdo de exemplo completo: é o padrão de todas as seções do template. */
export const EXAMPLE_CONTENT: PortfolioContent = {
  name: 'Matheus Rondon',
  role: 'Web Developer',
  hero: { kicker: 'Bem-vindo ao meu', title: 'Portfólio', sticker: '2026' },
  about: {
    title: 'Opa!',
    paragraphs: [
      'Prazer, meu nome é Matheus Rondon. Sou desenvolvedor web e crio sites sob medida para marcas que querem ser levadas a sério.',
      'Trabalho do layout ao deploy: design de interface, front-end e performance, áreas que me permitem unir estratégia, estética e código limpo em cada projeto.',
      'Além disso, construo e-commerces e landing pages de conversão, e venho me aprofundando cada vez mais em motion e interações,',
    ],
    highlight: 'o detalhe que separa um site bom de um site memorável.',
  },
  contacts: CONTACTS,
  experience: [
    { label: 'Studio Norte', meta: '2022' },
    { label: 'Agência Pixel', meta: '2023 (Freelance)' },
    { label: 'Lume Digital', meta: '2024–2025' },
    { label: 'Freelance', meta: '2025–' },
  ],
  stack: [
    { label: 'Next.js', meta: 'Avançado' },
    { label: 'React', meta: 'Avançado' },
    { label: 'Figma', meta: 'Intermediário' },
  ],
  specialties: [
    { label: 'Front-end', level: 5 },
    { label: 'Landing Pages' },
    { label: 'E-commerce' },
    { label: 'Performance / SEO' },
    { label: 'UX/UI' },
  ],
  education: [{ label: 'Ciência da Computação', meta: 'Cursando' }],
  projects: PROJECTS,
  projectsLabel: 'Sites',
  projectsEmpty: 'Os projetos estão chegando. Volte em breve!',
  closing: {
    title: 'Obrigado!',
    note: 'Se acompanhou até aqui',
    text: 'Tem um projeto em mente? Me conta o que você precisa e eu respondo em até 24 horas.',
    cta: 'Iniciar projeto',
  },
}

export const NAV_LINKS = [
  ['sobre', 'Sobre'],
  ['stack', 'Stack'],
  ['projetos', 'Projetos'],
  ['contato', 'Contato'],
] as const

export type SectionId = 'home' | (typeof NAV_LINKS)[number][0]
