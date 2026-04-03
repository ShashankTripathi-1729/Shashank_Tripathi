'use client'

import { useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import Cursor from '@/components/ui/Cursor'
import Navbar from '@/components/ui/Navbar'
import ScrollProgress from '@/components/ui/ScrollProgress'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Research from '@/components/sections/Research'
import Skills from '@/components/sections/Skills'
import Timeline from '@/components/sections/Timeline'
import Contact from '@/components/sections/Contact'
import Footer from '@/components/sections/Footer'

// Lazy load heavy 3D component
const ExcaliburScene = dynamic(() => import('@/components/three/ExcaliburScene'), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#03020a]">
      <div className="text-center">
        <div className="w-1 h-32 mx-auto bg-gradient-to-b from-white via-[#4cc9f0] to-transparent rounded-full animate-pulse mb-6" />
        <p className="font-mono text-xs tracking-[4px] text-[#4cc9f0]/60">INITIALIZING...</p>
      </div>
    </div>
  ),
})

export default function Home() {
  return (
    <>
      <Cursor />
      <ScrollProgress />
      <ExcaliburScene />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Research />
        <Skills />
        <Timeline />
        <Contact />
        <Footer />
      </main>
    </>
  )
}
