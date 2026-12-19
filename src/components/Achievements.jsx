import { CalendarDays, Medal, Sparkles, Trophy } from 'lucide-react'
import { achievements } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const iconMap = {
  trophy: Trophy,
  calendar: CalendarDays,
  medal: Medal,
  award: Sparkles,
}

export default function Achievements() {
  return (
    <section id="achievements" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            id="achievements-heading"
            eyebrow="06 / milestones"
            title="achievements"
            description="Community building, competitions and training that shaped the way I work."
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {achievements.map((item, index) => {
            const Icon = iconMap[item.icon] ?? Sparkles
            return (
              <Reveal key={item.title} delay={index * 0.07}>
                <article className="surface group h-full p-5 transition-all duration-300 hover:-translate-y-1 hover:border-neon/30 hover:shadow-neon sm:p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-neon/20 bg-neon/[0.06] text-neon transition-transform duration-300 group-hover:scale-110">
                    <Icon size={19} strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-5 text-sm font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
