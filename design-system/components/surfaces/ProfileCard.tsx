import type { CSSProperties, ReactNode } from 'react'
import { cn } from '../../lib/utils'

export interface ProfileContact {
  icon?: ReactNode
  label: ReactNode
}

export interface ProfileCardProps {
  name: string
  role?: string
  /** URL da foto. Sem foto, mostra o placeholder "foto". */
  photo?: string
  contacts?: ProfileContact[]
  className?: string
  style?: CSSProperties
}

/**
 * Crachá da seção "Sobre": foto no topo, nome + cargo e linhas de contato, com um card tinta
 * inclinado atrás. Largura fixa de 420px (token `--profile-width`).
 */
export function ProfileCard({ name, role, photo, contacts = [], className, style }: ProfileCardProps) {
  return (
    <div className={cn('relative w-(--profile-width) font-sans', className)} style={style}>
      <div
        aria-hidden="true"
        className="absolute top-(--profile-back-top) right-(--profile-back-right) left-(--profile-back-left) h-(--profile-back-height) rotate-(--profile-back-rotate) rounded-xl bg-ink-400"
      />
      <div className="relative overflow-hidden rounded-xl bg-sand-300">
        {photo ? (
          <img
            src={photo}
            alt={`Foto de ${name}`}
            className="block aspect-[1/1.08] w-full rounded-b-xl object-cover"
          />
        ) : (
          <div
            data-empty=""
            className="grid aspect-[1/1.08] place-items-center rounded-b-xl bg-ink-600 text-caption text-placeholder"
          >
            foto
          </div>
        )}
        <div className="p-(--profile-body-pad)">
          <div className="mb-(--profile-name-gap) flex items-baseline justify-between">
            <span className="text-ui-lg tracking-ui text-fg-on-light">{name}</span>
            {role ? <span className="text-micro text-fg-on-light-muted">{role}</span> : null}
          </div>
          {contacts.length > 0 ? (
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {contacts.map((contact, index) => (
                <li key={index} className="flex items-center gap-3 text-ui text-fg-on-light">
                  {contact.icon}
                  {contact.label}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </div>
  )
}
