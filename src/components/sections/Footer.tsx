'use client'

import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden py-8 px-12 md:px-20 border-t"
      style={{ borderColor: 'rgba(155,93,229,0.1)', background: '#03020a' }}>
      {/* Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-cinzel font-black text-[clamp(60px,14vw,160px)] tracking-[16px] whitespace-nowrap"
          style={{ color: 'rgba(155,93,229,0.018)' }}>
          SHASHANK
        </span>
      </div>
      <div className="relative z-10 flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
          <span className="font-cinzel text-base font-black" style={{ color: '#c77dff', textShadow: '0 0 20px rgba(155,93,229,0.5)' }}>ST</span>
          <span className="font-mono text-[8px] tracking-[3px] text-white/25">SHASHANK TRIPATHI</span>
        </div>
        <span className="font-mono text-[8px] tracking-[2px] text-white/20">© 2025 · RGIPT + IIT MADRAS · RAEBARELI, INDIA</span>
        <span className="font-mono text-[8px] tracking-[2px] text-white/20">POWER ELECTRONICS · DATA SCIENCE</span>
      </div>
    </footer>
  )
}
