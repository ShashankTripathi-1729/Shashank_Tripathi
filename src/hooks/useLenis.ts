'use client'

import { useEffect, useRef } from 'react'

let lenisInstance: any = null

export function useLenis() {
  const lenisRef = useRef<any>(null)

  useEffect(() => {
    let lenis: any

    const init = async () => {
      const { default: Lenis } = await import('@studio-freight/lenis')
      lenis = new Lenis({
        duration: 1.4,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      })

      lenisRef.current = lenis
      lenisInstance = lenis

      // Sync with GSAP ScrollTrigger
      const syncGSAP = async () => {
        const gsapModule = await import('gsap')
        const STModule = await import('gsap/ScrollTrigger')
        const gsap = gsapModule.default
        const { ScrollTrigger } = STModule
        gsap.registerPlugin(ScrollTrigger)

        lenis.on('scroll', ScrollTrigger.update)
        gsap.ticker.add((time: number) => lenis.raf(time * 1000))
        gsap.ticker.lagSmoothing(0)
      }
      syncGSAP()
    }

    init()
    return () => { lenis?.destroy(); lenisInstance = null }
  }, [])

  return lenisRef
}

export { lenisInstance }
