import { Icon } from '../../components/actions/Icon'
import { GlowBackground } from '../../components/brand/GlowBackground'
import { ProfileCard } from '../../components/surfaces/ProfileCard'
import { contactLinks, externalProps } from './contacts'
import { EXAMPLE_CONTENT, type PortfolioContent } from './data'

const paragraph = 'm-0 text-(length:--fs-about) leading-loose text-pretty text-fg-body'

export interface AboutProps {
  content?: Pick<PortfolioContent, 'name' | 'role' | 'about' | 'contacts'>
}

/** Seção "Sobre": crachá à esquerda, título e parágrafos com a frase final em negrito. */
export function About({ content = EXAMPLE_CONTENT }: AboutProps) {
  const { name, role, about, contacts } = content
  const last = about.paragraphs.length - 1

  return (
    <GlowBackground preset="corner">
      <section
        id="sobre"
        className="mx-auto box-border grid max-w-content grid-cols-[repeat(auto-fit,minmax(min(100%,var(--tpl-about-col)),1fr))] items-center gap-(--tpl-about-gap) pt-(--tpl-about-pad-top) pb-10 px-gutter"
      >
        <div className="flex justify-center">
          <ProfileCard
            name={name}
            role={role}
            photo={about.photo}
            className="max-w-full"
            contacts={contactLinks(contacts).map((link) => ({
              icon: <Icon name={link.icon} size={18} />,
              label: (
                <a
                  href={link.href}
                  {...externalProps(link.external)}
                  className="min-w-0 wrap-anywhere text-fg-on-light no-underline ds-hover:underline"
                >
                  {link.label}
                </a>
              ),
            }))}
          />
        </div>
        <div className="flex min-w-0 flex-col gap-6">
          <h2 className="mr-display-grad m-0 text-(length:--fs-about-title) font-semibold leading-tight tracking-(--ls-about-title)">
            {about.title}
          </h2>
          {about.paragraphs.map((text, index) => (
            <p key={index} className={paragraph}>
              {text}
              {index === last && about.highlight ? (
                <>
                  {' '}
                  <b className="font-semibold text-cream-100">{about.highlight}</b>
                </>
              ) : null}
            </p>
          ))}
        </div>
      </section>
      <div
        aria-hidden="true"
        className="h-(--ruler-height) border-y border-white-alpha-35 bg-(image:--grad-ruler)"
      />
    </GlowBackground>
  )
}
