import {
  ArrowDown,
  ArrowDownUp,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BadgeCheck,
  BatteryFull,
  Bell,
  Cake,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  ClipboardList,
  createLucideIcon,
  CreditCard,
  Flame,
  Gift,
  Heart,
  House,
  LoaderCircle,
  LogOut,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Moon,
  MousePointer2,
  Phone,
  Plus,
  QrCode,
  Search,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Signal,
  SlidersHorizontal,
  Sparkles,
  Star,
  Store,
  Sun,
  Ticket,
  User,
  Wallet,
  Wifi,
  X,
  type LucideIcon,
} from 'lucide-react'

/*
 * GitHub, Instagram e LinkedIn saíram do lucide-react 1.x (ícones de marca removidos).
 * Desenhos copiados de lucide-static@0.460.0 — a mesma versão que o dump usava via CDN (licença ISC).
 */
const Github = createLucideIcon('github', [
  [
    'path',
    {
      d: 'M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4',
      key: 'gh-1',
    },
  ],
  ['path', { d: 'M9 18c-4.51 2-5-2-7-2', key: 'gh-2' }],
])

const Instagram = createLucideIcon('instagram', [
  ['rect', { width: '20', height: '20', x: '2', y: '2', rx: '5', ry: '5', key: 'ig-1' }],
  ['path', { d: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z', key: 'ig-2' }],
  ['line', { x1: '17.5', x2: '17.51', y1: '6.5', y2: '6.5', key: 'ig-3' }],
])

const Linkedin = createLucideIcon('linkedin', [
  ['path', { d: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z', key: 'in-1' }],
  ['rect', { width: '4', height: '12', x: '2', y: '9', key: 'in-2' }],
  ['circle', { cx: '4', cy: '4', r: '2', key: 'in-3' }],
])

/*
 * O Lucide nunca teve o WhatsApp. Desenho de linha do Tabler Icons (`brand-whatsapp`, licença MIT),
 * na mesma grade 24×24 e traço 2 dos outros.
 */
const Whatsapp = createLucideIcon('whatsapp', [
  ['path', { d: 'M3 21l1.65 -3.8a9 9 0 1 1 3.4 2.9l-5.05 .9', key: 'wa-1' }],
  ['path', { d: 'M9 10a.5 .5 0 0 0 1 0v-1a.5 .5 0 0 0 -1 0v1a5 5 0 0 0 5 5h1a.5 .5 0 0 0 0 -1h-1a.5 .5 0 0 0 0 1', key: 'wa-2' }],
])

/**
 * Registro de ícones do sistema. Para adicionar um ícone: importe do `lucide-react`
 * e acrescente aqui com o nome kebab-case do Lucide. Só nomes registrados são aceitos pelo <Icon>.
 */
export const ICONS = {
  'arrow-down': ArrowDown,
  'arrow-down-up': ArrowDownUp,
  'arrow-left': ArrowLeft,
  'arrow-right': ArrowRight,
  'arrow-up': ArrowUp,
  'arrow-up-right': ArrowUpRight,
  'badge-check': BadgeCheck,
  'battery-full': BatteryFull,
  bell: Bell,
  cake: Cake,
  'calendar-days': CalendarDays,
  check: Check,
  'chevron-down': ChevronDown,
  'chevron-right': ChevronRight,
  'circle-help': CircleHelp,
  'clipboard-list': ClipboardList,
  'credit-card': CreditCard,
  flame: Flame,
  gift: Gift,
  github: Github,
  heart: Heart,
  house: House,
  instagram: Instagram,
  linkedin: Linkedin,
  'loader-circle': LoaderCircle,
  'log-out': LogOut,
  mail: Mail,
  'map-pin': MapPin,
  menu: Menu,
  'message-circle': MessageCircle,
  minus: Minus,
  moon: Moon,
  'mouse-pointer-2': MousePointer2,
  phone: Phone,
  plus: Plus,
  'qr-code': QrCode,
  search: Search,
  'share-2': Share2,
  'shield-check': ShieldCheck,
  'shopping-cart': ShoppingCart,
  signal: Signal,
  'sliders-horizontal': SlidersHorizontal,
  sparkles: Sparkles,
  star: Star,
  store: Store,
  sun: Sun,
  ticket: Ticket,
  user: User,
  wallet: Wallet,
  whatsapp: Whatsapp,
  wifi: Wifi,
  x: X,
} satisfies Record<string, LucideIcon>

export type IconName = keyof typeof ICONS
