'use client'
import { useEffect, useState } from 'react'
export default function ScrollProgress() {
  const [w, setW] = useState(0)
  useEffect(() => {
    const handler = () => {
      const p = window.scrollY / (document.body.scrollHeight - window.innerHeight)
      setW(Math.min(p * 100, 100))
    }
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])
  return (
    <div className="fixed top-0 left-0 right-0 z-[9998] h-[2px] pointer-events-none">
      <div
        className="h-full transition-none"
        style={{
          width: `${w}%`,
          background: 'linear-gradient(90deg, #ff073a, #9b5de5, #4cc9f0)',
          boxShadow: '0 0 8px rgba(155,93,229,0.8)',
        }}
      />
    </div>
  )
}
