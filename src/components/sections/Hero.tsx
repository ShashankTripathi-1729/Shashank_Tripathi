'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useLenis } from '@/hooks/useLenis'

const FADE_UP = {
  hidden:  { opacity: 0, y: 40 },
  visible: (d: number) => ({ opacity: 1, y: 0, transition: { delay: d, duration: 1, ease: [0.16,1,0.3,1] } }),
}

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useLenis()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let W = 0, H = 0, raf: number
    let mouse = { x: 9999, y: 9999 }

    const resize = () => {
      W = canvas.width  = canvas.offsetWidth
      H = canvas.height = canvas.offsetHeight
    }

    class P {
      x=0; y=0; vx=0; vy=0; r=0; a=0; hue=0
      constructor() { this.init() }
      init() {
        this.x  = Math.random() * W
        this.y  = Math.random() * H
        this.vx = (Math.random() - 0.5) * 0.4
        this.vy = (Math.random() - 0.5) * 0.4
        this.r  = Math.random() * 1.8 + 0.5
        this.a  = Math.random() * 0.5 + 0.1
        this.hue= Math.random() > 0.5 ? 270 : 200  // purple or blue
      }
      update() {
        // Mouse repulsion
        const dx = this.x - mouse.x, dy = this.y - mouse.y
        const d  = Math.sqrt(dx*dx+dy*dy)
        if (d < 150) {
          this.vx += dx/d * 0.06
          this.vy += dy/d * 0.06
        }
        this.vx *= 0.993; this.vy *= 0.993
        this.x += this.vx; this.y += this.vy
        if (this.x < -5) this.x = W+5
        if (this.x > W+5) this.x = -5
        if (this.y < -5) this.y = H+5
        if (this.y > H+5) this.y = -5
      }
      draw() {
        ctx.save()
        ctx.globalAlpha = this.a
        const grad = ctx.createRadialGradient(this.x,this.y,0,this.x,this.y,this.r*3)
        grad.addColorStop(0, `hsla(${this.hue},80%,75%,1)`)
        grad.addColorStop(1, `hsla(${this.hue},80%,75%,0)`)
        ctx.fillStyle = grad
        ctx.beginPath(); ctx.arc(this.x,this.y,this.r*3,0,Math.PI*2); ctx.fill()
        ctx.restore()
      }
    }

    resize()
    const particles = Array.from({ length: 120 }, () => new P())
    window.addEventListener('resize', resize, { passive: true })
    document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY })

    const draw = () => {
      ctx.clearRect(0,0,W,H)

      // Connect nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i+1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const d  = Math.sqrt(dx*dx+dy*dy)
          if (d < 120) {
            ctx.save()
            ctx.globalAlpha = (1-d/120) * 0.12
            ctx.strokeStyle = d < 60 ? '#9b5de5' : '#4cc9f0'
            ctx.lineWidth   = 0.5
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
            ctx.restore()
          }
        }
      }

      particles.forEach(p => { p.update(); p.draw() })
      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <section id="hero" className="relative h-screen flex items-center overflow-hidden bg-[#03020a]">
      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Radial gradient bg */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 30% 50%, rgba(155,93,229,0.07) 0%, transparent 70%)' }} />

      {/* Large kanji BG */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 font-cinzel font-black select-none pointer-events-none"
        style={{
          fontSize: 'clamp(200px,28vw,400px)',
          color: 'transparent',
          WebkitTextStroke: '1px rgba(155,93,229,0.04)',
          lineHeight: 1,
        }}>
        電
      </div>

      {/* Content */}
      <div className="relative z-10 px-12 md:px-20 max-w-4xl">
        <motion.div
          variants={FADE_UP} initial="hidden" animate="visible" custom={0.1}
          className="flex items-center gap-3 mb-6"
        >
          <span className="w-8 h-px" style={{ background: 'linear-gradient(90deg, transparent, #9b5de5)' }} />
          <span className="font-mono text-[10px] tracking-[5px] text-[#9b5de5]/60 uppercase">
            Dual Degree · RGIPT + IIT Madras
          </span>
          <span className="w-8 h-px" style={{ background: 'linear-gradient(90deg, #9b5de5, transparent)' }} />
        </motion.div>

        <motion.h1
          variants={FADE_UP} initial="hidden" animate="visible" custom={0.25}
          className="font-cinzel font-black leading-[0.9] mb-6"
          style={{ fontSize: 'clamp(48px,8vw,110px)' }}
        >
          <span className="block gradient-gold">SHASHANK</span>
          <span className="block text-white/15" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.25)' }}>
            TRIPATHI
          </span>
        </motion.h1>

        <motion.p
          variants={FADE_UP} initial="hidden" animate="visible" custom={0.4}
          className="font-mono text-[11px] tracking-[3px] text-white/40 mb-4 flex flex-wrap items-center gap-3"
        >
          <span style={{ color: '#c77dff' }}>Power Electronics</span>
          <span className="text-white/20">✦</span>
          <span style={{ color: '#4cc9f0' }}>Data Science</span>
          <span className="text-white/20">✦</span>
          <span style={{ color: '#f0a500' }}>Model-Free MPC</span>
        </motion.p>

        <motion.div
          variants={FADE_UP} initial="hidden" animate="visible" custom={0.5}
          className="flex flex-wrap gap-2 mb-10"
        >
          {['SiC / GaN','Adaptive Control','IEEE Manuscripts','HIL Validation'].map((c,i) => (
            <span key={i}
              className="font-mono text-[8px] tracking-[2px] px-3 py-1.5 border uppercase"
              style={{
                borderColor: ['rgba(155,93,229,0.3)','rgba(76,201,240,0.3)','rgba(240,165,0,0.3)','rgba(255,7,58,0.3)'][i],
                color:       ['#c77dff','#4cc9f0','#f0a500','#ff4d6d'][i],
                background:  ['rgba(155,93,229,0.06)','rgba(76,201,240,0.06)','rgba(240,165,0,0.06)','rgba(255,7,58,0.06)'][i],
              }}>
              {c}
            </span>
          ))}
        </motion.div>

        <motion.div
          variants={FADE_UP} initial="hidden" animate="visible" custom={0.62}
          className="flex flex-wrap gap-4"
        >
          <button
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative overflow-hidden font-cinzel text-[11px] font-bold tracking-[3px] px-8 py-4 text-[#03020a]"
            style={{ background: 'linear-gradient(90deg, #c77dff, #4cc9f0)' }}
          >
            <span className="relative z-10 flex items-center gap-3">
              <span>—</span> ENTER MY DOMAIN <span>—</span>
            </span>
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500"
              style={{ background: 'linear-gradient(90deg, #4cc9f0, #c77dff)' }} />
          </button>

          <a
            href="https://drive.google.com/file/d/1cUjC5Og_iEZFPVKDU8yOKNNsGtSwEyHw/view?usp=sharing"
            target="_blank" rel="noopener noreferrer"
            className="font-mono text-[10px] tracking-[2px] px-6 py-4 border border-[#9b5de5]/30 text-[#c77dff]/70 hover:border-[#9b5de5] hover:text-[#c77dff] transition-all duration-200 uppercase"
          >
            ↓ Résumé
          </a>
        </motion.div>
      </div>

      {/* Stats bar */}
      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8, ease: [0.16,1,0.3,1] }}
        className="absolute bottom-0 left-0 right-0 flex divide-x divide-[#9b5de5]/10"
        style={{ background: 'rgba(3,2,10,0.7)', backdropFilter: 'blur(20px)', borderTop: '1px solid rgba(155,93,229,0.1)' }}
      >
        {[
          { n: '2',  l: 'Degrees Active',    c: '#4cc9f0' },
          { n: '3',  l: 'Research Projects', c: '#c77dff' },
          { n: '2',  l: 'Manuscripts Prep',  c: '#f0a500' },
          { n: '∞',  l: 'LTspice Sims',      c: '#88ff44' },
        ].map(({ n, l, c }) => (
          <div key={l} className="flex-1 py-4 px-6 text-center">
            <div className="font-cinzel text-2xl font-black" style={{ color: c, textShadow: `0 0 20px ${c}80` }}>{n}</div>
            <div className="font-mono text-[7px] tracking-[2px] text-white/25 mt-1 uppercase">{l}</div>
          </div>
        ))}
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute right-12 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2 writing-mode-vertical"
        style={{ writingMode: 'vertical-rl' }}
      >
        <div className="w-px h-12" style={{ background: 'linear-gradient(to bottom, rgba(155,93,229,0.6), transparent)', animation: 'shline 2s infinite' }} />
        <span className="font-mono text-[7px] tracking-[3px] text-white/20">SCROLL</span>
        <div className="w-px h-12" style={{ background: 'linear-gradient(to bottom, transparent, rgba(76,201,240,0.4))' }} />
      </motion.div>
    </section>
  )
}
