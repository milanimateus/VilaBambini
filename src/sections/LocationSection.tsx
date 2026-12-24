import {
  ClockIcon,
  InfoIcon,
  MapPinIcon,
  NavigationIcon,
  WhatsAppIcon,
} from '../components/Icons'
import { SectionHeader } from '../components/SectionHeader'
import { buildWhatsAppUrl, storeData } from '../data/storeData'

export function LocationSection() {
  const { location, contact } = storeData
  const whatsappUrl = buildWhatsAppUrl()

  return (
    <section id={location.id} className="bg-cream py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={location.eyebrow}
          title={location.title}
          subtitle={location.subtitle}
        />

        {/* Mobile: 1 coluna (informações primeiro, mapa abaixo) | Desktop: 2 colunas lado a lado com mapa em altura total */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Coluna esquerda: endereço, horários, aviso de feriados e botões */}
          <div className="flex flex-col justify-between rounded-3xl border border-sage/20 bg-sand/50 p-6 shadow-card sm:p-8 lg:col-span-6">
            <div className="space-y-6">
              {/* Endereço */}
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cream text-caramel-dark shadow-xs ring-1 ring-caramel/25">
                  <MapPinIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-forest">
                    {location.placeName}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed font-medium text-brown sm:text-base">
                    {location.addressLine1}
                  </p>
                  <p className="text-sm text-brown/80">{location.addressLine2}</p>
                </div>
              </div>

              {/* Horários padrão */}
              <div className="flex items-start gap-3.5 border-t border-caramel/20 pt-6">
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cream text-caramel-dark shadow-xs ring-1 ring-caramel/25">
                  <ClockIcon className="h-5 w-5" />
                </span>
                <div className="w-full">
                  <h3 className="font-serif text-lg font-semibold text-forest">
                    {location.hoursTitle}
                  </h3>
                  <dl className="mt-2.5 space-y-2 text-sm sm:text-base">
                    {location.hours.map((entry) => (
                      <div
                        key={entry.days}
                        className="flex flex-wrap items-baseline justify-between gap-2 border-b border-caramel/15 pb-2 last:border-b-0 last:pb-0"
                      >
                        <dt className="font-medium text-brown">{entry.days}</dt>
                        <dd className="font-bold text-forest">{entry.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {/* Aviso suave obrigatório sobre feriados e datas especiais */}
              <div
                role="note"
                className="flex items-start gap-3 rounded-2xl border border-caramel/35 bg-cream/90 p-4 text-xs leading-relaxed text-brown sm:text-sm"
              >
                <InfoIcon className="mt-0.5 h-5 w-5 shrink-0 text-caramel-dark" />
                <p>{location.holidayNotice}</p>
              </div>
            </div>

            {/* Botões de ação (WhatsApp + Google Maps + Waze) */}
            <div className="mt-7 space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-forest px-6 py-3.5 text-base font-bold text-cream shadow-soft transition-colors hover:bg-forest-dark"
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                <span>{location.whatsappButtonLabel}</span>
              </a>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-forest/25 bg-cream px-5 py-3 text-sm font-bold text-forest transition-colors hover:border-forest hover:bg-sand/70"
                >
                  <MapPinIcon className="h-4 w-4 shrink-0 text-caramel-dark" />
                  <span>{location.googleMapsButtonLabel}</span>
                </a>

                <a
                  href={contact.wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-forest/25 bg-cream px-5 py-3 text-sm font-bold text-forest transition-colors hover:border-forest hover:bg-sand/70"
                >
                  <NavigationIcon className="h-4 w-4 shrink-0 text-caramel-dark" />
                  <span>{location.wazeButtonLabel}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Coluna direita: Mapa incorporado gratuito por endereço/query */}
          <div className="overflow-hidden rounded-3xl border border-sage/20 bg-sand/40 shadow-card lg:col-span-6">
            <div className="h-[320px] w-full sm:h-[360px] lg:h-full lg:min-h-[460px]">
              <iframe
                src={contact.googleMapsEmbedUrl}
                title={location.mapTitle}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
