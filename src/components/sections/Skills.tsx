'use client'

import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionDivider from '@/components/ui/SectionDivider'

const cats = [
  {
    icon: '⚡', title: 'Simulation & Design', sub: 'Circuit & system modelling', col: '#f0a500',
    skills: [{ n: 'LTspice', v: 88 }, { n: 'MATLAB', v: 85 }, { n: 'Simulink', v: 83 }, { n: 'AutoCAD', v: 65 }],
  },
  {
    icon: '💻', title: 'Programming', sub: 'Languages & data stack', col: '#00ff87',
    skills: [{ n: 'Python', v: 92 }, { n: 'C / Embedded', v: 70 }, { n: 'SQL', v: 68 }, { n: 'Java', v: 60 }],
  },
  {
    icon: '🎛️', title: 'Control Theory', sub: 'Methods & frameworks', col: '#4cc9f0',
    skills: [{ n: 'Model Predictive Control', v: 82 }, { n: 'Model-Free Control', v: 80 }, { n: 'Adaptive Control', v: 75 }, { n: 'Closed-Loop Analysis', v: 78 }],
  },
  {
    icon: '🔌', title: 'Hardware & Systems', sub: 'Devices & platforms', col: '#c77dff',
    skills: [{ n: 'Power Electronics', v: 80 }, { n: 'Gate Driver Design', v: 78 }, { n: 'FPGA Development', v: 62 }, { n: 'HIL Validation', v: 68 }],
  },
]

const tools = [
  { n: 'LTspice',          c: '#f0a500' }, { n: 'MATLAB',           c: '#f0a500' },
  { n: 'Simulink',         c: '#f0a500' }, { n: 'Python',           c: '#00ff87' },
  { n: 'NumPy / SciPy',    c: '#00ff87' }, { n: 'Pandas',           c: '#00ff87' },
  { n: 'C / Embedded',     c: '#00ff87' }, { n: 'FPGA Boards',      c: '#4cc9f0' },
  { n: 'HIL Validation',   c: '#4cc9f0' }, { n: 'Microcontrollers', c: '#4cc9f0' },
  { n: 'LaTeX',            c: '#c77dff' }, { n: 'Git / GitHub',     c: '#c77dff' },
  { n: 'Jupyter',          c: '#c77dff' }, { n: 'PostgreSQL',       c: '#00ff87' },
  { n: 'Java',             c: '#00ff87' }, { n: 'AutoCAD',          c: '#f0a500' },
]

