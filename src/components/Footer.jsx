import { ArrowUpRight, TerminalSquare } from 'lucide-react'
import { links, navItems, profile, socials } from '../data/portfolio'
import { recordResumeDownload } from '../lib/counters'
import SocialIcon from './SocialIcon'

export default function Footer() {
  return (
    <footer className="relative border-t border-line/80 bg-[#070A10]">
      <div className="section-shell py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/40 bg-accent/10 text-neon">
                <TerminalSquare size={18} />
              </span>
              <span className="font-mono text-sm font-semibold text-white">
                rishu<span className="text-neon">@</span>portfolio<span className="text-muted">: ~</span>
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {profile.role} building modern, scalable and user-friendly web applications.
            </p>
            <p className="mt-4 font-mono text-xs text-slate-500">
              <span className="text-neon">$</span> status --all
              <br />
              <span className="text-slate-400">{profile.status}</span>
              <span className="ml-1 animate-blink text-neon">_</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-slate-500">Navigate</p>
              <ul className="space-y-2.5">
                {navItems.slice(1, 5).map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="text-sm text-slate-300 transition-colors hover:text-neon">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-slate-500">More</p>
              <ul className="space-y-2.5">
                {navItems.slice(5).map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="text-sm text-slate-300 transition-colors hover:text-neon">
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={links.resume} download onClick={recordResumeDownload} className="text-sm text-slate-300 transition-colors hover:text-neon">
                    Resume
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-slate-500">Connect</p>
              <div className="flex flex-wrap gap-2">
                {socials.map((social) =>
                  social.href ? (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-all hover:-translate-y-0.5 hover:border-neon/40 hover:text-neon"
                    >
                      <SocialIcon icon={social.icon} size={16} />
                    </a>
                  ) : (
                    <span
                      key={social.label}
                      aria-disabled="true"
                      title={`${social.label} link not configured yet`}
                      className="flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.01] text-slate-600"
                    >
                      <SocialIcon icon={social.icon} size={16} />
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line/80 pt-6 font-mono text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with React, Vite &amp; Tailwind
            <ArrowUpRight size={13} className="text-neon" />
          </p>
        </div>
      </div>
    </footer>
  )
}
