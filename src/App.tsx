import { HeroSection } from './sections/HeroSection'
import { HighlightsBar } from './sections/HighlightsBar'
import { Navbar } from './sections/Navbar'

export function App() {
  return (
    <div className="min-h-dvh bg-cream text-brown">
      <Navbar />
      <main>
        <HeroSection />
        <HighlightsBar />
      </main>
    </div>
  )
}

export default App
