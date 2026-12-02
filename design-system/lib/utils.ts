import { createCn } from 'cn/config'

/**
 * Nomes do tema (`design-system/theme.css`) que o merge de classes precisa conhecer.
 *
 * Sem eles, o `cn` (motor do tailwind-merge) lê `text-hero` como cor e descarta `text-hero` ao
 * juntar com `text-fg-display`; o mesmo acontece com `font-sans` + `font-regular` e
 * `shadow-pill`. O teste `utils.test.ts` falha se um nome do tema faltar aqui.
 */
export const THEME_MERGE_KEYS = {
  text: ['hero', 'display', 'h1', 'h2', 'h3', 'lead', 'body', 'small', 'caption', 'micro', 'label', 'ui', 'ui-lg', 'title', 'title-lg'],
  font: ['sans', 'mono'],
  'font-weight': ['light', 'regular', 'medium', 'semibold', 'bold'],
  tracking: ['display', 'heading', 'title', 'body', 'ui', 'kicker', 'mono'],
  leading: ['none', 'tight', 'snug', 'body', 'relaxed', 'loose'],
  radius: ['xs', 'sm', 'md', 'lg', 'xl', 'pill'],
  shadow: ['card', 'float', 'pill'],
  blur: ['glass', 'glow'],
  ease: ['out', 'spring'],
  spacing: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'gutter', 'content'],
} as const

/** Junta classes do Tailwind resolvendo conflitos (pacote `cn` do shadcn: clsx + merge), com o tema do DS. */
export const cn = createCn({
  override: {
    theme: {
      // `font-*` só é família para `sans` e `mono`; o resto (`font-regular`…) é peso.
      font: [...THEME_MERGE_KEYS.font],
    },
  },
  extend: {
    theme: {
      text: [...THEME_MERGE_KEYS.text],
      'font-weight': [...THEME_MERGE_KEYS['font-weight']],
      tracking: [...THEME_MERGE_KEYS.tracking],
      leading: [...THEME_MERGE_KEYS.leading],
      radius: [...THEME_MERGE_KEYS.radius],
      shadow: [...THEME_MERGE_KEYS.shadow],
      blur: [...THEME_MERGE_KEYS.blur],
      ease: [...THEME_MERGE_KEYS.ease],
      spacing: [...THEME_MERGE_KEYS.spacing],
    },
  },
})

/** Atributo que força um estado visual (hover, active, focus) — usado pelo showcase e pelos testes. */
export type PreviewState = 'hover' | 'active' | 'focus'

export interface PreviewStateProps {
  'data-preview-state'?: PreviewState
}
