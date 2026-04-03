'use client'

import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef   = useRef<HTMLDivElement>(null)
  const ringRef  = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot   = dotRef.current
    const ring  = ringRef.current
    const trail = trailRef.current
    if (!dot || !ring || !trail) return
    if (window.matchMedia('(hover:none)').matches) return

    let mx = 0, my = 0
    let rx = 0, ry = 0
    let tx = 0, ty = 0

    const move = (e: MouseEvent) => { mx = e.clientX; my = e.clientY }
    document.addEventListener('mousemove', move)

    let raf: number
    const loop = () => {
      dot.style.transform   = `translate(${mx - 3}px, ${my - 3}px)`
      rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15
      tx += (mx - tx) * 0.06; ty += (my - ty) * 0.06
      ring.style.transform  = `translate(${rx - 15}px, ${ry - 15}px)`
      trail.style.transform = `translate(${tx - 40}px, ${ty - 40}px)`
      raf = requestAnimationFrame(loop)
    }
    loop()

    // Hover state on interactive elements
    const addHov = (el: Element) => {
      el.addEventListener('mouseenter', () => ring.classList.add('scale-[2]', '!border-[#9b5de5]/80'))
      el.addEventListener('mouseleave', () => ring.classList.remove('scale-[2]', '!border-[#9b5de5]/80'))
    }
    document.querySelectorAll('a,button,[data-cursor]').forEach(addHov)

    const obs = new MutationObserver(() => {
      document.querySelectorAll('a,button,[data-cursor]').forEach(addHov)
    })
    obs.observe(document.body, { childList: true, subtree: true })

    return () => {
      document.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
      obs.disconnect()
    }
  }, [])

  return (
    <>
      {/* Dot */}
      <div
        ref={dotRef}
        className="cursor-dot fixed top-0 left-0 w-[6px] h-[6px] rounded-full bg-[#c77dff] z-[9997] pointer-events-none"
        style={{ boxShadow: '0 0 10px #c77dff, 0 0 20px rgba(155,93,229,0.5)' }}
      />
      {/* Ring */}
      <div
        ref={ringRef}
        className="cursor-ring fixed top-0 left-0 w-[30px] h-[30px] rounded-full border border-[#9b5de5]/40 z-[9996] pointer-events-none transition-[width,height,border-color] duration-300"
      />
      {/* Trail */}
      <div
        ref={trailRef}
        className="cursor-trail fixed top-0 left-0 w-[80px] h-[80px] rounded-full border border-[#9b5de5]/08 z-[9995] pointer-events-none"
      />
    </>
  )
}
