import { useEffect, useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Experience } from './components/Experience'
import { Certifications } from './components/Certifications'
import { Education } from './components/Education'
import { WriteUps } from './components/WriteUps'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { BackToTop } from './components/BackToTop'
import { PageLoader } from './components/PageLoader'

function App() {
  const [showLoader, setShowLoader] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setShowLoader(false), 1200)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <div className="relative min-h-screen bg-bg">
      {showLoader && <PageLoader />}

      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Education />
        <WriteUps />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </div>
  )
}

export default App