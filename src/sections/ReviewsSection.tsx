import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeftIcon, ChevronRightIcon, StarIcon } from '../components/Icons'
import { SectionHeader } from '../components/SectionHeader'
import { storeData } from '../data/storeData'

export function ReviewsSection() {
  const { reviews, contact } = storeData
  const trackRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLElement | null)[]>([])

  const [activeIndex, setActiveIndex] = useState(0)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(reviews.items.length > 1)

  const updateScrollState = useCallback(() => {
    const track = trackRef.current
    if (!track) return

    const maxScrollLeft = track.scrollWidth - track.clientWidth
    setCanScrollPrev(track.scrollLeft > 8)
    setCanScrollNext(maxScrollLeft - track.scrollLeft > 8)

    // Identifica o card mais alinhado ao ponto de referência do trilho
    const trackRect = track.getBoundingClientRect()
    const referenceX =
      window.innerWidth < 640
        ? trackRect.left + trackRect.width / 2
        : trackRect.left + 24

    let closestIndex = 0
    let closestDistance = Number.POSITIVE_INFINITY

    cardRefs.current.forEach((card, index) => {
      if (!card) return
      const rect = card.getBoundingClientRect()
      const cardRefX = window.innerWidth < 640 ? rect.left + rect.width / 2 : rect.left
      const distance = Math.abs(cardRefX - referenceX)
      if (distance < closestDistance) {
        closestDistance = distance
        closestIndex = index
      }
    })

    setActiveIndex(closestIndex)
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    let rafId = 0
    const onScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(updateScrollState)
    }

    updateScrollState()
    track.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', updateScrollState)

    return () => {
      cancelAnimationFrame(rafId)
      track.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [updateScrollState])

  const scrollToIndex = useCallback((index: number) => {
    const track = trackRef.current
    const card = cardRefs.current[index]
    if (!track || !card) return

    const left =
      window.innerWidth < 640
        ? card.offsetLeft - (track.clientWidth - card.clientWidth) / 2
        : card.offsetLeft - track.offsetLeft

    track.scrollTo({ left: Math.max(0, left), behavior: 'smooth' })
    setActiveIndex(index)
  }, [])

  const scrollByStep = useCallback((direction: -1 | 1) => {
    const track = trackRef.current
    const firstCard = cardRefs.current[0]
    if (!track || !firstCard) return

    const gap = 20 // gap-5
    const step = firstCard.clientWidth + gap
    track.scrollBy({ left: direction * step, behavior: 'smooth' })
  }, [])

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      scrollByStep(-1)
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      scrollByStep(1)
    }
  }

  return (
    <section
      id={reviews.id}
      className="border-y border-caramel/20 bg-sand/55 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={reviews.eyebrow}
          title={reviews.title}
          subtitle={reviews.subtitle}
        />

        {/* Região do carrossel interativo */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Avaliações de clientes da Vila Bambini"
          onKeyDown={handleKeyDown}
          className="relative mt-10 sm:mt-12 md:px-14"
        >
          {/* Setas laterais (Desktop / Tablet) */}
          <button
            type="button"
            onClick={() => scrollByStep(-1)}
            disabled={!canScrollPrev}
            aria-label="Ver avaliação anterior"
            className="absolute top-1/2 left-0 z-10 hidden min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full border border-sage/30 bg-cream text-forest shadow-card transition-colors hover:border-forest hover:bg-forest hover:text-cream disabled:pointer-events-none disabled:opacity-35 md:inline-flex"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={() => scrollByStep(1)}
            disabled={!canScrollNext}
            aria-label="Ver próxima avaliação"
            className="absolute top-1/2 right-0 z-10 hidden min-h-[44px] min-w-[44px] -translate-y-1/2 items-center justify-center rounded-full border border-sage/30 bg-cream text-forest shadow-card transition-colors hover:border-forest hover:bg-forest hover:text-cream disabled:pointer-events-none disabled:opacity-35 md:inline-flex"
          >
            <ChevronRightIcon className="h-5 w-5" />
          </button>

          {/* Trilho com CSS Scroll Snap (swipe nativo fluido no mobile) */}
          <div
            ref={trackRef}
            tabIndex={0}
            aria-label="Lista deslizável de depoimentos (use as setas ou arraste para o lado)"
            className="scrollbar-hide -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-2 md:mx-0 md:px-0"
          >
            {reviews.items.map((review, index) => (
              <article
                key={review.id}
                ref={(el) => {
                  cardRefs.current[index] = el
                }}
                aria-roledescription="slide"
                aria-label={`Avaliação ${index + 1} de ${reviews.items.length}: ${review.author}`}
                className="flex w-[86%] shrink-0 snap-center flex-col overflow-hidden rounded-3xl border border-sage/15 bg-cream shadow-card sm:w-[calc(50%-0.625rem)] sm:snap-start lg:w-[calc(33.333%-0.834rem)]"
              >
                <div className="overflow-hidden bg-sand/40">
                  <img
                    src={review.photo.src}
                    alt={review.photo.alt}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  {/* 5 estrelas em Caramelo (#C6945E) */}
                  <div
                    role="img"
                    aria-label={`Avaliação ${review.rating} de 5 estrelas`}
                    className="flex items-center gap-1 text-caramel"
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <StarIcon
                        key={starIdx}
                        filled={starIdx < review.rating}
                        className="h-4 w-4"
                      />
                    ))}
                  </div>

                  <blockquote className="mt-3.5 flex-1 text-sm leading-relaxed text-brown/90 sm:text-[0.95rem]">
                    <p>“{review.comment}”</p>
                  </blockquote>

                  <footer className="mt-5 border-t border-sand pt-3.5">
                    <p className="font-serif text-base font-semibold text-forest">
                      {review.author}
                    </p>
                    <p className="text-xs font-semibold text-sage-dark">{review.context}</p>
                  </footer>
                </div>
              </article>
            ))}
          </div>

          {/* Indicadores (dots) com área de toque mínima 44x44px */}
          <div
            role="tablist"
            aria-label="Navegar entre avaliações"
            className="mt-4 flex items-center justify-center gap-1"
          >
            {reviews.items.map((review, index) => {
              const isActive = index === activeIndex
              return (
                <button
                  key={review.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Ir para avaliação de ${review.author}`}
                  onClick={() => scrollToIndex(index)}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full"
                >
                  <span
                    className={`h-2.5 rounded-full transition-all ${
                      isActive ? 'w-7 bg-forest' : 'w-2.5 bg-sage/40 hover:bg-sage/70'
                    }`}
                  />
                </button>
              )
            })}
          </div>
        </div>

        {/* Convite discreto para avaliar no Google */}
        <div className="mt-6 flex flex-col items-center justify-center gap-1.5 text-center sm:flex-row sm:gap-2.5">
          <p className="text-sm font-medium text-brown">{reviews.googleInviteText}</p>
          <a
            href={contact.googleReviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-sm font-bold text-forest underline decoration-caramel decoration-2 underline-offset-4 transition-colors hover:text-forest-dark"
          >
            <StarIcon filled className="h-4 w-4 text-caramel" />
            <span>{reviews.googleInviteLinkLabel}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
