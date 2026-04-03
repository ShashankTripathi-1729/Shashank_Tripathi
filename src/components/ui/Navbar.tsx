'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { href: '#about',    label: 'About'    },
  { href: '#research', label: 'Research' },
  { href: '#skills',   label: 'Arsenal'  },
  { href: '#timeline', label: 'Timeline' },
  { href: '#contact',  label: 'Contact'  },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)
  const [active, setActive]     = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      let cur = ''
      links.forEach(({ href }) => {
        const el = document.querySelector(href)
        if (el && window.scrollY >= (el as HTMLElement).offsetTop - 200) cur = href.slice(1)
      })
      setActive(cur)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (href: string) => {
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth' })
    setOpen(false)
  }

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.8, ease: [0.16,1,0.3,1] }}
      className={`fixed top-0 left-0 right-0 z-[500] h-16 flex items-center justify-between px-12 
                  transition-all duration-300
                  ${scrolled ? 'bg-[#03020a]/90 backdrop-blur-xl border-b border-[#9b5de5]/10' : 'bg-transparent'}`}
    >
      {/* Logo */}
      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="flex items-center gap-3 group">
        <span className="font-cinzel text-lg font-black text-[#c77dff] group-hover:glow-purple transition-all duration-300"
              style={{ textShadow: '0 0 20px rgba(155,93,229,0.6)' }}>
          ST
        </span>
        <span className="hidden md:block font-mono text-[9px] tracking-[3px] text-white/30 group-hover:text-white/60 transition-colors">
          SHASHANK TRIPATHI
        </span>
      </button>

      {/* Desktop links */}
      <div className="hidden md:flex items-center gap-8">
        {links.map(({ href, label }) => (
          <button
            key={href}
            onClick={() => scrollTo(href)}
            className={`font-mono text-[10px] tracking-[3px] uppercase relative pb-1 transition-colors duration-200
                        ${active === href.slice(1) ? 'text-[#c77dff]' : 'text-white/30 hover:text-white/70'}`}
          >
            {label}
            <span className={`absolute bottom-0 left-0 h-px bg-[#9b5de5] transition-all duration-300
                              ${active === href.slice(1) ? 'w-full' : 'w-0'}`} />
          </button>
        ))}
      </div>

      {/* Resume CTA */}
      <a
        href="https://drive.google.com/file/d/1cUjC5Og_iEZFPVKDU8yOKNNsGtSwEyHw/view?usp=sharing"
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:flex items-center gap-2 font-mono text-[9px] tracking-[2px] uppercase
                   border border-[#9b5de5]/30 px-4 py-2 text-[#c77dff]/80
                   hover:border-[#9b5de5] hover:text-[#c77dff] hover:bg-[#9b5de5]/08
                   transition-all duration-200 group"
        style={{ boxShadow: '0 0 0 0 rgba(155,93,229,0)' }}
        onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 0 20px rgba(155,93,229,0.2)')}
        onMouseLeave={e => (e.currentTarget.style.boxShadow = '0 0 0 0 rgba(155,93,229,0)')}
      >
        ↓ Résumé
      </a>

      {/* Hamburger */}
      <button className="md:hidden flex flex-col gap-1.5 p-1" onClick={() => setOpen(!open)}>
        <span className={`block h-px w-6 bg-white/50 transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
        <span className={`block h-px w-4 bg-white/50 transition-all ${open ? 'opacity-0' : ''}`} />
        <span className={`block h-px w-6 bg-white/50 transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
      </button>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-16 left-0 right-0 bg-[#06040f]/98 backdrop-blur-xl border-b border-[#9b5de5]/10 flex flex-col"
          >
            {links.map(({ href, label }) => (
              <button
                key={href}
                onClick={() => scrollTo(href)}
                className="px-8 py-4 font-mono text-[10px] tracking-[3px] text-white/50 hover:text-[#c77dff] text-left border-b border-white/04 transition-colors"
              >
                {label}
              </button>
            ))}
            <a
              href="https://drive.google.com/file/d/1cUjC5Og_iEZFPVKDU8yOKNNsGtSwEyHw/view?usp=sharing"
              target="_blank" rel="noopener noreferrer"
              className="px-8 py-4 font-mono text-[10px] tracking-[2px] text-[#c77dff]/70"
            >
              ↓ RÉSUMÉ
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
