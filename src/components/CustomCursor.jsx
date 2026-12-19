import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

export default function CustomCursor() {
  const ringRef = useRef(null)
  const dotRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const desktop = window.matchMedia('(min-width: 768px)').matches
    if (!finePointer || !desktop || reduceMotion) return

    const ring = ringRef.current
    const dot = dotRef.current
    if (!ring || !dot) return

    let targetX = -100
    let targetY = -100
    let ringX = -100
    let ringY = -100
    let frame = 0

    const onMove = (event) => {
      targetX = event.clientX
      targetY = event.clientY
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`
      ring.style.opacity = '1'
      dot.style.opacity = '1'
      const interactive = event.target.closest('a, button, input, textarea, select, [role="button"]')
      ring.dataset.active = interactive ? 'true' : 'false'
    }

    const onLeave = () => {
      ring.style.opacity = '0'
      dot.style.opacity = '0'
    }

    const loop = () => {
      ringX += (targetX - ringX) * 0.18
      ringY += (targetY - ringY) * 0.18
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      frame = window.requestAnimationFrame(loop)
    }

    frame = window.requestAnimationFrame(loop)
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)

    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [reduceMotion])

  return (
    <div className="pointer-events-none hidden md:block" aria-hidden="true">
      <div
        ref={ringRef}
        className="fixed left-0 top-0 z-[90] h-8 w-8 rounded-full border border-neon/40 opacity-0 transition-[width,height,opacity,border-color] duration-200 data-[active=true]:h-12 data-[active=true]:w-12 data-[active=true]:border-accent/70"
      />
      <div
        ref={dotRef}
        className="fixed left-0 top-0 z-[91] h-1.5 w-1.5 rounded-full bg-neon opacity-0 shadow-[0_0_10px_#00FF9C]"
      />
    </div>
  )
}
