/* Nomes dos tokens exibidos no showcase. Os valores vêm sempre do CSS (var()), nunca daqui. */
export const PALETTE = [
  ['Ink', ['--ink-900', '--ink-800', '--ink-700', '--ink-600', '--ink-500', '--ink-400', '--ink-300']],
  ['Cream', ['--cream-50', '--cream-100', '--cream-200', '--cream-300']],
  ['Sand', ['--sand-100', '--sand-200', '--sand-300', '--sand-400', '--sand-500']],
  ['Cobalt + Navy', ['--cobalt-500', '--cobalt-400', '--cobalt-300', '--navy-700', '--navy-600', '--navy-500']],
  ['Haze + sinais', ['--haze-400', '--haze-300', '--heart-500', '--success-500', '--white', '--cursor-fill']],
] as const

export const SEMANTIC = [
  '--bg-page',
  '--surface-card',
  '--surface-card-raised',
  '--surface-pill',
  '--surface-glass',
  '--text-display',
  '--text-body',
  '--text-muted',
  '--accent',
  '--selection',
] as const

export const GRADIENTS = ['--grad-display', '--grad-light-page', '--grad-card-dark', '--grad-tab-light', '--grad-placeholder', '--grad-sticker'] as const

export const TYPE_SCALE = [
  ['--fs-hero', 'Hero'],
  ['--fs-display', 'Display'],
  ['--fs-h1', 'H1'],
  ['--fs-h2', 'H2'],
  ['--fs-h3', 'H3'],
  ['--fs-lead', 'Lead'],
  ['--fs-body', 'Body'],
  ['--fs-small', 'Small'],
  ['--fs-caption', 'Caption'],
] as const

export const SPACING = ['--space-1', '--space-2', '--space-3', '--space-4', '--space-5', '--space-6', '--space-7', '--space-8', '--space-9', '--space-10'] as const

export const RADII = ['--radius-xs', '--radius-sm', '--radius-md', '--radius-lg', '--radius-xl', '--radius-pill'] as const

export const SHADOWS = ['--shadow-card', '--shadow-float', '--shadow-pill'] as const

export const MOTION = [
  ['--dur-fast', 'hover, press'],
  ['--dur-base', 'cards, sombras'],
  ['--dur-slow', 'entrada de seção'],
] as const
