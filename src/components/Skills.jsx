import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  BrainCircuit,
  Code2,
  Database,
  Globe2,
  Layers3,
  Server,
  ShieldCheck,
  Terminal,
  Wrench,
} from 'lucide-react'
import { skillCategories } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const iconMap = {
  code: Code2,
  globe: Globe2,
  server: Server,
  database: Database,
  wrench: Wrench,
  shield: ShieldCheck,
  brain: BrainCircuit,
}

const filters = ['All', ...skillCategories.map((category) => category.title)]

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState('All')
  const visibleCategories =
    activeFilter === 'All'
      ? skillCategories
      : skillCategories.filter((category) => category.title === activeFilter)

  return (
    <section id="skills" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-accent/[0.06] blur-[120px]" />
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            id="skills-heading"
            eyebrow="02 / toolkit"
            title="tech-stack"
            description="The languages, frameworks, databases and practices I work with. No fake percentages — just the stack I actually use."
          />
          <div className="mb-8 flex flex-wrap items-center gap-2 font-mono text-xs text-slate-500">
            <Terminal size={15} className="text-neon" />
            <span>$ npm run skills --list</span>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={activeFilter === filter}
                className={`rounded-lg border px-3 py-2 font-mono text-[11px] transition-all duration-200 ${
                  activeFilter === filter
                    ? 'border-neon/30 bg-neon/[0.08] text-neon shadow-neon'
                    : 'border-white/[0.08] bg-white/[0.02] text-slate-400 hover:border-white/20 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const Icon = iconMap[category.icon] ?? Layers3
              return (
                <motion.article
                  key={category.title}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="group surface flex min-w-0 flex-col p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-[#8FBCFF] transition-colors group-hover:border-neon/30 group-hover:bg-neon/[0.07] group-hover:text-neon">
                      <Icon size={20} strokeWidth={1.7} />
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">
                      {String(category.items.length).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-5 text-sm font-semibold text-white">{category.title}</h3>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {category.items.map((item) => (
                      <span key={item} className="chip group-hover:border-white/[0.14]">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
