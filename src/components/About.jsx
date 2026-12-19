import { ArrowUpRight, Braces, CircleCheck, Sparkles } from 'lucide-react'
import { profile } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 h-64 bg-accent/[0.04] blur-[120px]" />
      <div className="section-shell grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <Reveal>
          <SectionHeading
            id="about-heading"
            eyebrow="01 / introduction"
            title="about-me"
            description="A little context about the developer behind the terminal."
          />
          <div className="space-y-5 text-[15px] leading-8 text-slate-300 sm:text-base">
            {profile.about.map((paragraph, index) => (
              <p key={paragraph} className={index === 0 ? 'text-lg text-white sm:text-xl' : ''}>
                {paragraph}
              </p>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn-primary">
              Let&apos;s connect <ArrowUpRight size={17} />
            </a>
            <a href={`mailto:${profile.email}`} className="btn-secondary">
              Say hello
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -right-4 -top-5 h-32 w-32 rounded-full border border-neon/20" />
            <div className="absolute -bottom-6 -left-5 h-40 w-40 rounded-full border border-accent/20" />
            <div className="surface relative overflow-hidden p-1 shadow-glow">
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28CA42]" />
                </div>
                <span className="font-mono text-[11px] text-slate-500">profile.tsx</span>
                <Braces size={14} className="text-slate-600" />
              </div>

              <div className="relative px-5 py-6 font-mono text-xs leading-7 sm:text-[13px]">
                <div className="flex items-center gap-4">
                  <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-neon/30 bg-gradient-to-br from-accent/25 via-[#0D121D] to-neon/10 font-sans text-2xl font-bold text-white shadow-neon">
                    RR
                    <span className="absolute -bottom-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full border border-line bg-[#0D121D] text-neon shadow-lg">
                      <Sparkles size={13} />
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-slate-500">const developer = {'{'}</p>
                    <p className="truncate text-slate-300">
                      name: <span className="text-neon">&apos;{profile.name}&apos;</span>,
                    </p>
                    <p className="truncate text-slate-300">
                      role: <span className="text-[#8FBCFF]">&apos;{profile.role}&apos;</span>,
                    </p>
                  </div>
                </div>
                <div className="mt-5 space-y-1 text-slate-400">
                  <p>
                    <span className="text-slate-600">  </span>location: <span className="text-slate-200">&apos;{profile.location}&apos;</span>,
                  </p>
                  <p>
                    <span className="text-slate-600">  </span>focus: <span className="text-slate-200">&apos;full-stack web apps&apos;</span>,
                  </p>
                  <p>
                    <span className="text-slate-600">  </span>status: <span className="text-neon">&apos;{profile.status}&apos;</span>,
                  </p>
                  <p className="text-slate-500">{'}'}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-white/[0.02] px-4 py-3 font-mono text-[10px] text-slate-500">
                <span className="flex items-center gap-1.5 text-neon/80">
                  <CircleCheck size={12} /> build passing
                </span>
                <span>main · MERN · React · Node</span>
              </div>
            </div>

            <div className="absolute -bottom-5 right-2 hidden rounded-xl border border-neon/20 bg-[#0D121D] px-4 py-3 shadow-neon sm:block">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">experience</p>
              <p className="mt-1 font-mono text-sm text-neon">0 → 1 → scale</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
