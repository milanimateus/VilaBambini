import { CategoriesSection } from './sections/CategoriesSection'
import { FamilySection } from './sections/FamilySection'
import { Footer } from './sections/Footer'
import { HeroSection } from './sections/HeroSection'
import { HighlightsBar } from './sections/HighlightsBar'
import { LocationSection } from './sections/LocationSection'
import { Navbar } from './sections/Navbar'
import { ReviewsSection } from './sections/ReviewsSection'
import { StoreGallerySection } from './sections/StoreGallerySection'

export function App() {
  return (
    <div className="min-h-dvh bg-cream text-brown">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-full focus:bg-forest focus:px-5 focus:py-2.5 focus:text-sm focus:font-bold focus:text-cream focus:shadow-soft"
      >
        Pular para o conteúdo principal
      </a>
      <Navbar />
      <main id="conteudo-principal">
        <HeroSection />
        <HighlightsBar />
        <StoreGallerySection />
        <CategoriesSection />
        <FamilySection />
        <ReviewsSection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
