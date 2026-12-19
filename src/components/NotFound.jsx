import { ArrowLeft, TerminalSquare } from 'lucide-react'
import { links, profile } from '../data/portfolio'

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <div className="relative w-full max-w-xl rounded-2xl border border-line bg-panel/80 p-6 shadow-glow backdrop-blur-xl sm:p-10">
        <div className="mb-8 flex items-center gap-2 border-b border-line pb-4">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28CA42]" />
          <span className="ml-3 font-mono text-xs text-slate-500">rishu@portfolio: ~</span>
        </div>
        <p className="font-mono text-xs text-slate-500">$ cd {window.location.pathname}</p>
        <h1 className="mt-3 font-mono text-5xl font-bold text-neon sm:text-6xl">404</h1>
        <p className="mt-3 text-lg font-semibold text-white">Route not found</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          This path is not part of {profile.name}&apos;s workspace. Return to the terminal and start again.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/" className="btn-primary">
            <ArrowLeft size={16} /> Back to home
          </a>
          <a href={links.github} target="_blank" rel="noreferrer" className="btn-secondary">
            <TerminalSquare size={16} /> GitHub
          </a>
        </div>
      </div>
    </main>
  )
}
