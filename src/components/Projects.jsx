import { Check, ExternalLink, FolderGit2, Github, LockKeyhole } from 'lucide-react'
import { projects } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

function ProjectLink({ href, label, icon: Icon, configuredLabel }) {
  if (!href) {
    return (
      <span
        aria-disabled="true"
        title={`${label} URL is not configured yet. Add it in src/data/portfolio.js.`}
        className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.01] px-3.5 py-2.5 font-mono text-[11px] text-slate-500"
      >
        <Icon size={15} /> {label}
        <span className="text-[9px] uppercase tracking-wider text-slate-600">{configuredLabel}</span>
      </span>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 font-mono text-[11px] text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-neon/40 hover:text-neon"
    >
      <Icon size={15} /> {label}
    </a>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-1/4 h-72 bg-accent/[0.045] blur-[130px]" />
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            id="projects-heading"
            eyebrow="04 / selected work"
            title="projects"
            description="A couple of projects that show how I turn requirements into working full-stack products."
          />
        </Reveal>

        <div className="grid gap-6 xl:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.1}>
              <article className="surface group relative flex h-full min-w-0 flex-col overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-glow sm:p-8">
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/[0.07] blur-3xl transition-opacity duration-300 group-hover:opacity-100 sm:opacity-60" />
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-neon/25 bg-neon/[0.06] text-neon">
                      <FolderGit2 size={18} strokeWidth={1.8} />
                    </span>
                    <span className="font-mono text-xs text-slate-500">project_{project.number}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-md border border-accent/25 bg-accent/[0.08] px-2.5 py-1 font-mono text-[10px] text-[#9CC0FF]">
                      {project.category}
                    </span>
                    <span className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-slate-400">
                      {project.type}
                    </span>
                  </div>
                </div>

                <h3 className="mt-6 text-2xl font-bold text-white sm:text-3xl">{project.title}</h3>
                <p className="mt-3 text-sm leading-7 text-muted">{project.description}</p>

                <div className="mt-6 rounded-xl border border-white/[0.06] bg-black/20 p-4">
                  <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                    key features
                  </p>
                  <ul className="space-y-2.5">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex gap-2.5 text-sm leading-6 text-slate-300">
                        <Check size={15} className="mt-1 shrink-0 text-neon" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {project.technologies.map((technology) => (
                    <span key={technology} className="chip">
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap gap-2 pt-7">
                  <ProjectLink href={project.githubUrl} label="GitHub" icon={Github} configuredLabel="link soon" />
                  <ProjectLink href={project.liveUrl} label="Live Demo" icon={ExternalLink} configuredLabel="link soon" />
                  {!project.githubUrl && !project.liveUrl ? (
                    <span className="inline-flex items-center gap-1.5 px-1 font-mono text-[10px] text-slate-600">
                      <LockKeyhole size={12} /> URLs configurable in portfolio.js
                    </span>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
