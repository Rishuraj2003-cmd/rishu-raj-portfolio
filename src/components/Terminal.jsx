import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { terminalData } from '../data/portfolio'
import { recordResumeDownload } from '../lib/counters'

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
const supported = Object.keys(terminalData.responses)

function getResponse(value) {
  const trimmed = value.trim()
  const command = trimmed.split(/\s+/)[0].toLowerCase()
  if (command === 'echo') return [trimmed.slice(4).trim().replace(/^"|"$/g, '')]
  return terminalData.responses[command] ?? terminalData.responses.unknown
}

function Prompt({ children, typing = false }) {
  return (
    <span className="whitespace-pre-wrap break-words">
      <span className="text-neon">visitor@rishu</span>
      <span className="text-slate-500">:</span>
      <span className="text-accent">~</span>
      <span className="mr-2 text-slate-500">$</span>
      <span className="text-slate-100">{children}</span>
      {typing ? <span className="ml-0.5 inline-block h-3.5 w-2 animate-blink bg-neon align-middle" /> : null}
    </span>
  )
}

export default function Terminal() {
  const [lines, setLines] = useState([])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(null)
  const [ready, setReady] = useState(false)
  const idRef = useRef(0)
  const scrollRef = useRef(null)
  const inputRef = useRef(null)
  const reduceMotion = useReducedMotion()

  const nextId = () => `line-${++idRef.current}`

  useEffect(() => {
    let cancelled = false
    setLines([])
    setReady(false)

    const runBoot = async () => {
      for (let index = 0; index < terminalData.intro.length; index += 1) {
        if (cancelled) return
        const entry = terminalData.intro[index]
        const typingId = nextId()
        setLines((previous) => [...previous, { id: typingId, kind: 'typing', text: '' }])

        for (let char = 1; char <= entry.command.length; char += 1) {
          if (reduceMotion) break
          await sleep(20)
          if (cancelled) return
          const partial = entry.command.slice(0, char)
          setLines((previous) =>
            previous.map((line) => (line.id === typingId ? { ...line, text: partial } : line)),
          )
        }

        if (reduceMotion) {
          setLines((previous) => previous.map((line) => (line.id === typingId ? { ...line, text: entry.command } : line)))
        }
        await sleep(reduceMotion ? 0 : 130)
        if (cancelled) return

        setLines((previous) => [
          ...previous.filter((line) => line.id !== typingId),
          { id: typingId, kind: 'command', text: entry.command },
          ...entry.output.map((text) => ({ id: nextId(), kind: 'output', text })),
          { id: nextId(), kind: 'blank' },
        ])
        await sleep(reduceMotion ? 0 : 120)
      }
      if (cancelled) return
      setReady(true)
      if (window.matchMedia('(pointer: fine)').matches) inputRef.current?.focus()
    }

    runBoot()
    return () => {
      cancelled = true
    }
  }, [reduceMotion])

  useEffect(() => {
    const node = scrollRef.current
    if (node) node.scrollTop = node.scrollHeight
  }, [lines])

  const execute = (value) => {
    const command = value.trim().split(/\s+/)[0].toLowerCase()
    if (command === 'clear') {
      setLines([])
      return
    }

    const response = getResponse(value)
    const isUnknown = !supported.includes(command) && command !== 'echo'
    setLines((previous) => [
      ...previous,
      { id: nextId(), kind: 'command', text: value.trim() },
      ...response.map((item, index) => {
        const text = typeof item === 'string' ? item : item.text
        return {
          id: nextId(),
          kind: isUnknown && index === 0 ? 'error' : 'output',
          text,
          href: typeof item === 'string' ? '' : item.href,
        }
      }),
      { id: nextId(), kind: 'blank' },
    ])
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const value = input.trim()
    if (!value) return
    setHistory((previous) => [...previous, value])
    setHistoryIndex(null)
    setInput('')
    execute(value)
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (!history.length) return
      const next = historyIndex === null ? history.length - 1 : Math.max(historyIndex - 1, 0)
      setHistoryIndex(next)
      setInput(history[next])
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (historyIndex === null) return
      const next = historyIndex + 1
      if (next >= history.length) {
        setHistoryIndex(null)
        setInput('')
      } else {
        setHistoryIndex(next)
        setInput(history[next])
      }
    }
  }

  return (
    <div
      className="group relative w-full overflow-hidden rounded-2xl border border-line bg-[#0A0E17]/95 shadow-[0_30px_90px_-40px_rgba(38,99,235,0.55)] backdrop-blur-xl"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
      <div className="flex items-center justify-between gap-3 border-b border-line bg-[#111725]/80 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#28CA42]" />
          <span className="ml-2 truncate font-mono text-[11px] text-slate-400 sm:text-xs">
            rishu@portfolio: ~
          </span>
        </div>
        <span className="hidden shrink-0 items-center gap-1.5 font-mono text-[10px] text-slate-500 sm:flex">
          <span className="h-1.5 w-1.5 rounded-full bg-neon shadow-[0_0_8px_#00FF9C]" />
          SYSTEM ONLINE
        </span>
      </div>

      <div
        ref={scrollRef}
        className="h-[360px] overflow-y-auto px-4 py-5 font-mono text-[11px] leading-6 text-slate-300 sm:h-[420px] sm:px-5 sm:text-xs"
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
      >
        {lines.map((line) => {
          if (line.kind === 'blank') return <div key={line.id} className="h-3" />
          if (line.kind === 'typing') return <div key={line.id}><Prompt typing>{line.text}</Prompt></div>
          if (line.kind === 'command') return <div key={line.id} className="mt-1"><Prompt>{line.text}</Prompt></div>
          if (line.href) {
            return (
              <div key={line.id}>
                <a
                  href={line.href}
                  target={line.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  download={line.href.endsWith('.pdf') ? '' : undefined}
                  className="text-neon underline decoration-neon/30 underline-offset-4 hover:decoration-neon"
                  onClick={(event) => {
                    event.stopPropagation()
                    if (line.href.endsWith('.pdf')) recordResumeDownload()
                  }}
                >
                  {line.text}
                </a>
              </div>
            )
          }
          return (
            <div
              key={line.id}
              className={line.kind === 'error' ? 'text-[#FF6B6B]' : 'text-slate-300'}
            >
              {line.text}
            </div>
          )
        })}

        <form onSubmit={onSubmit} className="mt-2 flex items-center gap-2">
          <Prompt>
            <label htmlFor="terminal-input" className="sr-only">
              Terminal command
            </label>
            <input
              ref={inputRef}
              id="terminal-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={onKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck="false"
              disabled={!ready}
              placeholder={ready ? 'type a command...' : 'booting...'}
              className="w-full min-w-0 border-0 bg-transparent p-0 font-mono text-[11px] text-white caret-neon outline-none placeholder:text-slate-600 focus:outline-none focus-visible:outline-none disabled:cursor-wait sm:text-xs"
            />
          </Prompt>
          <span className="inline-block h-3.5 w-2 shrink-0 animate-blink bg-neon" aria-hidden="true" />
        </form>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-[#0D121D]/80 px-4 py-2.5 font-mono text-[10px] text-slate-500 sm:px-5">
        <span><span className="text-neon">tip:</span> type <span className="text-slate-300">help</span> to list commands</span>
        <span className="flex items-center gap-2">
          <span className="hidden sm:inline">↑↓ history</span>
          <span className="h-1 w-1 rounded-full bg-slate-700" />
          <span>{supported.length + 1} commands</span>
        </span>
      </div>
    </div>
  )
}
