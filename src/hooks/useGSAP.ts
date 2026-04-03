'use client'

import { useEffect, useRef } from 'react'

export function useGSAP(callback: (gsap: any, ScrollTrigger: any) => (() => void) | void, deps: any[] = []) {
  useEffect(() => {
    let cleanup: (() => void) | void

    const init = async () => {
      const gsapModule = await import('gsap')
      const STModule  = await import('gsap/ScrollTrigger')
      const gsap = gsapModule.default
      const { ScrollTrigger } = STModule
      gsap.registerPlugin(ScrollTrigger)
      cleanup = callback(gsap, ScrollTrigger)
    }

    init()
    return () => { cleanup?.() }
  }, deps) // eslint-disable-line react-hooks/exhaustive-deps
}
