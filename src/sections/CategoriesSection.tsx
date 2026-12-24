import { WhatsAppIcon } from '../components/Icons'
import { SectionHeader } from '../components/SectionHeader'
import { buildWhatsAppUrl, storeData } from '../data/storeData'

export function CategoriesSection() {
  const { categories } = storeData
  const whatsappUrl = buildWhatsAppUrl(categories.whatsappMessage)

  return (
    <section
      id={categories.id}
      className="border-y border-caramel/20 bg-sand/55 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={categories.eyebrow}
          title={categories.title}
          subtitle={categories.subtitle}
        />

        {/* Grid responsivo de categorias */}
        <ul className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {categories.items.map((category) => (
            <li
              key={category.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-sage/15 bg-cream shadow-card transition-transform duration-300 hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="overflow-hidden bg-sand/40">
                <img
                  src={category.image.src}
                  alt={category.image.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="font-serif text-xl font-semibold text-forest">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brown/85">
                  {category.description}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* Chamada discreta para perguntar sobre brinquedo específico no WhatsApp */}
        <div className="mt-10 flex flex-col items-center justify-center gap-2 text-center sm:mt-12 sm:flex-row sm:gap-3">
          <p className="text-sm font-medium text-brown sm:text-base">
            {categories.whatsappPrompt}
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-forest/25 bg-cream px-5 py-2 text-sm font-bold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-cream"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>{categories.whatsappLinkLabel}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
