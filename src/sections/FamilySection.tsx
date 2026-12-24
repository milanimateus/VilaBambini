import { SectionHeader } from '../components/SectionHeader'
import { storeData } from '../data/storeData'

export function FamilySection() {
  const { family } = storeData

  return (
    <section id={family.id} className="bg-cream py-16 sm:py-20 lg:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        {/* Foto da família (acima no mobile, coluna esquerda no desktop) */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-2.5 -z-10 rounded-[2rem] bg-sand/85 sm:-inset-3.5"
            />
            <div className="overflow-hidden rounded-3xl border border-sage/20 bg-sand shadow-soft">
              <img
                src={family.image.src}
                alt={family.image.alt}
                loading="lazy"
                className="aspect-[4/4.4] w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* História e assinatura (abaixo no mobile, coluna direita no desktop) */}
        <div className="lg:col-span-7">
          <SectionHeader eyebrow={family.eyebrow} title={family.title} align="left" />

          <div className="mt-6 space-y-4 text-base leading-relaxed text-brown/90 sm:text-lg">
            {family.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-7 inline-flex flex-col">
            <p className="font-script text-3xl text-forest sm:text-4xl">{family.signature}</p>
            <span
              aria-hidden="true"
              className="mt-1 h-0.5 w-28 rounded-full bg-caramel/70"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
