import { Analytics } from '@vercel/analytics/react'
import { LanguageProvider } from '@/i18n/LanguageContext'
import { Navbar } from '@/components/Navbar'
import { CursorGlow } from '@/components/CursorGlow'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Experience } from '@/components/Experience'
import { Projects } from '@/components/Projects'
import { Skills } from '@/components/Skills'
import { Certifications } from '@/components/Certifications'
import { Education } from '@/components/Education'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-paper text-ink dark:bg-navy dark:text-paper">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-ledger focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-paper dark:focus:bg-ledger-light dark:focus:text-navy"
        >
          Skip to main content
        </a>
        <CursorGlow />
        <Navbar />
        <main id="main-content">
          <Hero />
          <About />
          <div className="hr-line" />
          <Experience />
          <div className="hr-line" />
          <Projects />
          <div className="hr-line" />
          <Skills />
          <div className="hr-line" />
          <Education />
          <div className="hr-line" />
          <Certifications />
          <div className="hr-line" />
          <Contact />
        </main>
        <Footer />
        <Analytics />
      </div>
    </LanguageProvider>
  )
}

export default App
