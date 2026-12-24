import { ArrowUpIcon, InstagramIcon } from '../components/Icons'
import { storeData } from '../data/storeData'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { brand, contact, footer, location } = storeData

  return (
    <footer className="bg-forest text-cream">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">
          {/* Assinatura tipográfica da marca em #FAF9F5 (sem fundo branco do JPG) */}
          <div className="flex flex-col items-center md:items-start">
            <a
              href="#topo"
              className="group inline-flex flex-col items-center rounded-xl py-1 focus-visible:outline-cream md:items-start"
              aria-label={`${brand.fullName} — Voltar ao início`}
            >
              <span className="font-serif text-3xl leading-none font-semibold tracking-tight text-cream">
                {brand.name}
              </span>
              <span className="mt-1.5 flex items-center gap-2 text-[0.7rem] font-bold tracking-[0.28em] text-sand uppercase">
                <span aria-hidden="true" className="h-px w-5 bg-caramel" />
                <span>{brand.subtitle}</span>
                <span aria-hidden="true" className="h-px w-5 bg-caramel" />
              </span>
            </a>

            <p className="mt-3 max-w-sm text-sm text-sand/90">{footer.tagline}</p>
          </div>

          {/* Ações do rodapé: Instagram + Voltar ao topo */}
          <div className="flex flex-col items-center gap-3 sm:flex-row">
            <a
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${footer.instagramLabel} ${contact.instagramHandle}`}
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-cream/25 bg-cream/10 px-5 py-2.5 text-sm font-bold text-cream transition-colors hover:bg-cream/20 focus-visible:outline-cream"
            >
              <InstagramIcon className="h-4 w-4 shrink-0 text-caramel" />
              <span>{contact.instagramHandle}</span>
            </a>

            <a
              href="#topo"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-cream/20 px-4 py-2.5 text-sm font-semibold text-sand transition-colors hover:border-cream/45 hover:text-cream focus-visible:outline-cream"
            >
              <ArrowUpIcon className="h-4 w-4 shrink-0" />
              <span>{footer.backToTopLabel}</span>
            </a>
          </div>
        </div>

        {/* Barra inferior de copyright e endereço resumido */}
        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-cream/15 pt-6 text-center text-xs text-sand/80 sm:flex-row sm:text-left">
          <p>
            © {CURRENT_YEAR} {brand.copyrightName}. Todos os direitos reservados.
          </p>
          <p>
            {location.placeName} • {location.addressLine2}
          </p>
        </div>
      </div>
    </footer>
  )
}
