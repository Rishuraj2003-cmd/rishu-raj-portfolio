import { BriefcaseBusiness, CalendarDays, Check, MapPin } from 'lucide-react'
import { experience } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="pointer-events-none absolute left-0 top-1/2 h-72 w-72 rounded-full bg-neon/[0.035] blur-[120px]" />
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            id="experience-heading"
            eyebrow="03 / career log"
            title="experience"
            description="Hands-on full-stack work, from authentication and CRM flows to automated communication."
          />
        </Reveal>

        <div className="relative pl-10 sm:pl-14">
          <div className="absolute bottom-0 left-[11px] top-2 w-px bg-gradient-to-b from-neon via-accent/60 to-transparent sm:left-[19px]" />
          {experience.map((item) => (
            <Reveal key={item.company} delay={0.08}>
              <div className="relative">
                <span className="absolute -left-[34px] top-7 flex h-6 w-6 items-center justify-center rounded-full border border-neon/40 bg-ink text-neon sm:-left-[50px] sm:h-9 sm:w-9">
                  <BriefcaseBusiness size={14} />
                </span>
                <article className="surface relative overflow-hidden p-6 transition-all duration-300 hover:border-accent/40 hover:shadow-glow sm:p-8">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-neon/50 via-accent/30 to-transparent" />
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white sm:text-2xl">{item.role}</h3>
                      <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-[#8FBCFF]">
                        <span className="font-medium">{item.company}</span>
                        <span className="h-1 w-1 rounded-full bg-slate-600" />
                        <span className="flex items-center gap-1 text-muted">
                          <MapPin size={13} /> {item.location}
                        </span>
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-lg border border-neon/20 bg-neon/[0.06] px-3 py-2 font-mono text-[11px] text-neon">
                      <CalendarDays size={13} /> {item.duration}
                    </span>
                  </div>

                  <p className="mt-5 max-w-3xl text-sm leading-7 text-muted">{item.description}</p>

                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {item.responsibilities.map((responsibility) => (
                      <li key={responsibility} className="flex gap-2.5 text-sm leading-6 text-slate-300">
                        <Check size={16} className="mt-0.5 shrink-0 text-neon" />
                        <span>{responsibility}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-line pt-5">
                    <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                      stack
                    </span>
                    {item.technologies.map((technology) => (
                      <span key={technology} className="chip">
                        {technology}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
