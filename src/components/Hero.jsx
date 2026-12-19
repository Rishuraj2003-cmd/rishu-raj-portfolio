import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, Download, Github, Mail } from 'lucide-react'
import { links, profile, socials } from '../data/portfolio'
import { recordResumeDownload } from '../lib/counters'
import Terminal from './Terminal'
import SocialIcon from './SocialIcon'
import LiveStats from './LiveStats'

function TypedRoles({ roles }) {
  const reduceMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduceMotion) {
      setText(roles[0])
      return undefined
    }

    const word = roles[index]
    if (!deleting && text === word) {
      const timer = setTimeout(() => setDeleting(true), 1600)
      return () => clearTimeout(timer)
    }
    if (deleting && text === '') {
      setDeleting(false)
      setIndex((previous) => (previous + 1) % roles.length)
      return undefined
    }
    const timer = setTimeout(
      () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
      deleting ? 38 : 72,
    )
    return () => clearTimeout(timer)
  }, [deleting, index, reduceMotion, roles, text])

  return (
    <span className="font-mono text-sm text-neon sm:text-base">
      <span className="mr-2 text-slate-500">&gt;</span>
      {text || roles[0]}
      <span className="ml-0.5 inline-block h-4 w-[7px] animate-blink bg-neon align-middle" />
    </span>
  )
}

export default function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pb-24 pt-32 sm:pt-36 lg:pb-28">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40 [mask-image:radial-gradient(ellipse_at_50%_20%,black,transparent_75%)]" />
      <div className="pointer-events-none absolute -left-40 top-10 h-[420px] w-[420px] rounded-full bg-accent/10 blur-[130px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-[420px] w-[420px] rounded-full bg-neon/[0.05] blur-[130px]" />

      <div className="section-shell grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-neon/20 bg-neon/[0.05] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-neon sm:text-[11px]">
            <span className="h-1.5 w-1.5 rounded-full bg-neon shadow-[0_0_8px_#00FF9C]" />
            {profile.status}
          </div>

          <h1 className="text-gradient text-[clamp(2.8rem,8vw,5.2rem)] font-extrabold leading-[1.04] tracking-tight">
            Hi, I&apos;m
            <br />
            <span className="bg-gradient-to-r from-accent via-[#6EA6FF] to-neon bg-clip-text text-transparent">
              {profile.name}.
            </span>
          </h1>

          <div className="mt-5 min-h-8">
            <TypedRoles roles={profile.typedRoles} />
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Entry-level MERN Stack Developer crafting scalable full-stack applications with clean
            interfaces, secure authentication and thoughtful user experiences.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              Explore My Work <ArrowRight size={17} />
            </a>
            <a href={links.resume} download onClick={recordResumeDownload} className="btn-secondary">
              <Download size={17} /> Download Resume
            </a>
          </div>

          <div className="mt-9 border-t border-line pt-6">
            <LiveStats />
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
              {profile.stats.map((stat) => (
                <div key={stat.label} className="flex items-baseline gap-2">
                  <span className="font-mono text-lg font-semibold text-white">{stat.value}</span>
                  <span className="text-xs text-slate-500">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-7 flex items-center gap-3">
            <span className="font-mono text-xs text-slate-500">find me on</span>
            {socials.slice(1, 2).map((social) =>
              social.href ? (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:-translate-y-0.5 hover:border-neon/40 hover:text-neon"
                >
                  <SocialIcon icon={social.icon} size={16} />
                </a>
              ) : (
                <span
                  key={social.label}
                  aria-disabled="true"
                  title={`${social.label} link not configured yet`}
                  className="flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-lg border border-white/[0.06] text-slate-600"
                >
                  <SocialIcon icon={social.icon} size={16} />
                </span>
              ),
            )}
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email Rishu Raj"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:-translate-y-0.5 hover:border-neon/40 hover:text-neon"
            >
              <Mail size={16} />
            </a>
            <a
              href={links.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:-translate-y-0.5 hover:border-neon/40 hover:text-neon"
            >
              <Github size={16} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 34, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0"
        >
          <div className="absolute -inset-3 rounded-[26px] bg-gradient-to-br from-accent/10 via-transparent to-neon/[0.06] blur-xl" />
          <div className="relative">
            <Terminal />
          </div>
          <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-slate-500">
            <span>~ / portfolio / terminal</span>
            <span className="flex items-center gap-1.5 text-neon/70">
              <span className="h-1.5 w-1.5 rounded-full bg-neon" /> interactive
            </span>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-500 transition-colors hover:text-neon sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </a>
    </section>
  )
}
