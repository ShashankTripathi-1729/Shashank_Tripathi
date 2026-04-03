'use client'

import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionDivider from '@/components/ui/SectionDivider'

const links = [
  { idx: '01', lbl: 'EMAIL',    val: 'shashanktripathi1729@gmail.com', href: 'mailto:shashanktripathi1729@gmail.com', col: '#4cc9f0' },
  { idx: '02', lbl: 'LINKEDIN', val: 'shashank-tripathi-s1729',         href: 'https://linkedin.com/in/shashank-tripathi-s1729',  col: '#9b5de5' },
  { idx: '03', lbl: 'GITHUB',   val: 'ShashankTripathi-1729',           href: 'https://github.com/ShashankTripathi-1729',         col: '#c77dff' },
  { idx: '04', lbl: 'RÉSUMÉ',   val: 'View on Google Drive',             href: 'https://drive.google.com/file/d/1cUjC5Og_iEZFPVKDU8yOKNNsGtSwEyHw/view?usp=sharing', col: '#f0a500' },
]

function RocketCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const inView    = useInView(canvasRef, { once: true })

  useEffect(() => {
    if (!inView) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let raf: number, t = 0

    canvas.width  = canvas.offsetWidth
    canvas.height = canvas.offsetHeight
    const W = canvas.width, H = canvas.height

    // Trail points
    const trail: { x: number; y: number; a: number }[] = []
    let started = false

    // Trajectory: starts bottom-left, arcs to upper-right (Artemis II style)
    const getPos = (progress: number) => {
      const x = W * 0.15 + progress * W * 0.72
      // Parabolic arc — rises then levels
      const y = H * 0.85 - progress * H * 0.65 + Math.pow(progress - 0.5, 2) * H * 0.3
      return { x, y }
    }

    const draw = () => {
      ctx.clearRect(0, 0, W, H)

      t += 0.004
      if (t > 1) t = 1

      const pos = getPos(t)

      // Trail
      trail.push({ x: pos.x, y: pos.y, a: 1 })
      if (trail.length > 80) trail.shift()

      // Draw trajectory path (dashed)
      ctx.save()
      ctx.setLineDash([4, 8])
      ctx.strokeStyle = 'rgba(155,93,229,0.15)'
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let i = 0; i <= 100; i++) {
        const p = getPos(i / 100)
        if (i === 0) ctx.moveTo(p.x, p.y)
        else         ctx.lineTo(p.x, p.y)
      }
      ctx.stroke()
      ctx.restore()

      // Draw exhaust trail
      trail.forEach((pt, i) => {
        const progress = i / trail.length
        const size = progress * 3
        ctx.save()
        ctx.globalAlpha = progress * 0.6
        const grad = ctx.createRadialGradient(pt.x, pt.y, 0, pt.x, pt.y, size * 4)
        grad.addColorStop(0, '#c77dff')
        grad.addColorStop(0.5, '#4cc9f0')
        grad.addColorStop(1, 'transparent')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(pt.x, pt.y, size * 4, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      })

      // Draw rocket (triangle pointing in direction of travel)
      if (trail.length > 2) {
        const prev = trail[trail.length - 2]
        const angle = Math.atan2(pos.y - prev.y, pos.x - prev.x)

        ctx.save()
        ctx.translate(pos.x, pos.y)
        ctx.rotate(angle)
        // Rocket body
        ctx.beginPath()
        ctx.moveTo(12, 0)
        ctx.lineTo(-8, -5)
        ctx.lineTo(-5, 0)
        ctx.lineTo(-8, 5)
        ctx.closePath()
        const rocketGrad = ctx.createLinearGradient(-8, 0, 12, 0)
        rocketGrad.addColorStop(0, '#9b5de5')
        rocketGrad.addColorStop(1, '#ffffff')
        ctx.fillStyle = rocketGrad
        ctx.shadowColor = '#c77dff'
        ctx.shadowBlur = 16
        ctx.fill()
        ctx.restore()
      }

      // Star field
      if (!started) {
        started = true
        for (let i = 0; i < 60; i++) {
          const sx = Math.random() * W, sy = Math.random() * H
          const sa = Math.random() * 0.4 + 0.05
          const sr = Math.random() * 1.2 + 0.3
          ctx.save()
          ctx.globalAlpha = sa
          ctx.fillStyle = '#ffffff'
          ctx.beginPath()
          ctx.arc(sx, sy, sr, 0, Math.PI * 2)
          ctx.fill()
          ctx.restore()
        }
      }

      if (t < 1) raf = requestAnimationFrame(draw)
    }

    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [inView])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-44"
      style={{ display: 'block' }}
    />
  )
}

