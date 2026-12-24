import {
  ArrowUpIcon,
  ClockIcon,
  HeartLeafDivider,
  InstagramIcon,
  MapPinIcon,
  NavigationIcon,
  WhatsAppIcon,
} from '../components/Icons'
import { buildWhatsAppUrl, storeData } from '../data/storeData'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { brand, contact, footer, location, navigation } = storeData
  const whatsappUrl = buildWhatsAppUrl()

  return (
    <footer className="relative bg-forest text-cream">
      {/* Arco suave de transição inspirado no arco da logo */}
      <div aria-hidden="true" className="overflow-hidden bg-cream leading-none">
        <svg
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          className="block h-8 w-full sm:h-12"
        >
          <path
            d="M0,56 Q720,0 1440,56 L1440,56 L0,56 Z"
            fill="#2E4A29"
          />
          <path
            d="M0,56 Q720,0 1440,56"
            fill="none"
            stroke="#C6945E"
            strokeWidth="2"
            opacity="0.5"
          />
        </svg>
      </div>

      {/* Brilho orgânico discreto no fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-sage/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-10 pb-10 sm:px-6 sm:pt-14 sm:pb-12 lg:px-8">
        {/* Grid principal em 3 colunas no desktop */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Coluna 1: Selo da marca, slogan e canais de contato */}
          <div className="flex flex-col items-center text-center md:col-span-2 lg:col-span-5 lg:items-start lg:text-left">
            <a
              href="#topo"
              aria-label={`${brand.fullName} — Voltar ao início`}
              className="inline-flex items-center justify-center rounded-3xl bg-cream px-5 py-3 shadow-soft ring-1 ring-caramel/45 transition-transform hover:scale-[1.02] focus-visible:outline-cream"
            >
              <img
                src={brand.logoSrc}
                alt={brand.logoAlt}
                loading="lazy"
                className="h-16 w-auto object-contain mix-blend-multiply sm:h-20"
                width={160}
                height={80}
              />
            </a>

            <p className="mt-4 font-script text-2xl text-sand sm:text-[1.75rem]">
              “{brand.slogan}”
            </p>

            <p className="mt-2 max-w-sm text-sm leading-relaxed text-cream/85">
              {footer.tagline}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-sand px-5 py-2.5 text-sm font-bold text-forest shadow-card transition-colors hover:bg-cream focus-visible:outline-cream"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>WhatsApp</span>
              </a>

              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${footer.instagramLabel} ${contact.instagramHandle}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-cream/25 bg-cream/10 px-5 py-2.5 text-sm font-bold text-cream transition-colors hover:bg-cream/20 focus-visible:outline-cream"
              >
                <InstagramIcon className="h-4 w-4 shrink-0 text-caramel" />
                <span>{contact.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Coluna 2: Navegação rápida */}
          <nav
            aria-label="Links do rodapé"
            className="flex flex-col items-center text-center md:items-start md:text-left lg:col-span-3"
          >
            <h2 className="text-xs font-bold tracking-[0.22em] text-caramel uppercase">
              Navegue pela Vila
            </h2>

            <ul className="mt-4 flex flex-col items-center gap-0.5 md:items-start">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg px-2 text-sm font-semibold text-sand/95 transition-colors hover:text-cream focus-visible:outline-cream md:px-0"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-caramel/65 transition-transform group-hover:scale-125 group-hover:bg-caramel"
                    />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Coluna 3: Endereço, horários e rota */}
          <div className="flex flex-col items-center text-center md:items-start md:text-left lg:col-span-4">
            <h2 className="text-xs font-bold tracking-[0.22em] text-caramel uppercase">
              Visite a Loja
            </h2>

            <div className="mt-4 space-y-4 text-sm text-sand/90">
              <div className="flex flex-col items-center gap-1.5 md:flex-row md:items-start md:gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-caramel" />
                <div>
                  <p className="font-bold text-cream">{location.placeName}</p>
                  <p>{location.addressLine1}</p>
                  <p className="text-sand/80">{location.addressLine2}</p>
                </div>
              </div>

              <div className="flex flex-col items-center gap-1.5 md:flex-row md:items-start md:gap-2.5">
                <ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-caramel" />
                <ul className="space-y-1">
                  {location.hours.map((entry) => (
                    <li key={entry.days}>
                      <span className="text-sand/85">{entry.days}:</span>{' '}
                      <strong className="font-bold text-cream">{entry.time}</strong>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-1">
                <a
                  href={contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg text-sm font-bold text-cream underline decoration-caramel/80 decoration-2 underline-offset-4 transition-colors hover:text-sand focus-visible:outline-cream"
                >
                  <NavigationIcon className="h-4 w-4 shrink-0 text-caramel" />
                  <span>Traçar rota no Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Divisor ornamental inspirado na logo */}
        <div className="mt-10 flex items-center justify-center">
          <HeartLeafDivider tone="dark" className="h-5 w-44" />
        </div>

        {/* Barra inferior de copyright e retorno ao topo */}
        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-cream/15 pt-6 text-center text-xs text-sand/80 sm:flex-row sm:text-left">
          <p>
            © {CURRENT_YEAR} {brand.copyrightName}. Todos os direitos reservados.
          </p>

          <a
            href="#topo"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-cream/25 bg-cream/8 px-4 py-2 text-xs font-bold text-cream transition-colors hover:border-caramel/70 hover:bg-cream/15 focus-visible:outline-cream"
          >
            <ArrowUpIcon className="h-4 w-4 shrink-0 text-caramel" />
            <span>{footer.backToTopLabel}</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
