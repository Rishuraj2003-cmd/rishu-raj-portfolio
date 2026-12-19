import { useEffect, useState } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  TerminalSquare,
  UserRound,
} from 'lucide-react'
import { links, profile, socials } from '../data/portfolio'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import SocialIcon from './SocialIcon'

const initialValues = { name: '', email: '', subject: '', message: '' }

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please enter your name (at least 2 characters).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Please enter a valid email address.'
  if (values.subject.trim().length < 3) errors.subject = 'Please add a short subject.'
  if (values.message.trim().length < 10) errors.message = 'Please write at least 10 characters.'
  return errors
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 flex items-center gap-1.5 text-xs text-[#FF8B8B]">
          <AlertCircle size={13} /> {error}
        </p>
      ) : null}
    </div>
  )
}

const fieldClass =
  'w-full min-w-0 rounded-lg border border-white/10 bg-[#080B12]/80 px-4 py-3 text-sm text-white placeholder:text-slate-600 transition-colors focus:border-neon/50 focus:outline-none focus-visible:outline-none'

export default function Contact() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const timer = setTimeout(() => setCopied(false), 2200)
    return () => clearTimeout(timer)
  }, [copied])

  const update = (field) => (event) => {
    setValues((previous) => ({ ...previous, [field]: event.target.value }))
    setErrors((previous) => ({ ...previous, [field]: '' }))
    setStatus('')
  }

  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email)
      } else {
        const input = document.createElement('textarea')
        input.value = profile.email
        input.style.position = 'fixed'
        input.style.opacity = '0'
        document.body.appendChild(input)
        input.select()
        document.execCommand('copy')
        document.body.removeChild(input)
      }
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      const firstField = Object.keys(nextErrors)[0]
      document.getElementById(`field-${firstField}`)?.focus()
      return
    }

    const subject = values.subject.trim()
    const body = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      '',
      values.message.trim(),
    ].join('\n')
    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailto
    setStatus('Your email app should open with the message ready. Nothing has been sent by this website.')
  }

  return (
    <section id="contact" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-accent/[0.07] to-transparent blur-3xl" />
      <div className="section-shell">
        <Reveal>
          <SectionHeading
            id="contact-heading"
            eyebrow="07 / open channel"
            title="contact"
            description="Have an opportunity, a question or just want to say hi? My inbox is open."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="surface flex h-full flex-col p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-neon/25 bg-neon/[0.06] text-neon">
                  <TerminalSquare size={20} />
                </span>
                <div>
                  <p className="font-mono text-xs text-slate-500">$ contact --open</p>
                  <p className="mt-0.5 text-sm font-semibold text-white">Let&apos;s build something</p>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3.5">
                  <UserRound size={17} className="shrink-0 text-slate-500" />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Name</p>
                    <p className="mt-0.5 text-sm text-white">{profile.name}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3.5">
                  <Mail size={17} className="shrink-0 text-neon" />
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Email</p>
                    <a href={`mailto:${profile.email}`} className="mt-0.5 block truncate text-sm text-white hover:text-neon">
                      {profile.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address to clipboard"
                    title="Copy email"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:border-neon/40 hover:text-neon"
                  >
                    {copied ? <Check size={14} className="text-neon" /> : <Copy size={14} />}
                  </button>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3.5">
                  <Phone size={17} className="shrink-0 text-slate-500" />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Phone</p>
                    <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="mt-0.5 block text-sm text-white hover:text-neon">
                      {profile.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3.5">
                  <MapPin size={17} className="shrink-0 text-slate-500" />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">Location</p>
                    <p className="mt-0.5 text-sm text-white">{profile.contactLocation}</p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-2">
                <a href={`mailto:${profile.email}`} className="btn-primary flex-1 sm:flex-none">
                  <Mail size={16} /> Email me
                </a>
                <a
                  href={links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary flex-1 sm:flex-none"
                >
                  <Github size={16} /> GitHub
                </a>
                {links.linkedin ? (
                  <a href={links.linkedin} target="_blank" rel="noreferrer" className="btn-secondary">
                    <Linkedin size={16} /> LinkedIn
                  </a>
                ) : (
                  <span
                    aria-disabled="true"
                    title="Add your LinkedIn URL in src/data/portfolio.js"
                    className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.01] px-5 py-3 text-sm font-semibold text-slate-600"
                  >
                    <Linkedin size={16} /> LinkedIn
                  </span>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-line pt-6">
                {socials.map((social) =>
                  social.href ? (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition-all hover:-translate-y-0.5 hover:border-neon/40 hover:text-neon"
                    >
                      <SocialIcon icon={social.icon} size={16} />
                    </a>
                  ) : null,
                )}
                <span className="ml-auto font-mono text-[10px] text-slate-600">more channels soon</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} noValidate className="surface overflow-hidden p-6 sm:p-8">
              <div className="mb-7 flex items-center justify-between gap-3 border-b border-line pb-5">
                <div>
                  <p className="font-mono text-xs text-neon">$ ./send-message.sh</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">Send a message</h3>
                </div>
                <span className="hidden rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[10px] text-slate-500 sm:block">
                  mailto integration
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="field-name" label="Your name" error={errors.name}>
                  <input
                    id="field-name"
                    name="name"
                    value={values.name}
                    onChange={update('name')}
                    placeholder="Ada Lovelace"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'field-name-error' : undefined}
                    className={fieldClass}
                  />
                </Field>
                <Field id="field-email" label="Your email" error={errors.email}>
                  <input
                    id="field-email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={update('email')}
                    placeholder="ada@example.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'field-email-error' : undefined}
                    className={fieldClass}
                  />
                </Field>
              </div>

              <div className="mt-5">
                <Field id="field-subject" label="Subject" error={errors.subject}>
                  <input
                    id="field-subject"
                    name="subject"
                    value={values.subject}
                    onChange={update('subject')}
                    placeholder="Opportunity / collaboration"
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'field-subject-error' : undefined}
                    className={fieldClass}
                  />
                </Field>
              </div>

              <div className="mt-5">
                <Field id="field-message" label="Message" error={errors.message}>
                  <textarea
                    id="field-message"
                    name="message"
                    rows={6}
                    value={values.message}
                    onChange={update('message')}
                    placeholder="Tell me about the role, project or idea..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'field-message-error' : undefined}
                    className={`${fieldClass} resize-y`}
                  />
                </Field>
              </div>

              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-sm text-xs leading-5 text-slate-500">
                  This form opens your email app with the message prefilled. It does not send data to a server.
                </p>
                <button type="submit" className="btn-primary shrink-0">
                  <Send size={16} /> Open email app <ArrowUpRight size={15} />
                </button>
              </div>

              {status ? (
                <p role="status" className="mt-5 flex items-start gap-2 rounded-lg border border-neon/20 bg-neon/[0.05] px-4 py-3 font-mono text-xs leading-5 text-neon">
                  <AlertCircle size={15} className="mt-0.5 shrink-0" /> {status}
                </p>
              ) : null}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
