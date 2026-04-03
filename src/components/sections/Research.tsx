'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionDivider from '@/components/ui/SectionDivider'

const research = [
  {
    num: '01',
    title: 'Active Gate Driver Technologies',
    sub: 'Comprehensive Review & Analysis',
    status: 'IEEE / Elsevier · In Prep',
    statusColor: '#4cc9f0',
    desc: 'Systematic review of active gate driving methodologies for Si MOSFETs, SiC MOSFETs, and GaN HEMTs. Covers dv/dt & di/dt shaping for EMI mitigation and switching loss optimization. Comparative analysis of open-loop, closed-loop, and adaptive AGD architectures. First draft complete.',
    tags: ['SiC MOSFETs','GaN HEMTs','EMI Mitigation','Switching Loss','Adaptive Control','dv/dt Control'],
    accent: '#4cc9f0',
  },
  {
    num: '02',
    title: 'Model-Free MPC',
    sub: 'Methods & Applications in Power Electronics',
    status: 'Preparing Submission',
    statusColor: '#c77dff',
    desc: 'Full taxonomy of MF-MPC frameworks eliminating dependency on explicit plant models. Ultra-local models, data-driven linearization, and learning-based MPC for nonlinear power systems applied to motor drives and DC-DC converters under parameter uncertainty.',
    tags: ['Model-Free Control','Ultra-Local Models','Motor Drives','DC-DC Converters','Data-Driven MPC'],
    accent: '#c77dff',
  },
  {
    num: '03',
    title: 'DC-DC Converter Optimization',
    sub: 'Control-Oriented Modeling & Transient Analysis',
    status: 'Ongoing',
    statusColor: '#f0a500',
    desc: 'Switching transient analysis for buck, boost, and buck-boost topologies in LTspice. State-space modeling with duty-ratio sensitivity in MATLAB/Simulink. Closed-loop stability, ripple analysis, load-adaptive control. Hardware validation planned with experimental rig.',
    tags: ['LTspice','MATLAB/Simulink','Buck/Boost','State-Space','Transient Analysis'],
    accent: '#f0a500',
  },
]

export default function Research() {
  const [expanded, setExpanded] = useState<number | null>(null)

  return (
    <section id="research" className="section py-32 px-12 md:px-20 bg-[#06040f] overflow-hidden">
      <SectionDivider chapter="02" title="Research" />

      <div className="max-w-5xl mx-auto pt-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="font-mono text-[9px] tracking-[5px] text-[#9b5de5]/50">CHAPTER 02</span>
          <span className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(155,93,229,0.3), transparent)' }} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 50, clipPath: 'inset(0 0 100% 0)' }}
          whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 1.1, ease: [0.16,1,0.3,1] }}
          viewport={{ once: true }}
          className="font-cinzel text-5xl md:text-7xl font-black mb-16"
        >
          <span className="text-white">WHAT I'M </span>
          <span className="gradient-purple">FORGING</span>
        </motion.h2>

        <div className="flex flex-col gap-4">
          {research.map((r, i) => (
            <motion.div
              key={r.num}
              initial={{ x: -80, opacity: 0, skewX: '2deg' }}
              whileInView={{ x: 0, opacity: 1, skewX: '0deg' }}
              transition={{ duration: 0.8, ease: [0.16,1,0.3,1], delay: i * 0.1 }}
              viewport={{ once: true, amount: 0.1 }}
              className="relative overflow-hidden border border-white/06 bg-white/[0.02] cursor-pointer group"
              style={{ boxShadow: expanded === i ? `0 0 40px ${r.accent}15, inset 0 0 40px ${r.accent}05` : 'none' }}
              onClick={() => setExpanded(expanded === i ? null : i)}
            >
              {/* Accent bar */}
              <motion.div
                className="absolute left-0 top-0 bottom-0 w-[3px]"
                style={{ background: `linear-gradient(to bottom, transparent, ${r.accent}, transparent)` }}
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                transition={{ duration: 0.6, delay: i * 0.1 + 0.3 }}
                viewport={{ once: true }}
              />

              {/* Ghost number */}
              <div className="absolute right-6 bottom-4 font-cinzel text-[80px] font-black pointer-events-none select-none"
                style={{ color: 'rgba(255,255,255,0.02)', lineHeight: 1 }}>
                {r.num}
              </div>

              {/* Glow on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(ellipse at top left, ${r.accent}08 0%, transparent 60%)` }} />

              <div className="relative z-10 p-8">
                {/* Header row */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <span className="font-mono text-[9px] tracking-[2px] px-3 py-1 border mb-3 inline-block"
                      style={{ color: r.accent, borderColor: `${r.accent}30`, background: `${r.accent}08` }}>
                      {r.status}
                    </span>
                    <h3 className="font-cinzel text-xl md:text-2xl font-bold text-white">{r.title}</h3>
                    <p className="font-mono text-[10px] tracking-[2px] mt-1" style={{ color: r.accent }}>{r.sub}</p>
                  </div>
                  <motion.div
                    animate={{ rotate: expanded === i ? 45 : 0 }}
                    className="flex-shrink-0 w-8 h-8 flex items-center justify-center border border-white/10 text-white/40 font-mono text-sm mt-1"
                  >
                    +
                  </motion.div>
                </div>

                {/* Expandable content */}
                <AnimatePresence>
                  {expanded === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: [0.16,1,0.3,1] }}
                      className="overflow-hidden"
                    >
                      <p className="text-white/50 text-sm leading-relaxed mb-5 font-light pt-2 border-t border-white/06">
                        {r.desc}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {r.tags.map(tag => (
                          <span key={tag}
                            className="font-mono text-[8px] tracking-[1px] px-2.5 py-1 border border-white/08 text-white/35 hover:border-white/20 hover:text-white/60 transition-all">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Tags preview when collapsed */}
                {expanded !== i && (
                  <div className="flex flex-wrap gap-2">
                    {r.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="font-mono text-[8px] tracking-[1px] px-2.5 py-1 border border-white/06 text-white/25">
                        {tag}
                      </span>
                    ))}
                    {r.tags.length > 3 && (
                      <span className="font-mono text-[8px] text-white/20">+{r.tags.length - 3} more</span>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
