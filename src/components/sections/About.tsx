'use client'

import { motion } from 'framer-motion'
import SectionDivider from '@/components/ui/SectionDivider'

const STAGGER = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}
const ITEM = {
  hidden:  { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16,1,0.3,1] } },
}

const facts = [
  { icon: '⚡', text: 'B.Tech Electronics Engineering — RGIPT, Amethi (2024–Present)' },
  { icon: '📊', text: 'BS Data Science & Applications — IIT Madras Online (2023–Present)' },
  { icon: '📄', text: '2 Manuscripts in Preparation — IEEE Transactions · Elsevier' },
  { icon: '📍', text: 'Based in Raebareli, Uttar Pradesh, India' },
]

export default function About() {
  return (
    <section id="about" className="section py-32 px-12 md:px-20 bg-[#03020a] overflow-hidden">
      <SectionDivider chapter="01" title="About" />

      <div className="max-w-6xl mx-auto pt-20">
        {/* Chapter label */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="font-mono text-[9px] tracking-[5px] text-[#9b5de5]/50">CHAPTER 01</span>
          <span className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(155,93,229,0.3), transparent)' }} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 50, clipPath: 'inset(0 0 100% 0)' }}
          whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 1.1, ease: [0.16,1,0.3,1] }}
          viewport={{ once: true }}
          className="font-cinzel text-5xl md:text-7xl font-black mb-16"
        >
          <span className="text-white">WHO I </span>
          <span className="gradient-purple">AM</span>
        </motion.h2>

        <div className="grid md:grid-cols-[1.3fr,1fr] gap-16 items-start">
          {/* Text */}
          <motion.div
            variants={STAGGER} initial="hidden"
            whileInView="visible" viewport={{ once: true, amount: 0.2 }}
          >
            {[
              `I'm an undergraduate researcher operating at the intersection of <strong>power electronics</strong> and <strong>intelligent control systems</strong> — running two degrees simultaneously because the field demanded it.`,
              `My mission: make power converters <strong>autonomous and adaptive</strong>. I replace rigid mathematical plant models with real-time, model-free control that functions even when system parameters drift — from SiC/GaN gate driver optimization to hardware-in-the-loop experimental validation.`,
              `Two review manuscripts are in preparation targeting <strong>IEEE Transactions</strong> and <strong>Elsevier</strong> journals. DC-DC converter hardware validation is actively underway.`,
            ].map((text, i) => (
              <motion.p
                key={i} variants={ITEM}
                className="text-base text-white/50 leading-relaxed mb-5 font-rajdhani font-light"
                dangerouslySetInnerHTML={{ __html: text.replace(/<strong>/g, '<strong class="text-white font-semibold">') }}
              />
            ))}

            <motion.div variants={ITEM} className="mt-8 pt-6 border-t border-[#9b5de5]/10 flex flex-col gap-3">
              {facts.map(({ icon, text }) => (
                <div key={text} className="flex items-start gap-3 text-sm text-white/40">
                  <span className="text-base mt-0.5 flex-shrink-0">{icon}</span>
                  <span>{text}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* COTE-style stat cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.16,1,0.3,1], delay: 0.2 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-3"
          >
            {[
              { val: '2', lbl: 'Degrees\nActive',       col: '#4cc9f0' },
              { val: '3', lbl: 'Research\nProjects',    col: '#c77dff' },
              { val: '2', lbl: 'Manuscripts\nin Prep',  col: '#f0a500' },
              { val: '∞', lbl: 'LTspice\nSimulations', col: '#88ff44' },
            ].map(({ val, lbl, col }, i) => (
              <motion.div
                key={lbl}
                whileHover={{ scale: 1.04, y: -4 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                className="relative overflow-hidden p-6 border border-white/06 bg-white/02 backdrop-blur-sm"
                style={{ boxShadow: `inset 0 0 30px ${col}08` }}
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${col}, transparent)`, opacity: 0.5 }} />
                <div className="font-cinzel text-4xl font-black mb-2" style={{ color: col, textShadow: `0 0 30px ${col}80` }}>{val}</div>
                <div className="font-mono text-[8px] tracking-[2px] text-white/30 uppercase whitespace-pre-line leading-relaxed">{lbl}</div>
              </motion.div>
            ))}

            {/* Available badge */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="col-span-2 flex items-center gap-3 px-4 py-3 border border-[#00f5ff]/15 bg-[#00f5ff]/04"
            >
              <span className="w-2 h-2 rounded-full bg-[#00ff87] flex-shrink-0"
                    style={{ boxShadow: '0 0 8px #00ff87, 0 0 16px rgba(0,255,135,0.4)', animation: 'pulse 2s infinite' }} />
              <span className="font-mono text-[9px] tracking-[3px] text-[#00f5ff]/60">AVAILABLE FOR COLLABORATION</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
