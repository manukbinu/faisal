import { Footer } from './components/layout/Footer.tsx'
import { Header } from './components/layout/Header.tsx'
import { MobileActionBar } from './components/layout/MobileActionBar.tsx'
import { About } from './components/sections/About.tsx'
import { Contact } from './components/sections/Contact.tsx'
import { Experience } from './components/sections/Experience.tsx'
import { Hero } from './components/sections/Hero.tsx'
import { Recognition } from './components/sections/Recognition.tsx'
import { Skills } from './components/sections/Skills.tsx'
import { Work } from './components/sections/Work.tsx'

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-3 focus-visible:z-50 focus-visible:rounded-xl focus-visible:bg-brand focus-visible:px-4 focus-visible:py-2.5 focus-visible:text-sm focus-visible:font-semibold focus-visible:text-on-brand"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Work />
        <Recognition />
        <Contact />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  )
}
