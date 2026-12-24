import { HighlightIcon } from '../components/Icons'
import { storeData } from '../data/storeData'

export function HighlightsBar() {
  return (
    <section
      aria-label="Diferenciais da Vila Bambini"
      className="border-y border-caramel/20 bg-sand py-8 sm:py-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ul className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {storeData.highlights.map((item) => (
            <li
              key={item.id}
              className="flex flex-col items-center rounded-2xl bg-cream/65 px-3.5 py-4 text-center shadow-card/40 ring-1 ring-caramel/15 sm:px-5 sm:py-5"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cream text-forest shadow-xs ring-1 ring-caramel/30">
                <HighlightIcon name={item.icon} className="h-5 w-5 text-caramel-dark" />
              </span>

              <h2 className="mt-3 font-serif text-base leading-snug font-semibold text-forest sm:text-lg">
                {item.title}
              </h2>

              <p className="mt-1 text-xs leading-relaxed text-brown/85 sm:text-sm">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
