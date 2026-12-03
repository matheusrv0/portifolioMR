import type { ReactNode } from 'react'

export interface PhotoPillProps {
  /** Caminho da foto. Vazio = silhueta neutra (S-02b). */
  photo?: string
  /** Texto alternativo da foto. Vazio = decorativa. */
  alt?: string
  /** `sm` = a pílula pequena do Contato. */
  size?: 'lg' | 'sm'
  /** Camadas por cima da foto (o nome em contorno, no Início). */
  children?: ReactNode
}

/** Foto em pílula, em preto e branco com véu azulado; ganha cor no hover. */
export function PhotoPill({ photo, alt = '', size = 'lg', children }: PhotoPillProps) {
  return (
    <div className={size === 'sm' ? 'site-pill site-pill--sm' : 'site-pill'}>
      {photo ? (
        <img className="site-shot" src={photo} alt={alt} />
      ) : (
        <svg className="site-shot" aria-hidden="true" viewBox="0 0 129 218" preserveAspectRatio="xMidYMax slice">
          <circle className="site-silhouette" cx="64.5" cy="92" r="27" />
          <path className="site-silhouette" d="M8 218c0-44 25-76 56.5-76S121 174 121 218Z" />
        </svg>
      )}
      <div className="site-tint" aria-hidden="true" />
      {children}
    </div>
  )
}
