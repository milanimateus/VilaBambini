import { useEffect, useState } from 'react'
import { CloseIcon, MenuIcon, WhatsAppIcon } from '../components/Icons'
import { buildWhatsAppUrl, storeData } from '../data/storeData'

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const whatsappUrl = buildWhatsAppUrl()

  useEffect(() => {
    if (!isMenuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-sand/90 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Logo com mix-blend-multiply para fusão suave com o fundo cream */}
        <a
          href="#topo"
          onClick={closeMenu}
          className="flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-xl py-1"
          aria-label={`${storeData.brand.fullName} — Ir para o início`}
        >
          <img
            src={storeData.brand.logoSrc}
            alt={storeData.brand.logoAlt}
            className="h-12 w-auto object-contain mix-blend-multiply sm:h-14"
            width={112}
            height={56}
          />
        </a>

        {/* Navegação Desktop */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-1 md:flex">
          {storeData.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center rounded-full px-3.5 text-sm font-semibold text-brown transition-colors hover:bg-sand/70 hover:text-forest lg:px-4"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA WhatsApp Desktop (contraste WCAG AA: Verde Floresta + Cream) */}
        <div className="hidden md:block">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-bold text-cream shadow-card transition-colors hover:bg-forest-dark"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile: apenas menu hambúrguer (sem repetir botão WhatsApp ao lado do Hero) */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={isMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-sage/30 bg-cream text-forest transition-colors hover:bg-sand/70 md:hidden"
        >
          {isMenuOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
        </button>
      </div>

      {/* Drawer Mobile */}
      {isMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Menu mobile"
          className="border-t border-sand bg-cream px-4 pt-3 pb-5 shadow-soft md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {storeData.navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={closeMenu}
                  className="flex min-h-[44px] items-center rounded-xl px-4 text-base font-semibold text-brown transition-colors hover:bg-sand/70 hover:text-forest"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t border-sand/80 pt-4">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-base font-bold text-cream shadow-card transition-colors hover:bg-forest-dark"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>{storeData.hero.primaryCtaLabel}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
