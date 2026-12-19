import { motion, useReducedMotion } from 'framer-motion'

export default function Loader({ onComplete }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0.1 : 0.45, ease: 'easeInOut' }}
      onAnimationComplete={() => onComplete?.()}
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-[min(88vw,340px)]"
      >
        <div className="mb-6 flex items-center gap-2 font-mono text-xs text-neon">
          <span className="h-2 w-2 rounded-full bg-neon shadow-[0_0_10px_#00FF9C]" />
          rishu@portfolio: ~
        </div>
        <p className="mb-3 font-mono text-sm text-slate-300">
          Initializing developer workspace<span className="animate-blink text-neon">_</span>
        </p>
        <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.07]">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-accent to-neon"
            initial={{ width: '4%' }}
            animate={{ width: '100%' }}
            transition={{ duration: reduceMotion ? 0.1 : 0.75, ease: 'easeInOut' }}
          />
        </div>
        <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
          SYSTEM ONLINE
        </p>
      </motion.div>
    </motion.div>
  )
}
