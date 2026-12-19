import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import About from './components/About'
import Achievements from './components/Achievements'
import BackToTop from './components/BackToTop'
import Contact from './components/Contact'
import CustomCursor from './components/CustomCursor'
import Education from './components/Education'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import NotFound from './components/NotFound'
import Projects from './components/Projects'
import Skills from './components/Skills'

export default function App() {
  const [showLoader, setShowLoader] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShowLoader(false), 850)
    return () => clearTimeout(timer)
  }, [])

  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  const route = window.location.pathname.replace(/\/$/, '')
  const isHome = route === base || route === `${base}/index.html`

  if (!isHome) return <NotFound />

  return (
    <>
      <AnimatePresence>{showLoader ? <Loader /> : null}</AnimatePresence>
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-[110] rounded-lg bg-neon px-4 py-2 font-mono text-xs text-ink focus:not-sr-only"
      >
        Skip to content
      </a>
      <CustomCursor />
      <Navbar />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Achievements />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
