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
      <Navbar />
      <main>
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
