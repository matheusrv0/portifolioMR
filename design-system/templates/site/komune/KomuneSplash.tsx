import { useEffect } from 'react'
import { useKomune, wait } from './context'
import { KomuneLogo } from './KomuneLogo'

export interface KomuneSplashProps {
  /** A animação começou (o painel do capítulo abriu). */
  playing: boolean
  /** Fim da abertura: o app entra no Início. */
  onDone: () => void
}

/** Duração da abertura: as linhas se desenham, os nós aparecem, a palavra entra e segura um pouco. */
const SPLASH_MS = 2000

/** Abertura do app: o símbolo se monta e a palavra KOMUNE entra, como na abertura real. */
export function KomuneSplash({ playing, onDone }: KomuneSplashProps) {
  const { instant } = useKomune()

  useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(onDone, wait(instant, SPLASH_MS))
    return () => window.clearTimeout(timer)
  }, [playing, instant, onDone])

  return (
    <div className="kmn-splash" data-playing={playing}>
      <KomuneLogo />
    </div>
  )
}
