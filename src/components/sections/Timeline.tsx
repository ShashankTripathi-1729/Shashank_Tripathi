'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import SectionDivider from '@/components/ui/SectionDivider'

const events = [
  {
    year: '2023',
    period: '2023 — PRESENT',
    title: 'BS Data Science & Applications',
    org: 'IIT Madras · Online Programme',
    detail: 'Pursuing a full undergraduate degree in data science covering machine learning, statistics, programming, and data engineering. Running concurrently with B.Tech.',
    status: 'ACTIVE',
    statusCol: '#00ff87',
    col: '#4cc9f0',
    tags: ['Machine Learning', 'Statistics', 'Data Engineering', 'Python'],
  },
  {
    year: '2024',
    period: '2024 — PRESENT',
    title: 'B.Tech Electronics Engineering',
    org: 'RGIPT · Amethi, Uttar Pradesh',
    detail: 'Specializing in power electronics, control systems, and embedded hardware. Research track with focus on SiC/GaN devices and intelligent converter control.',
    status: 'ACTIVE',
    statusCol: '#00ff87',
    col: '#9b5de5',
    tags: ['Power Electronics', 'Control Systems', 'SiC/GaN', 'Embedded'],
  },
  {
    year: '2025',
    period: '2025 — PRESENT',
    title: 'IEEE / Elsevier Research',
    org: 'IEEE Transactions · Elsevier Journals',
    detail: 'Preparing two comprehensive review manuscripts. Paper 1: Active Gate Driver Technologies for WBG devices. Paper 2: Model-Free MPC for Power Electronics. Both targeting Q1 journals.',
    status: 'IN REVIEW',
    statusCol: '#f0a500',
    col: '#f0a500',
    tags: ['IEEE Transactions', 'Elsevier', 'Model-Free MPC', 'Gate Drivers'],
  },
  {
    year: '2025',
    period: 'ONGOING',
    title: 'DC-DC Converter Experimental Rig',
    org: 'RGIPT Research Lab',
    detail: 'Building hardware experimental validation platform for buck/boost/buck-boost topologies. LTspice simulation complete, MATLAB/Simulink modeling in progress, hardware fabrication planned.',
    status: 'ONGOING',
    statusCol: '#4cc9f0',
    col: '#ff073a',
    tags: ['LTspice', 'MATLAB', 'Hardware', 'Validation'],
  },
]

function TimelineNode({ event, index }: { event: typeof events[0]; index: number }) {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: index * 0.12 }}
      className="relative flex gap-8 pb-14 last:pb-0"
    >
      {/* Node */}
      <div className="flex flex-col items-center flex-shrink-0">
        <motion.div
          animate={inView ? {
            boxShadow: [`0 0 0px ${event.col}00`, `0 0 20px ${event.col}80`, `0 0 10px ${event.col}40`],
          } : {}}
          transition={{ duration: 0.8, delay: index * 0.12 + 0.4 }}
          className="w-5 h-5 rounded-full border-2 flex items-center justify-center z-10 bg-[#06040f]"
          style={{ borderColor: event.col }}
        >
          <motion.div
            animate={inView ? { scale: [0, 1.4, 1] } : { scale: 0 }}
            transition={{ duration: 0.5, delay: index * 0.12 + 0.5 }}
            className="w-2 h-2 rounded-full"
            style={{ background: event.col }}
          />
        </motion.div>
        {/* Connector line */}
        <motion.div
          className="w-px flex-1 mt-2"
          style={{ background: `linear-gradient(to bottom, ${event.col}50, transparent)` }}
          initial={{ scaleY: 0, originY: 0 }}
          animate={inView ? { scaleY: 1 } : {}}
          transition={{ duration: 0.8, delay: index * 0.12 + 0.3 }}
        />
      </div>

      {/* Content card */}
      <motion.div
        whileHover={{ x: 6 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        className="flex-1 relative overflow-hidden border border-white/06 p-6 -mt-1 group"
        style={{ background: 'rgba(255,255,255,0.015)' }}
      >
        {/* Left accent */}
        <div className="absolute left-0 top-0 bottom-0 w-[2px]"
          style={{ background: `linear-gradient(to bottom, transparent, ${event.col}, transparent)` }} />

        {/* Hover glow */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ background: `radial-gradient(ellipse at top left, ${event.col}06 0%, transparent 60%)` }} />

        <div className="relative z-10">
          <div className="flex items-start justify-between gap-4 mb-3 flex-wrap">
            <div>
              <span className="font-mono text-[9px] tracking-[2px] mr-3" style={{ color: event.col }}>{event.period}</span>
              <span
                className="font-mono text-[7.5px] tracking-[2px] px-2 py-0.5 border"
                style={{ color: event.statusCol, borderColor: `${event.statusCol}30`, background: `${event.statusCol}08` }}
              >
                ◉ {event.status}
              </span>
            </div>
            <span className="font-cinzel text-3xl font-black"
              style={{ color: `${event.col}18`, lineHeight: 1 }}>
              {event.year}
            </span>
          </div>

          <h3 className="font-cinzel text-lg font-bold text-white mb-1">{event.title}</h3>
          <p className="font-mono text-[10px] tracking-[1px] mb-3" style={{ color: event.col }}>{event.org}</p>
          <p className="text-white/40 text-sm leading-relaxed font-light mb-4">{event.detail}</p>

          <div className="flex flex-wrap gap-2">
            {event.tags.map(t => (
              <span key={t} className="font-mono text-[8px] tracking-[1px] px-2 py-0.5 border border-white/06 text-white/25">
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Timeline() {
  return (
    <section id="timeline" className="section py-32 px-12 md:px-20 bg-[#06040f] overflow-hidden">
      <SectionDivider chapter="04" title="Timeline" />

      <div className="max-w-3xl mx-auto pt-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="font-mono text-[9px] tracking-[5px] text-[#9b5de5]/50">CHAPTER 04</span>
          <span className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, rgba(155,93,229,0.3), transparent)' }} />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 50, clipPath: 'inset(0 0 100% 0)' }}
          whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          viewport={{ once: true }}
          className="font-cinzel text-5xl md:text-7xl font-black mb-16"
        >
          <span className="text-white">MY </span>
          <span className="gradient-purple">JOURNEY</span>
        </motion.h2>

        <div className="relative">
          {/* Vertical spine */}
          <motion.div
            className="absolute left-[10px] top-3 bottom-0 w-px"
            style={{ background: 'linear-gradient(to bottom, #9b5de5, #4cc9f0, #f0a500, transparent)', opacity: 0.2 }}
            initial={{ scaleY: 0, originY: 0 }}
            whileInView={{ scaleY: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            viewport={{ once: true }}
          />

          {events.map((e, i) => (
            <TimelineNode key={e.title} event={e} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
