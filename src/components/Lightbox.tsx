import { useEffect, useRef } from 'react'
import type { GalleryPhoto } from '../types/store'
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './Icons'

interface LightboxProps {
  photos: GalleryPhoto[]
  activeIndex: number
  onClose: () => void
  onChangeIndex: (nextIndex: number) => void
}

export function Lightbox({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const photo = photos[activeIndex]
  const total = photos.length

  useEffect(() => {
    closeButtonRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + total) % total)
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % total)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeIndex, onChangeIndex, onClose, total])

  if (!photo) return null

  const goPrev = () => onChangeIndex((activeIndex - 1 + total) % total)
  const goNext = () => onChangeIndex((activeIndex + 1) % total)

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Visualização ampliada: ${photo.caption}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-forest-dark/90 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-full w-full max-w-4xl flex-col items-center"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Barra superior com contador e botão fechar */}
        <div className="mb-3 flex w-full items-center justify-between text-cream">
          <span className="rounded-full bg-cream/15 px-3.5 py-1 text-xs font-bold tracking-wider">
            {activeIndex + 1} / {total}
          </span>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar visualização ampliada"
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-cream/15 text-cream transition-colors hover:bg-cream/25 focus-visible:outline-cream"
          >
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Imagem ampliada + setas de navegação */}
        <div className="relative flex w-full items-center justify-center">
          {total > 1 && (
            <button
              type="button"
              onClick={goPrev}
              aria-label="Foto anterior"
              className="absolute left-2 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-cream/90 text-forest shadow-soft transition-colors hover:bg-cream sm:-left-5"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
          )}

          <figure className="w-full overflow-hidden rounded-3xl bg-cream shadow-soft">
            <img
              src={photo.src}
              alt={photo.alt}
              className="max-h-[72dvh] w-full bg-sand/50 object-contain"
            />
            <figcaption className="flex items-center justify-between gap-4 px-5 py-3.5 text-sm font-semibold text-forest">
              <span>{photo.caption}</span>
            </figcaption>
          </figure>

          {total > 1 && (
            <button
              type="button"
              onClick={goNext}
              aria-label="Próxima foto"
              className="absolute right-2 z-10 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-cream/90 text-forest shadow-soft transition-colors hover:bg-cream sm:-right-5"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
