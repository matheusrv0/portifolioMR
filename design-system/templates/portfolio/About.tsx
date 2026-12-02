import { Icon } from '../../components/actions/Icon'
import { GlowBackground } from '../../components/brand/GlowBackground'
import { ProfileCard } from '../../components/surfaces/ProfileCard'
import { CONTACTS } from './data'

const paragraph = 'm-0 text-(length:--fs-about) leading-loose text-pretty text-fg-body'

/** Seção "Sobre": crachá à esquerda, "Opa!" e três parágrafos com a frase final em negrito. */
export function About() {
  return (
    <GlowBackground preset="corner">
      <section
        id="sobre"
        className="mx-auto box-border grid max-w-content grid-cols-[repeat(auto-fit,minmax(min(100%,var(--tpl-about-col)),1fr))] items-center gap-(--tpl-about-gap) pt-(--tpl-about-pad-top) pb-10 px-gutter"
      >
        <div className="flex justify-center">
          <ProfileCard
            name="Matheus Rondon"
            role="Web Developer"
            contacts={[
              { icon: <Icon name="instagram" size={18} />, label: CONTACTS.instagram },
              { icon: <Icon name="github" size={18} />, label: CONTACTS.github },
              { icon: <Icon name="mail" size={18} />, label: CONTACTS.email },
            ]}
          />
        </div>
        <div className="flex flex-col gap-6">
          <h2 className="mr-display-grad m-0 text-(length:--fs-about-title) font-semibold leading-tight tracking-(--ls-about-title)">
            Opa!
          </h2>
          <p className={paragraph}>
            Prazer, meu nome é Matheus Rondon. Sou desenvolvedor web e crio sites sob medida para marcas que querem ser
            levadas a sério.
          </p>
          <p className={paragraph}>
            Trabalho do layout ao deploy: design de interface, front-end e performance, áreas que me permitem unir
            estratégia, estética e código limpo em cada projeto.
          </p>
          <p className={paragraph}>
            Além disso, construo e-commerces e landing pages de conversão, e venho me aprofundando cada vez mais em
            motion e interações,{' '}
            <b className="font-semibold text-cream-100">o detalhe que separa um site bom de um site memorável.</b>
          </p>
        </div>
      </section>
      <div
        aria-hidden="true"
        className="h-(--ruler-height) border-y border-white-alpha-35 bg-(image:--grad-ruler)"
      />
    </GlowBackground>
  )
}