function SkillBar({ name, value, color, delay }: { name: string; value: number; color: string; delay: number }) {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <div ref={ref} className="mb-3">
      <div className="flex justify-between mb-1.5">
        <span className="font-mono text-[10px] tracking-[1px] text-white/50">{name}</span>
        <span className="font-mono text-[10px] text-white/30" style={{ color }}>{value}</span>
      </div>
      <div className="relative h-[2px] bg-white/06 overflow-hidden">
        {/* Energy flow shimmer */}
        <motion.div
          className="absolute top-0 left-0 h-full"
          style={{ background: `linear-gradient(90deg, ${color}60, ${color}, ${color}60)` }}
          initial={{ width: '0%' }}
          animate={inView ? { width: `${value}%` } : { width: '0%' }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay }}
        />
        {/* Shimmer overlay */}
        {inView && (
          <motion.div
            className="absolute top-0 h-full w-[40%]"
            style={{ background: `linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)` }}
            initial={{ left: '-40%' }}
            animate={{ left: '140%' }}
            transition={{ duration: 1.2, ease: 'easeOut', delay: delay + 0.4 }}
          />
        )}
        {/* Box shadow glow */}
        <motion.div
          className="absolute inset-y-0 left-0"
          style={{ boxShadow: `0 0 8px ${color}`, background: 'transparent' }}
          initial={{ width: '0%' }}
          animate={inView ? { width: `${value}%` } : { width: '0%' }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const scanRef = useRef<HTMLDivElement>(null)

  return (
    <section id="skills" className="section py-32 px-12 md:px-20 bg-[#03020a] overflow-hidden">
      <SectionDivider chapter="03" title="Arsenal" />

      <div className="max-w-6xl mx-auto pt-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="font-mono text-[9px] tracking-[5px] text-[#9b5de5]/50">CHAPTER 03</span>
          <span className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(155,93,229,0.3), transparent)' }} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 50, clipPath: 'inset(0 0 100% 0)' }}
          whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="font-cinzel text-5xl md:text-7xl font-black mb-6"
        >
          <span className="text-white">MY </span>
          <span className="gradient-purple">ARSENAL</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-white/40 font-light text-base mb-16 max-w-xl"
        >
          Technical stack spanning simulation, programming, control theory, and hardware — each domain battle-tested through active research.
        </motion.p>

        {/* System scan header */}
        <motion.div
          ref={scanRef}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="relative border border-[#4cc9f0]/15 px-5 py-3 mb-8 overflow-hidden"
          style={{ background: 'rgba(76,201,240,0.03)' }}
        >
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#00ff87] animate-pulse" />
            <span className="font-mono text-[9px] tracking-[4px] text-[#4cc9f0]/60">SYSTEM SCAN INITIATED — SKILL MATRIX LOADING</span>
            <span className="ml-auto font-mono text-[9px] text-[#9b5de5]/40">[ 4 DOMAINS · 16 SKILLS ]</span>
          </div>
          {/* Scan line */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-full pointer-events-none"
            style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(76,201,240,0.06) 50%, transparent 100%)' }}
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 2.5, ease: 'linear', repeat: Infinity, repeatDelay: 3 }}
          />
        </motion.div>

        {/* Skill category cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4 mb-14">
          {cats.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ y: 60, opacity: 0, scale: 0.9 }}
              whileInView={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: ci * 0.08 }}
              viewport={{ once: true, amount: 0.1 }}
              whileHover={{ y: -6, transition: { type: 'spring', stiffness: 400 } }}
              className="relative overflow-hidden border border-white/06 p-6"
              style={{ background: `linear-gradient(135deg, rgba(255,255,255,0.02) 0%, ${cat.col}05 100%)` }}
            >
              {/* Top glow line */}
              <div className="absolute top-0 left-[15%] right-[15%] h-px"
                style={{ background: `linear-gradient(90deg, transparent, ${cat.col}, transparent)`, opacity: 0.5 }} />
              {/* BG radial */}
              <div className="absolute inset-0 pointer-events-none opacity-[0.07]"
                style={{ background: `radial-gradient(circle at top center, ${cat.col} 0%, transparent 65%)` }} />

              <div className="relative z-10">
                <div className="text-xl mb-3">{cat.icon}</div>
                <h3 className="font-cinzel text-[13px] font-bold text-white mb-1">{cat.title}</h3>
                <p className="font-mono text-[8px] tracking-[1px] text-white/30 mb-5">{cat.sub}</p>
                {cat.skills.map((s, si) => (
                  <SkillBar
                    key={s.n} name={s.n} value={s.v}
                    color={cat.col} delay={ci * 0.1 + si * 0.08}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Full tool stack */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
            <span className="font-mono text-[9px] tracking-[4px] text-white/30 uppercase">Full Technology Stack</span>
            <div className="flex items-center gap-5 flex-wrap">
              {[['#f0a500','Simulation'],['#00ff87','Code'],['#4cc9f0','Hardware'],['#c77dff','Dev Tools']].map(([c,l]) => (
                <span key={l} className="flex items-center gap-2 font-mono text-[8px] text-white/30">
                  <span className="w-2 h-2 rounded-full" style={{ background: c, boxShadow: `0 0 6px ${c}` }} />{l}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {tools.map((t, i) => (
              <motion.div
                key={t.n}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: (i % 8) * 0.04 }}
                viewport={{ once: true }}
                whileHover={{ y: -3, scale: 1.05 }}
                className="flex items-center gap-2 px-3 py-2 border border-white/06 bg-white/[0.015] font-mono text-[9px] text-white/40 hover:text-white/70 transition-all duration-200 cursor-default"
                style={{ '--tc': t.c } as any}
                onMouseEnter={e => {
                  const el = e.currentTarget
                  el.style.borderColor = `${t.c}40`
                  el.style.color = t.c
                  el.style.background = `${t.c}08`
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget
                  el.style.borderColor = ''
                  el.style.color = ''
                  el.style.background = ''
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: t.c, boxShadow: `0 0 5px ${t.c}` }} />
                {t.n}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
