import { useEffect, useRef, useState } from 'react'

/* Soft amber cursor follower — same warm tone as the rest of the site,
   kept intentionally light. Hidden on touch / coarse-pointer devices. */
export default function CursorGlow() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!window.matchMedia('(pointer: fine)').matches) return
    setEnabled(true)

    const dot = dotRef.current
    const ring = ringRef.current

    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let rx = mx
    let ry = my
    let raf = 0

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      if (dot) dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`
    }

    const onDown = () => ring?.classList.add('cursor-glow--press')
    const onUp = () => ring?.classList.remove('cursor-glow--press')

    const onOver = (e) => {
      const t = e.target
      if (t.closest && t.closest('a, button, [role="button"], input, textarea, select, label')) {
        ring?.classList.add('cursor-glow--hover')
      } else {
        ring?.classList.remove('cursor-glow--hover')
      }
    }

    const tick = () => {
      // Slight lag for the ring — feels alive without being distracting
      rx += (mx - rx) * 0.18
      ry += (my - ry) * 0.18
      if (ring) ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    window.addEventListener('mouseover', onOver, { passive: true })
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('mouseover', onOver)
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <span ref={ringRef} className="cursor-glow cursor-glow--ring" aria-hidden="true" />
      <span ref={dotRef} className="cursor-glow cursor-glow--dot" aria-hidden="true" />
    </>
  )
}
