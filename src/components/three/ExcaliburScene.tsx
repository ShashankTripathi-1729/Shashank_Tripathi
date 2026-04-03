'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ExcaliburScene() {
  const mountRef   = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)
  const [phase, setPhase]     = useState<'assembling'|'ready'|'slash'|'done'>('assembling')
  const [hint, setHint]       = useState(false)
  const cleanupRef = useRef<() => void>()

  useEffect(() => {
    if (!mountRef.current) return
    document.body.style.overflow = 'hidden'

    let animId: number
    let renderer: any, scene: any, camera: any
    let sword: any, particleSystem: any, glowMesh: any
    let energyRing: any, energyRing2: any
    let clock: any
    let assembled = false
    let particlePositions: Float32Array
    let particleTargets: Float32Array
    let particleCount = 3000

    const init = async () => {
      const THREE = await import('three')

      // ─── Renderer ───
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
      renderer.setSize(window.innerWidth, window.innerHeight)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
      renderer.setClearColor(0x000000, 0)
      renderer.toneMapping = THREE.ACESFilmicToneMapping
      renderer.toneMappingExposure = 1.5
      mountRef.current?.appendChild(renderer.domElement)

      scene  = new THREE.Scene()
      camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100)
      camera.position.set(0, 0, 5)
      clock  = new THREE.Clock()

      // ─── Background fog ───
      scene.fog = new THREE.FogExp2(0x03020a, 0.06)

      // ─── PARTICLE SYSTEM — assembles into sword ───
      const pGeo = new THREE.BufferGeometry()
      particlePositions = new Float32Array(particleCount * 3)
      particleTargets   = new Float32Array(particleCount * 3)
      const pColors     = new Float32Array(particleCount * 3)
      const pSizes      = new Float32Array(particleCount)

      // Random starting positions (chaotic storm)
      for (let i = 0; i < particleCount; i++) {
        const r = 3 + Math.random() * 4
        const theta = Math.random() * Math.PI * 2
        const phi   = Math.random() * Math.PI
        particlePositions[i * 3]     = r * Math.sin(phi) * Math.cos(theta)
        particlePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
        particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 3
      }

      // Target positions — sword silhouette
      const swordTargets = buildSwordTargets(particleCount)
      for (let i = 0; i < particleCount; i++) {
        particleTargets[i * 3]     = swordTargets[i * 3]
        particleTargets[i * 3 + 1] = swordTargets[i * 3 + 1]
        particleTargets[i * 3 + 2] = swordTargets[i * 3 + 2]
      }

      // Colors: mix of purple, blue, cyan, white
      for (let i = 0; i < particleCount; i++) {
        const t = i / particleCount
        const col = new THREE.Color()
        if (t < 0.3)      col.setHSL(0.75, 1.0, 0.7)  // purple
        else if (t < 0.6) col.setHSL(0.55, 1.0, 0.75) // blue
        else if (t < 0.8) col.setHSL(0.5,  1.0, 0.85) // cyan
        else              col.setHSL(0.0,  0.0, 1.0)   // white
        pColors[i * 3]     = col.r
        pColors[i * 3 + 1] = col.g
        pColors[i * 3 + 2] = col.b
        pSizes[i] = Math.random() * 3 + 1
      }

      pGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3))
      pGeo.setAttribute('color',    new THREE.BufferAttribute(pColors, 3))
      pGeo.setAttribute('size',     new THREE.BufferAttribute(pSizes, 1))

      const pMat = new THREE.ShaderMaterial({
        uniforms: {
          uTime:       { value: 0 },
          uAssembly:   { value: 0 },
          uPointTex:   { value: makeCircleTexture(THREE) },
        },
        vertexShader: `
          attribute float size;
          attribute vec3 color;
          varying vec3 vColor;
          varying float vAlpha;
          uniform float uTime;
          uniform float uAssembly;
          void main() {
            vColor = color;
            vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
            float dist = length(mvPos.xyz);
            vAlpha = smoothstep(20.0, 2.0, dist) * (0.4 + uAssembly * 0.6);
            gl_PointSize = size * (1.5 + uAssembly * 1.5) * (300.0 / -mvPos.z);
            gl_Position = projectionMatrix * mvPos;
          }
        `,
        fragmentShader: `
          uniform sampler2D uPointTex;
          varying vec3 vColor;
          varying float vAlpha;
          void main() {
            vec4 tex = texture2D(uPointTex, gl_PointCoord);
            if (tex.a < 0.05) discard;
            vec3 boosted = vColor * (1.0 + 1.5 * tex.r);
            gl_FragColor = vec4(boosted, tex.a * vAlpha);
          }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        vertexColors: true,
      })
      particleSystem = new THREE.Points(pGeo, pMat)
      scene.add(particleSystem)

      // ─── SWORD MESH — solid blade ───
      sword = buildSwordMesh(THREE)
      sword.scale.set(0, 0, 0)
      scene.add(sword)

      // ─── GLOW PLANES ───
      glowMesh = buildGlowMesh(THREE)
      glowMesh.scale.set(0, 0, 0)
      scene.add(glowMesh)

      // ─── ENERGY RINGS ───
      energyRing  = buildEnergyRing(THREE, 0.6, 0.02, 0x9b5de5)
      energyRing2 = buildEnergyRing(THREE, 0.9, 0.015, 0x4cc9f0)
      energyRing.position.y  = 0
      energyRing2.position.y = 0
      energyRing.scale.set(0, 0, 0)
      energyRing2.scale.set(0, 0, 0)
      scene.add(energyRing)
      scene.add(energyRing2)

      // ─── Ambient + point lights ───
      scene.add(new THREE.AmbientLight(0x1a0a2e, 2))
      const pl1 = new THREE.PointLight(0x9b5de5, 8, 6)
      pl1.position.set(0, 1.5, 2); scene.add(pl1)
      const pl2 = new THREE.PointLight(0x4cc9f0, 6, 5)
      pl2.position.set(0.5, -1, 2); scene.add(pl2)

      // ─── ASSEMBLY ANIMATION (GSAP) ───
      const gsapMod = await import('gsap')
      const gsap = gsapMod.default

      const assemblyObj = { t: 0, swordScale: 0, camZ: 5 }

      // Phase 1: particles swirl inward (0→1s)
      // Phase 2: assemble (1→3s)
      // Phase 3: sword materialises (3→4s)

      const tl = gsap.timeline({ delay: 0.5 })

      tl.to(assemblyObj, {
        t: 0.5, duration: 1.5, ease: 'power2.inOut',
        onUpdate: () => {
          pMat.uniforms.uAssembly.value = assemblyObj.t
          // Lerp particles toward targets
          for (let i = 0; i < particleCount; i++) {
            const lp = Math.min(assemblyObj.t * 2, 1)
            particlePositions[i*3]   += (particleTargets[i*3]   - particlePositions[i*3])   * lp * 0.04
            particlePositions[i*3+1] += (particleTargets[i*3+1] - particlePositions[i*3+1]) * lp * 0.04
            particlePositions[i*3+2] += (particleTargets[i*3+2] - particlePositions[i*3+2]) * lp * 0.04
          }
          pGeo.attributes.position.needsUpdate = true
        }
      })

      tl.to(assemblyObj, {
        t: 1, duration: 2, ease: 'expo.out',
        onUpdate: () => {
          pMat.uniforms.uAssembly.value = assemblyObj.t
          for (let i = 0; i < particleCount; i++) {
            particlePositions[i*3]   += (particleTargets[i*3]   - particlePositions[i*3])   * 0.1
            particlePositions[i*3+1] += (particleTargets[i*3+1] - particlePositions[i*3+1]) * 0.1
            particlePositions[i*3+2] += (particleTargets[i*3+2] - particlePositions[i*3+2]) * 0.1
          }
          pGeo.attributes.position.needsUpdate = true
        }
      })

      // Sword appears
      tl.to(assemblyObj, { swordScale: 1, duration: 0.8, ease: 'back.out(1.4)',
        onUpdate: () => {
          sword.scale.setScalar(assemblyObj.swordScale)
          glowMesh.scale.setScalar(assemblyObj.swordScale)
        }
      }, '-=0.5')

      // Rings expand
      tl.to(energyRing.scale,  { x: 1, y: 1, z: 1, duration: 0.6, ease: 'back.out(2)' }, '-=0.4')
      tl.to(energyRing2.scale, { x: 1, y: 1, z: 1, duration: 0.6, ease: 'back.out(2)' }, '-=0.5')

      // Show hint
      tl.add(() => { setPhase('ready'); setHint(true) }, '+=0.3')
    }

    // ─── Render loop ───
    const animate = () => {
      animId = requestAnimationFrame(animate)
      if (!renderer || !scene || !camera) return
      const t = clock?.getElapsedTime() || 0

      if (particleSystem) {
        particleSystem.material.uniforms.uTime.value = t
        particleSystem.rotation.y = t * 0.05
      }
      if (energyRing)  { energyRing.rotation.z  = t * 1.2; energyRing.rotation.x  = t * 0.4 }
      if (energyRing2) { energyRing2.rotation.z = -t * 0.8; energyRing2.rotation.x = -t * 0.3 }
      if (sword)       { sword.rotation.y = Math.sin(t * 0.5) * 0.08 }
      if (glowMesh)    { glowMesh.rotation.y = Math.sin(t * 0.5) * 0.08 }
      if (camera)      { camera.position.y = Math.sin(t * 0.3) * 0.05 }

      renderer.render(scene, camera)
    }

    // ─── Resize ───
    const onResize = () => {
      if (!camera || !renderer) return
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    // ─── Dismiss ───
    const dismiss = async () => {
      if (phase === 'done') return
      setPhase('slash')

      const THREE = await import('three')
      const gsapMod = await import('gsap')
      const gsap = gsapMod.default

      // Flash
      const flashObj = { intensity: 0 }
      gsap.to(flashObj, {
        intensity: 1, duration: 0.08, repeat: 3, yoyo: true,
        onUpdate: () => {
          if (renderer) renderer.toneMappingExposure = 1.5 + flashObj.intensity * 6
        }
      })

      // Sword slashes upward
      if (sword) {
        gsap.to(sword.position,  { y: 8,  duration: 0.5, ease: 'power3.in' })
        gsap.to(glowMesh?.position || {y:0}, { y: 8, duration: 0.5, ease: 'power3.in' })
      }
      if (particleSystem) {
        gsap.to(particleSystem.material.uniforms.uAssembly, { value: 0, duration: 0.4, ease: 'power2.in' })
        gsap.to(particleSystem.position, { y: 8, duration: 0.5, ease: 'power3.in' })
      }

      // Fade overlay
      gsap.to(mountRef.current, {
        opacity: 0, duration: 0.7, delay: 0.3, ease: 'power2.inOut',
        onComplete: () => {
          setPhase('done')
          setVisible(false)
          document.body.style.overflow = ''
        }
      })
    }

    // Event listeners for dismiss
    const onWheel = (e: WheelEvent) => { if (e.deltaY > 0 && phase !== 'done') dismiss() }
    const onKey   = (e: KeyboardEvent) => { if (['Space','Enter','ArrowDown'].includes(e.code)) dismiss() }
    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('keydown', onKey)
    // Also expose dismiss to button
    ;(window as any).__dismissExcalibur = dismiss

    init().then(animate)

    cleanupRef.current = () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      renderer?.dispose()
      mountRef.current?.removeChild(renderer?.domElement)
    }

    return () => cleanupRef.current?.()
  }, []) // eslint-disable-line

  if (!visible) return null

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] bg-[#03020a]"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Three.js canvas mount */}
        <div ref={mountRef} className="absolute inset-0" />

        {/* UI overlay */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-end pb-16 pointer-events-none">
          {/* Name reveal */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3.5, duration: 1, ease: [0.16,1,0.3,1] }}
          >
            <p className="font-mono text-[10px] tracking-[6px] text-[#4cc9f0]/60 mb-3">
              — THE BLADE IS DRAWN —
            </p>
            <h1 className="font-cinzel text-4xl md:text-6xl font-black tracking-widest gradient-gold">
              SHASHANK TRIPATHI
            </h1>
            <p className="font-mono text-[10px] tracking-[5px] text-[#9b5de5]/70 mt-3">
              POWER ELECTRONICS · DATA SCIENCE
            </p>
          </motion.div>

          {/* Scroll hint */}
          {hint && (
            <motion.button
              className="pointer-events-auto font-mono text-[9px] tracking-[5px] text-[#9b5de5]/50 
                         border border-[#9b5de5]/20 px-6 py-3 hover:border-[#9b5de5]/60 
                         hover:text-[#9b5de5]/80 transition-all duration-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.6, 0.3, 0.8, 0.5, 1] }}
              transition={{ duration: 1.5 }}
              onClick={() => (window as any).__dismissExcalibur?.()}
            >
              [ SCROLL DOWN TO ENTER ]
            </motion.button>
          )}
        </div>

        {/* Corner decorations */}
        <div className="absolute top-8 left-8 font-mono text-[9px] text-[#9b5de5]/30 tracking-widest">
          PORTFOLIO_v2.0
        </div>
        <div className="absolute top-8 right-8 font-mono text-[9px] text-[#4cc9f0]/30 tracking-widest">
          RGIPT + IIT MADRAS
        </div>
        <div className="absolute bottom-8 left-8 font-mono text-[8px] text-[#9b5de5]/20 tracking-widest">
          LOADING_COMPLETE
        </div>
        <div className="absolute bottom-8 right-8 font-mono text-[8px] text-[#4cc9f0]/20 tracking-widest">
          2025
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

/* ══ Helper: Build sword target positions ══ */
function buildSwordTargets(count: number): Float32Array {
  const arr = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const t = i / count
    const noise = (Math.random() - 0.5) * 0.04

    if (t < 0.6) {
      // Blade: tapers from -1.5 to 2.0 on Y
      const bT = t / 0.6
      const y  = bT * 3.5 - 1.5
      const width = (1 - bT) * 0.12 + 0.01
      arr[i*3]   = (Math.random() - 0.5) * width * 2 + noise
      arr[i*3+1] = y
      arr[i*3+2] = (Math.random() - 0.5) * 0.05
    } else if (t < 0.68) {
      // Crossguard
      const gT = (t - 0.6) / 0.08
      arr[i*3]   = (gT - 0.5) * 1.4 + noise
      arr[i*3+1] = -1.5 + (Math.random() - 0.5) * 0.15
      arr[i*3+2] = (Math.random() - 0.5) * 0.06
    } else if (t < 0.88) {
      // Grip
      const grT = (t - 0.68) / 0.2
      arr[i*3]   = (Math.random() - 0.5) * 0.08 + noise
      arr[i*3+1] = -1.5 - grT * 0.9
      arr[i*3+2] = (Math.random() - 0.5) * 0.04
    } else {
      // Pommel
      const angle = Math.random() * Math.PI * 2
      const r = Math.random() * 0.12
      arr[i*3]   = Math.cos(angle) * r + noise
      arr[i*3+1] = -2.55 + (Math.random() - 0.5) * 0.1
      arr[i*3+2] = Math.sin(angle) * r
    }
  }
  return arr
}

/* ══ Helper: Build solid sword mesh ══ */
function buildSwordMesh(THREE: any) {
  const group = new THREE.Group()

  // Blade
  const bladeGeo = new THREE.BufferGeometry()
  const bVerts = new Float32Array([
    // tip
     0,    2.0,  0,
    // upper blade
    -0.04, 1.5,  0,
     0.04, 1.5,  0,
    // mid blade
    -0.10, 0,    0,
     0.10, 0,    0,
    // base
    -0.11,-1.5,  0,
     0.11,-1.5,  0,
  ])
  const bIdx = new Uint16Array([
    0,1,2,  1,3,2,  2,3,4,  3,5,4,  4,5,6
  ])
  bladeGeo.setAttribute('position', new THREE.BufferAttribute(bVerts, 3))
  bladeGeo.setIndex(new THREE.BufferAttribute(bIdx, 1))
  bladeGeo.computeVertexNormals()

  const bladeMat = new THREE.MeshStandardMaterial({
    color: 0xd0e8ff,
    metalness: 1,
    roughness: 0.05,
    emissive: 0x4cc9f0,
    emissiveIntensity: 0.4,
  })
  group.add(new THREE.Mesh(bladeGeo, bladeMat))

  // Center fuller line (glow streak)
  const fullerGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, 1.9, 0.01),
    new THREE.Vector3(0, -1.4, 0.01),
  ])
  const fullerMat = new THREE.LineBasicMaterial({ color: 0xffffff, linewidth: 2 })
  group.add(new THREE.Line(fullerGeo, fullerMat))

  // Crossguard
  const cgGeo = new THREE.BoxGeometry(1.2, 0.12, 0.08)
  const cgMat = new THREE.MeshStandardMaterial({
    color: 0xc8a84b,
    metalness: 0.9,
    roughness: 0.1,
    emissive: 0xf0a500,
    emissiveIntensity: 0.3,
  })
  const cg = new THREE.Mesh(cgGeo, cgMat)
  cg.position.y = -1.5
  group.add(cg)

  // Grip
  const gripGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.9, 8)
  const gripMat = new THREE.MeshStandardMaterial({ color: 0x2a1000, metalness: 0.3, roughness: 0.8 })
  const grip = new THREE.Mesh(gripGeo, gripMat)
  grip.position.y = -2.0
  group.add(grip)

  // Pommel
  const pommelGeo = new THREE.SphereGeometry(0.12, 16, 16)
  const pommelMat = new THREE.MeshStandardMaterial({
    color: 0xc8a84b, metalness: 0.9, roughness: 0.1,
    emissive: 0xf0a500, emissiveIntensity: 0.5,
  })
  const pommel = new THREE.Mesh(pommelGeo, pommelMat)
  pommel.position.y = -2.55
  group.add(pommel)

  return group
}

/* ══ Helper: glow mesh overlay ══ */
function buildGlowMesh(THREE: any) {
  const group = new THREE.Group()

  const glowMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }
    `,
    fragmentShader: `
      varying vec2 vUv;
      void main() {
        float d = abs(vUv.x - 0.5) * 2.0;
        float g = 1.0 - smoothstep(0.0, 1.0, d);
        float a = pow(g, 3.0) * 0.35;
        vec3 c = mix(vec3(0.3, 0.8, 1.0), vec3(0.6, 0.2, 1.0), vUv.y);
        gl_FragColor = vec4(c, a);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
  })

  const planeGeo = new THREE.PlaneGeometry(0.3, 3.6)
  group.add(new THREE.Mesh(planeGeo, glowMat))
  return group
}

/* ══ Helper: energy orbit ring ══ */
function buildEnergyRing(THREE: any, radius: number, tube: number, color: number) {
  const geo = new THREE.TorusGeometry(radius, tube, 8, 64)
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 2,
    metalness: 0.5,
    roughness: 0,
    transparent: true,
    opacity: 0.8,
  })
  return new THREE.Mesh(geo, mat)
}

/* ══ Helper: circle texture for particles ══ */
function makeCircleTexture(THREE: any) {
  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')!
  const grad = ctx.createRadialGradient(size/2, size/2, 0, size/2, size/2, size/2)
  grad.addColorStop(0,   'rgba(255,255,255,1)')
  grad.addColorStop(0.4, 'rgba(200,180,255,0.8)')
  grad.addColorStop(1,   'rgba(0,0,0,0)')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, size, size)
  return new THREE.CanvasTexture(canvas)
}
