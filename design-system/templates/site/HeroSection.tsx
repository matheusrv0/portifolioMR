import { useEffect, useRef, useState } from 'react'
import { Icon } from '../../components/actions/Icon'
import { nameLines, type SiteContent } from './content'
import { resetDescent } from './motion/descent'
import { boxOf, useFrame, useReducedMotion } from './motion/frame'
import { easeToward, heroExit, smoothstep, stickyProgress } from './motion/math'
import { PhotoPill } from './PhotoPill'

export interface HeroSectionProps {
  content: SiteContent
}

/** Atraso entre as letras e o começo da segunda linha (ms). */
const LETTER_STEP = 70
const LINE2_START = 160

/** Quanto a foto cresce e quanto cada linha anda para o lado (vw) com a seção toda rolada. */
const PHOTO_GROWTH = 0.4
const LINE_SHIFT = 14

/**
 * Letras com o atraso da entrada (cada uma sai do desfoque na sua vez). O espaço vira espaço que não
 * quebra: dentro de uma letra em bloco, o espaço comum some.
 */
const letters = (text: string, start: number) =>
  [...text].map((char, index) => (
    <span key={index} className="site-reveal" style={{ transitionDelay: `${start + index * LETTER_STEP}ms` }}>
      {char === ' ' ? '\u00A0' : char}
    </span>
  ))

/** Mesma linha, sem animação, só para ocupar o espaço (camadas sobrepostas precisam do mesmo tamanho). */
const spacer = (text: string) => <span className="site-line site-line--ghost">{text}</span>

/**
 * Início (S-02, S-03): as duas linhas grandes (ex.: MATHEUS R. / PORTFÓLIO) letra a letra, a foto entre
 * elas com a linha de cima em contorno dentro dela e, embaixo, a seta para a próxima seção. Ao rolar, as
 * linhas se afastam, a foto cresce de leve e a seta some. Na saída, nome e foto apagam antes de chegar ao
 * cabeçalho. Enquanto o Início cobre a tela, o resto do site volta ao começo (movimento só na descida).
 */
export function HeroSection({ content }: HeroSectionProps) {
  const [first, last] = content.heroLines ?? nameLines(content.name)
  const title = content.heroLines ? content.heroLines.join(' — ') : content.name
  const reduced = useReducedMotion()
  const [entered, setEntered] = useState(false)
  const shown = entered || reduced
  const eased = useRef(0)
  const sectionRef = useRef<HTMLElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const centerRef = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLDivElement>(null)
  const line1Ref = useRef<HTMLSpanElement>(null)
  const line2Ref = useRef<HTMLSpanElement>(null)
  const line1bRef = useRef<HTMLSpanElement>(null)
  const line2bRef = useRef<HTMLSpanElement>(null)
  const photoRef = useRef<HTMLDivElement>(null)
  const shadowRef = useRef<HTMLDivElement>(null)
  const outlineRef = useRef<HTMLDivElement>(null)
  const chevronRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const timer = window.setTimeout(() => setEntered(true), 150)
    return () => window.clearTimeout(timer)
  }, [])

  useFrame(({ viewport, scrollY, step, pointerX: px, pointerY: py, reduced: still }) => {
    const section = sectionRef.current
    if (!section) return
    const box = boxOf(section)
    if (box.top + box.height - scrollY >= viewport - 1) resetDescent()
    eased.current = easeToward(eased.current, stickyProgress(box.top - scrollY, box.height, viewport), 0.12, still, step)
    const e = smoothstep(eased.current)
    // A foto segue o mouse enquanto o nome está fechado; abrindo, ela se aquieta e cresce.
    const fx = px * 22 * (1 - e)
    const fy = py * 16 * (1 - e)
    const rot = px * 4 * (1 - e)
    const scale = 1 + e * PHOTO_GROWTH
    const left = `translate3d(${-e * LINE_SHIFT}vw, 0, 0)`
    const right = `translate3d(${e * LINE_SHIFT}vw, 0, 0)`
    const set = (node: HTMLElement | null, transform: string) => {
      if (node) node.style.transform = transform
    }
    set(glowRef.current, `translate3d(${px * 48}px, ${py * 36}px, 0)`)
    set(nameRef.current, `translate3d(${px * -16}px, ${py * -10}px, 0)`)
    set(line1Ref.current, left)
    set(line1bRef.current, left)
    set(line2Ref.current, right)
    set(line2bRef.current, right)
    set(photoRef.current, `translate3d(${fx}px, ${fy}px, 0) rotate(${rot}deg) scale(${scale})`)
    // O contorno dentro da foto desfaz o movimento dela, para ficar alinhado com o nome de fora.
    set(outlineRef.current, `scale(${1 / scale}) rotate(${-rot}deg) translate3d(${-fx}px, ${-fy}px, 0)`)
    // A sombra some enquanto a foto cresce: ampliada, ela pesava e deixava um retângulo escuro.
    if (shadowRef.current) shadowRef.current.style.opacity = String(Math.max(0, 1 - e * 2))
    if (chevronRef.current) chevronRef.current.style.opacity = String(Math.max(0, 1 - e * 4))
    // Saída: sem isso o nome subia junto com a página e passava por baixo do menu, do MR e do tema.
    const exit = heroExit(box.top + box.height - scrollY, viewport)
    set(centerRef.current, `translate3d(0, ${exit.lift}px, 0)`)
    if (centerRef.current) centerRef.current.style.opacity = String(1 - exit.fade)
  }, sectionRef)

  return (
    <section id="home" ref={sectionRef} className="site-hero" data-shown={shown}>
      <div className="site-sticky">
        <div ref={glowRef} className="site-glow" aria-hidden="true" />

        <div ref={centerRef} className="site-hero-center">
          <div ref={nameRef} className="site-name">
            <h1 className="site-name-type site-name-fill">
              <span className="sr-only">{title}</span>
              <span ref={line1Ref} className="site-line" aria-hidden="true">
                {letters(first, 0)}
              </span>
              <span ref={line2Ref} className="site-line" aria-hidden="true">
                {letters(last, LINE2_START)}
              </span>
            </h1>

            <div className="site-halo" aria-hidden="true" />

            <div className="site-photo-anchor">
              <div ref={photoRef} className="site-photo-in">
                <div ref={shadowRef} className="site-photo-shadow" aria-hidden="true" />
                <PhotoPill photo={content.photo} alt={`Foto de ${content.name}`}>
                  <div className="site-outline-anchor" aria-hidden="true">
                    <div ref={outlineRef}>
                      <div className="site-outline site-name-type">
                        <span ref={line1bRef} className="site-line">
                          {letters(first, 0)}
                        </span>
                        {spacer(last)}
                      </div>
                    </div>
                  </div>
                </PhotoPill>
              </div>
            </div>

            <div className="site-name-top site-name-type site-name-fill" aria-hidden="true">
              {spacer(first)}
              <span ref={line2bRef} className="site-line">
                {letters(last, LINE2_START)}
              </span>
            </div>
          </div>
        </div>

        <a ref={chevronRef} href="#sobre" className="site-chevron" aria-label="Ir para a próxima seção">
          <Icon name="chevron-down" size={28} />
        </a>
      </div>
    </section>
  )
}
