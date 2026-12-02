# Matheus Rondon — Design System

Personal brand + portfolio website system for **Matheus Rondon, web developer** (sites de alta qualidade: institucionais, landing pages, e-commerce, SaaS). Built to be handed to Claude Code to build the real site.

## Source
- 15 slides of a graphic-design portfolio (`uploads/Vitor-Samuel-Portfolio-01…15.png`, 1920×1080) supplied by the user as the **visual reference only**. The user asked to keep the look and drop the original author's content and field (branding/social design). All copy, names, projects and roles here are rewritten for a web developer. No original client work, photos or names are reused.
- No codebase, Figma, logo or font files were provided.

## Products
- **Portfolio website** (single long page + case-study view) → `ui_kits/website/`.

## Index
- `styles.css` — entry; imports only.
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `base.css` (grain + gradient-text helpers, link colors).
- `assets/grain.png` — 256px tiling noise used for film grain.
- `guidelines/` — foundation cards (Colors, Type, Spacing, Brand).
- `components/` — React primitives (see below).
- `ui_kits/website/` — `index.html`, `Shell.jsx`, `Sections.jsx`, `Work.jsx`, `data.js`.
- `SKILL.md`, `thumbnail.html`.

## Components
- `components/actions/` — **Button** (pill/accent/dark/ghost), **Tag** (cobalt/sand/glass/outline/code), **Icon** (Lucide via CDN).
- `components/surfaces/` — **Card**, **FolderTab**, **InfoList**, **ProfileCard**, **ProjectCard**.
- `components/brand/` — **GlowBackground**, **DisplayHeading**, **Sticker**, **SelectionFrame**.

Intentional additions (not in the reference slides): **Icon** (wrapper for the Lucide set), **ProjectCard** (a dev portfolio needs a site-thumbnail card; built from the tilted-card motif of slide 03), `code` Tag variant + mono font (stack labels).

---

## CONTENT FUNDAMENTALS
- **Language:** Brazilian Portuguese. Informal, warm, first person ("eu"). Talks to the visitor as "você".
- **Tone:** friendly professional. Opens casual ("Opa!", "Bem-vindo ao meu Portfólio", "Se acompanhou até aqui — Obrigado!"), then explains work plainly.
- **Paragraph pattern:** 2–4 plain sentences, then **one bold closing sentence** that states the value or result ("…**Resultado: carregamento abaixo de 1s.**"). Bold is the only emphasis; no italics in body except short labels ("Desenvolvimento de ***Site e Interface***").
- **Casing:** sentence case everywhere. Labels Title-ish single words ("Experiência", "Stack", "Projetos"). No ALL CAPS.
- **Headlines:** one or two words, huge. Exclamation marks allowed on greetings/closings only.
- **Meta:** years and levels are terse: "2024–2025", "2025–", "Avançado", "Intermediário", "Cursando".
- **Emoji:** never. **Unicode:** en dash for ranges, em dash sparingly.
- Examples: "Prazer, meu nome é Matheus Rondon." · "Tem um projeto em mente? Me conta o que você precisa." · "Direcionamento **de Projetos**".

## VISUAL FOUNDATIONS
- **Two grounds.** Dark: ink `#212121` with large, heavily blurred light blooms (navy `#26355F`, haze gray `#6E7488`) and film grain. Light: warm sand diagonal gradient `#F1E4DA → #C6B7AC`. Sections alternate dark → light → dark. Never pure black or white.
- **Color:** almost monochrome warm neutrals. Display type is a **cream gradient** (`#F6F1E6 → #E9D9AE`) clipped to text. The only saturated hue is **cobalt `#10309A`** (category pill, skill dots, dashed selection frame `#2A3DD0`). Use it once or twice per screen.
- **Type:** one grotesk family (Instrument Sans substitute). Display 600 weight, very tight tracking (−0.035em), line-height .95. Body 400, 20px/1.5, light gray on dark. Bold 600–700 for emphasis. Mono (JetBrains Mono) only for stack/code labels.
- **Layout:** big gutters (~140px at 1920), generous vertical air, centered hero, two-column about/stack. Corner labels: role top-left, name bottom-right on hero/closing. Fixed nav is a small glass pill.
- **Shapes/radii:** everything rounded. Pills 999px for buttons/tags; cards 20–36px; profile card 48px; folder tabs 10px. No sharp corners.
- **Cards:** flat, borderless, no shadow on dark (subtle `#2A2A2A→#353535` gradient). On light: sand-200 fill, no border. Shadows only on floating/tilted objects (`--shadow-card`, `--shadow-float`).
- **Signature motifs:** (1) **design-tool selection** — dashed cobalt frame around a title block with a pill label + black cursor arrow dragged in; (2) **glass sticker** — tilted frosted chip overlapping the headline ("2026"); (3) **folder tab** — label chip with a darker offset back-edge; (4) **tilted card stacks** — rotated cards (±4–14°) overlapping, straightening on hover; (5) triple hairline rule at section bottom.
- **Transparency/blur:** only on stickers and nav (`backdrop-filter: blur(14px)`, rgba slate fill, faint cobalt hairline). Glows are radial gradients, not images.
- **Imagery:** real site screenshots / devices on navy-to-ink placeholders. Warm, slightly desaturated; grain overlay on dark sections.
- **Motion:** calm. `cubic-bezier(.22,1,.36,1)`, 160–320ms. Hover: lift 2px + brightness 1.06 + soft shadow on pills; tilted cards rotate to 0 and rise 6px. Press: scale .97. No bounces on text; fades/slide-ups for section entry.
- **Borders:** almost none. Exceptions: dashed selection frame, 1px white hairline around palette tiles, glass hairline.
- The torn/melted letter edges in the reference hero are bitmap effects; not reproduced in CSS. Use a real image if wanted.

## ICONOGRAPHY
- Reference uses tiny filled glyphs (Instagram, phone, mail) on the profile card, software logos, a heart badge and a black macOS-style cursor.
- No icon files were supplied. **Substitute: Lucide** (`lucide-static@0.460.0` via unpkg), rendered with CSS mask through `<Icon name="…">` so it inherits color. Cursor = `mouse-pointer-2`, filled black with a 1px white halo.
- Tech logos: render as mono initials on ink rounded squares until real SVG logos are added.
- No emoji, no unicode icons.

## Fonts
Instrument Sans + JetBrains Mono from Google Fonts. **Substitution:** the reference typeface was not identified/supplied; Instrument Sans is the nearest free match. Send the real font files to replace it.
