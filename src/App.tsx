import { useCallback, useLayoutEffect, useState } from 'react'
import { Footer } from './components/Footer.tsx'
import { Journey } from './components/Journey.tsx'
import { Navbar } from './components/Navbar.tsx'
import { About } from './components/sections/About.tsx'
import { Contact } from './components/sections/Contact.tsx'
import { Education } from './components/sections/Education.tsx'
import { Experience } from './components/sections/Experience.tsx'
import { Hero } from './components/sections/Hero.tsx'
import { Projects } from './components/sections/Projects.tsx'
import { Recognition } from './components/sections/Recognition.tsx'
import { Skills } from './components/sections/Skills.tsx'
import { WhatsAppFab } from './components/WhatsAppFab.tsx'
import { initEffects } from './effects/effects.ts'

export default function App() {
  const [journeyOpen, setJourneyOpen] = useState(false)
  const openJourney = useCallback(() => setJourneyOpen(true), [])
  const closeJourney = useCallback(() => setJourneyOpen(false), [])

  // The page's motion works on the rendered sections, so it starts once they
  // exist, and before the first paint so nothing flashes into place.
  useLayoutEffect(() => initEffects(), [])

  return (
    <>
      {/* While the journey map is open, the page behind it cannot be reached. */}
      <div inert={journeyOpen}>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <Hero onOpenJourney={openJourney} />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Recognition />
          <Education />
          <Contact />
        </main>

        <Footer />
        <WhatsAppFab />
      </div>

      <Journey open={journeyOpen} onClose={closeJourney} />
    </>
  )
}