export default function Contact() {
  return (
    <section id="contact" className="section py-32 px-12 md:px-20 bg-[#03020a] overflow-hidden">
      <SectionDivider chapter="05" title="Contact" />

      <div className="max-w-5xl mx-auto pt-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="font-mono text-[9px] tracking-[5px] text-[#9b5de5]/50">CHAPTER 05</span>
          <span className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(155,93,229,0.3), transparent)' }} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 50, clipPath: 'inset(0 0 100% 0)' }}
          whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="font-cinzel text-5xl md:text-7xl font-black mb-16"
        >
          <span className="text-white">LET'S </span>
          <span className="gradient-purple">CONNECT</span>
        </motion.h2>

        {/* Artemis II rocket trajectory */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative mb-12 border border-[#9b5de5]/10 overflow-hidden"
          style={{ background: 'rgba(155,93,229,0.02)' }}
        >
          <div className="absolute top-3 left-4 font-mono text-[8px] tracking-[3px] text-[#9b5de5]/30">
            ARTEMIS II TRAJECTORY — CISLUNAR SPACE
          </div>
          <div className="absolute top-3 right-4 font-mono text-[8px] tracking-[3px] text-[#4cc9f0]/30">
            2025 LUNAR FLYBY MISSION
          </div>
          <RocketCanvas />
        </motion.div>

        <div className="grid md:grid-cols-[1fr,1.3fr] gap-12">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
          >
            <p className="text-white/50 text-base leading-relaxed font-light mb-5">
              Open to research collaborations, internships, IEEE paper reviews, and power electronics projects. If you're working on something interesting in power systems, intelligent control, or SiC/GaN hardware — I want to hear about it.
            </p>
            <p className="text-white/35 text-sm leading-relaxed font-light mb-8">
              Based in Raebareli, UP. Usually reply within a few hours.
            </p>
            <div className="flex items-center gap-3 px-4 py-3 border border-[#00ff87]/15 bg-[#00ff87]/03 w-fit">
              <span className="w-2 h-2 rounded-full bg-[#00ff87]"
                style={{ boxShadow: '0 0 8px #00ff87, 0 0 16px rgba(0,255,135,0.4)', animation: 'pulse 2s infinite' }} />
              <span className="font-mono text-[9px] tracking-[3px] text-[#00ff87]/60">AVAILABLE FOR COLLABORATION</span>
            </div>
          </motion.div>

          {/* Links */}
          <div className="flex flex-col gap-2">
            {links.map((l, i) => (
              <motion.a
                key={l.idx}
                href={l.href}
                target={l.href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
                viewport={{ once: true }}
                whileHover={{ x: 8 }}
                className="group relative flex items-center gap-4 px-5 py-4 border border-white/06 bg-white/[0.015] overflow-hidden"
              >
                {/* Left accent */}
                <motion.div
                  className="absolute left-0 top-0 bottom-0 w-[2px]"
                  style={{ background: `linear-gradient(to bottom, transparent, ${l.col}, transparent)` }}
                  initial={{ scaleY: 0 }}
                  whileHover={{ scaleY: 1 }}
                  transition={{ duration: 0.3 }}
                />
                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ background: `radial-gradient(ellipse at left center, ${l.col}08 0%, transparent 60%)` }} />

                <span className="font-mono text-[10px] text-white/20 group-hover:text-white/50 transition-colors flex-shrink-0 relative z-10">
                  {l.idx}
                </span>
                <div className="flex-1 relative z-10">
                  <div className="font-mono text-[8px] tracking-[3px] text-white/25 mb-0.5">{l.lbl}</div>
                  <div className="text-sm text-white/70 group-hover:text-white transition-colors" style={{ fontFamily: 'var(--font-rajdhani)' }}>
                    {l.val}
                  </div>
                </div>
                <motion.span
                  className="text-lg text-white/20 group-hover:text-white/70 relative z-10 flex-shrink-0"
                  style={{ color: l.col }}
                  animate={{ x: [0, 0] }}
                  whileHover={{ x: 4 }}
                >→</motion.span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
