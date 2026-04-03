'use client'
import { motion } from 'framer-motion'

interface Props { chapter: string; title: string }

export default function SectionDivider({ chapter, title }: Props) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      transition={{ duration: 1.2, ease: [0.16,1,0.3,1] }}
      viewport={{ once: true, amount: 0.5 }}
      className="w-full h-px mb-0 origin-left"
      style={{ background: 'linear-gradient(90deg, #9b5de5, #4cc9f0, #ff073a, transparent)' }}
    />
  )
}
