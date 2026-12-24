import { MapPinIcon, WhatsAppIcon } from '../components/Icons'
import { buildWhatsAppUrl, storeData } from '../data/storeData'

export function HeroSection() {
  const { hero } = storeData
  const whatsappUrl = buildWhatsAppUrl()

  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-cream pt-6 pb-12 sm:pt-10 sm:pb-16 lg:py-20"
    >
      {/* Brilho suave decorativo no fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-sand/70 blur-3xl lg:h-96 lg:w-96"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Coluna de conteúdo (prioridade above the fold no mobile) */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-caramel/40 bg-sand/75 px-3.5 py-1.5 text-xs font-bold tracking-wide text-forest sm:text-sm">
            <MapPinIcon className="h-4 w-4 shrink-0 text-caramel-dark" />
            <span>{hero.badge}</span>
          </div>

          <h1 className="mt-4 font-serif text-4xl leading-[1.12] font-semibold tracking-tight text-forest sm:text-5xl lg:text-[3.35rem]">
            {hero.title}
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-brown/90 sm:mt-5 sm:text-lg">
            {hero.subtitle}
          </p>

          {/* CTAs com contraste WCAG AA e alvo de toque confortável (>= 48px) */}
          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-forest px-7 py-3.5 text-base font-bold text-cream shadow-soft transition-all hover:bg-forest-dark active:scale-[0.99]"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>{hero.primaryCtaLabel}</span>
            </a>

            <a
              href={hero.secondaryCtaHref}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-forest/25 bg-cream px-6 py-3.5 text-base font-bold text-forest transition-colors hover:border-forest hover:bg-sand/60"
            >
              <MapPinIcon className="h-5 w-5 shrink-0 text-caramel-dark" />
              <span>{hero.secondaryCtaLabel}</span>
            </a>
          </div>
        </div>

        {/* Coluna visual: foto em destaque do interior da loja */}
        <div className="lg:col-span-6">
          <figure className="relative mx-auto max-w-xl lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-2 -z-10 rounded-[2rem] bg-sand/85 sm:-inset-3"
            />
            <div className="overflow-hidden rounded-3xl border border-sage/20 bg-sand shadow-soft">
              <img
                src={hero.image.src}
                alt={hero.image.alt}
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>

            {hero.image.caption && (
              <figcaption className="mt-3 flex items-center justify-center gap-2 text-center text-xs font-semibold text-sage-dark sm:justify-end sm:text-sm">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-caramel" />
                <span>{hero.image.caption}</span>
              </figcaption>
            )}
          </figure>
        </div>
      </div>
    </section>
  )
}
