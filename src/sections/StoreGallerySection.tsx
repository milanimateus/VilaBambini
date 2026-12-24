import { useEffect, useRef, useState } from 'react'
import { Lightbox } from '../components/Lightbox'
import { SectionHeader } from '../components/SectionHeader'
import { storeData } from '../data/storeData'

export function StoreGallerySection() {
  const { gallery } = storeData
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const [activeSlide, setActiveSlide] = useState(0)
  const mobileTrackRef = useRef<HTMLDivElement>(null)
  const slideRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const track = mobileTrackRef.current
    if (!track) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-index'))
            if (!Number.isNaN(index)) {
              setActiveSlide(index)
            }
          }
        }
      },
      { root: track, threshold: 0.6 },
    )

    for (const el of slideRefs.current) {
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [gallery.photos.length])

  const scrollToSlide = (index: number) => {
    const target = slideRefs.current[index]
    if (!target) return
    target.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
    setActiveSlide(index)
  }

  return (
    <section id={gallery.id} className="bg-cream py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={gallery.eyebrow} title={gallery.title} />

        {/* Texto afetivo de apresentação */}
        <div className="mx-auto mt-6 max-w-3xl space-y-4 text-center text-base leading-relaxed text-brown/90 sm:text-lg">
          {gallery.paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Mobile: carrossel horizontal deslizável nativo com scroll-snap + dots */}
        <div className="mt-10 md:hidden">
          <div
            ref={mobileTrackRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Fotos do interior da Vila Bambini"
            className="scrollbar-hide -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2"
          >
            {gallery.photos.map((photo, index) => (
              <figure
                key={photo.id}
                ref={(el) => {
                  slideRefs.current[index] = el
                }}
                data-index={index}
                className="w-[86%] shrink-0 snap-center overflow-hidden rounded-3xl border border-sage/15 bg-sand/50 shadow-card"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <figcaption className="bg-cream/90 px-4 py-3 text-center text-xs font-semibold text-forest">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Indicadores (dots) com área de toque mínima 44x44px */}
          <div className="mt-3 flex items-center justify-center gap-1" role="tablist" aria-label="Selecionar foto da galeria">
            {gallery.photos.map((photo, index) => {
              const isActive = index === activeSlide
              return (
                <button
                  key={photo.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Ver foto ${index + 1} de ${gallery.photos.length}: ${photo.caption}`}
                  onClick={() => scrollToSlide(index)}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full"
                >
                  <span
                    className={`h-2.5 rounded-full transition-all ${
                      isActive ? 'w-7 bg-forest' : 'w-2.5 bg-sage/40'
                    }`}
                  />
                </button>
              )
            })}
          </div>
        </div>

        {/* Desktop: mosaico harmonioso com clique para ampliar (Lightbox) */}
        <div className="mt-12 hidden md:grid md:grid-cols-4 md:grid-rows-2 md:gap-4 lg:gap-5">
          {gallery.photos.map((photo, index) => {
            const isFeatured = Boolean(photo.featured) || index === 0
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Ampliar foto: ${photo.caption}`}
                className={`group relative overflow-hidden rounded-3xl border border-sage/15 bg-sand/50 text-left shadow-card transition-shadow hover:shadow-soft ${
                  isFeatured
                    ? 'md:col-span-2 md:row-span-2 min-h-[380px] lg:min-h-[440px]'
                    : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-dark/80 via-forest-dark/35 to-transparent px-4 pt-8 pb-3.5 text-sm font-semibold text-cream opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {photo.caption}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          photos={gallery.photos}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={setLightboxIndex}
        />
      )}
    </section>
  )
}
