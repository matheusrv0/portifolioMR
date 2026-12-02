/*
 * Conteúdo de EXEMPLO do template (projetos fictícios vindos do dump do Claude Design).
 * Troque pelos projetos reais antes de publicar.
 */
export interface PortfolioProject {
  id: string
  name: string
  type: string
  stack: string[]
  year: string
  /**
   * Paleta da marca DO CLIENTE, exibida no case como conteúdo (não é estilo do sistema).
   * Por isso é a única exceção documentada à regra "nada de hex no código".
   */
  palette: [string, string, string]
  text: string
  bold: string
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
  },
]

/** Contatos de EXEMPLO (placeholders do dump — confirme antes de publicar). */
export const CONTACTS = {
  instagram: '@matheusrondon',
  github: 'github.com/matheusrondon',
  email: 'contato@matheusrondon.dev',
} as const

export const NAV_LINKS = [
  ['sobre', 'Sobre'],
  ['stack', 'Stack'],
  ['projetos', 'Projetos'],
  ['contato', 'Contato'],
] as const

export type SectionId = 'home' | (typeof NAV_LINKS)[number][0]
