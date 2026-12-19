import { GraduationCap, School } from 'lucide-react'
import { education } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Education() {
  return (
    <section id="education" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="pointer-events-none absolute right-1/4 top-1/2 h-80 w-80 rounded-full bg-accent/[0.045] blur-[130px]" />
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            id="education-heading"
            eyebrow="05 / academic record"
            title="education"
            description="The academic foundation behind the code."
          />
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-3">
          {education.map((item, index) => (
            <Reveal key={item.degree} delay={index * 0.08}>
              <article
                className={`surface relative flex h-full flex-col overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow ${
                  item.highlight ? 'border-accent/40 shadow-glow' : 'hover:border-accent/30'
                }`}
              >
                {item.highlight ? (
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon to-transparent" />
                ) : null}
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                      item.highlight
                        ? 'border-neon/30 bg-neon/[0.07] text-neon'
                        : 'border-white/10 bg-white/[0.03] text-slate-400'
                    }`}
                  >
                    {item.highlight ? <GraduationCap size={20} /> : <School size={19} />}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">{item.period}</span>
                </div>
                <h3 className="mt-6 text-base font-semibold leading-6 text-white sm:text-lg">
                  {item.degree}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted">{item.school}</p>
                <div className="mt-auto pt-6">
                  {item.detail ? (
                    <span className="inline-flex items-center gap-2 rounded-lg border border-neon/20 bg-neon/[0.06] px-3 py-1.5 font-mono text-xs text-neon">
                      <span className="h-1.5 w-1.5 rounded-full bg-neon" /> {item.detail}
                    </span>
                  ) : (
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-600">
                      completed
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
