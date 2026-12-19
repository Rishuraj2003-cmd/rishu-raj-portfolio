import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, TerminalSquare, X } from 'lucide-react'
import { navItems } from '../data/portfolio'
import useActiveSection from '../hooks/useActiveSection'

const sectionIds = navItems.map((item) => item.id)

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const activeId = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const goTo = (id) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-xl border px-3 py-2 transition-all duration-300 sm:px-4 ${
          scrolled || menuOpen
            ? 'border-white/10 bg-[#0B101B]/90 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl'
            : 'border-white/[0.06] bg-[#0B101B]/60 backdrop-blur-lg'
        }`}
      >
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault()
            goTo('home')
          }}
          className="group flex min-w-0 items-center gap-2.5 rounded-lg px-1 py-1 text-sm font-semibold"
          aria-label="Rishu Raj — back to home"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-accent/40 bg-accent/10 text-neon transition-colors group-hover:border-neon/50">
            <TerminalSquare size={17} strokeWidth={1.8} />
          </span>
          <span className="truncate font-mono text-[13px] text-white sm:text-sm">
            rishu<span className="text-neon">@</span>portfolio
            <span className="hidden text-muted sm:inline">: ~</span>
          </span>
        </a>

        <div className="hidden items-center gap-0.5 lg:flex">
          {navItems.map((item) => {
            const isActive = activeId === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(event) => {
                  event.preventDefault()
                  goTo(item.id)
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-md px-3 py-2 font-mono text-xs transition-colors duration-200 ${
                  isActive ? 'text-neon' : 'text-slate-400 hover:text-white'
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-md border border-neon/20 bg-neon/[0.07]"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                ) : null}
                <span className="relative">{item.label}</span>
              </a>
            )
          })}
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-2 rounded-md border border-white/[0.07] bg-white/[0.02] px-2.5 py-1.5 font-mono text-[10px] tracking-wide text-slate-400 xl:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-neon shadow-[0_0_8px_#00FF9C]" />
            SYSTEM ONLINE
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-neon/40 hover:text-neon lg:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-xl border border-white/10 bg-[#0B101B]/95 p-2 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <div className="grid grid-cols-2 gap-1 sm:grid-cols-3">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(event) => {
                    event.preventDefault()
                    goTo(item.id)
                  }}
                  aria-current={activeId === item.id ? 'page' : undefined}
                  className={`rounded-lg px-3 py-2.5 font-mono text-xs transition-colors ${
                    activeId === item.id
                      ? 'border border-neon/20 bg-neon/[0.07] text-neon'
                      : 'border border-transparent text-slate-300 hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
