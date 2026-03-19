import { useRef, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import { motion } from 'framer-motion'
import * as random from 'maath/random/dist/maath-random.esm'

function EmberParticles() {
  const ref = useRef()
  const sphere = random.inSphere(new Float32Array(3000), { radius: 2.5 })

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 18
      ref.current.rotation.y -= delta / 22
    }
  })

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#FF2244"
          size={0.006}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.7}
        />
      </Points>
    </group>
  )
}

function StarField() {
  const ref = useRef()
  const stars = random.inSphere(new Float32Array(6000), { radius: 4 })

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 40
      ref.current.rotation.y -= delta / 50
    }
  })

  return (
    <Points ref={ref} positions={stars} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#ffffff"
        size={0.003}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.35}
      />
    </Points>
  )
}

function WebGLFallback() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-brand-black via-[#1a0008] to-brand-black" />
  )
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-brand-black"
    >
      {/* Banner photo background — desktop only */}
      <div className="absolute inset-0 hidden md:block">
        <img
          src="/banner.avif"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-black/65" />
      </div>

      {/* 3D Canvas on top of photo */}
      <div className="absolute inset-0">
        <Suspense fallback={null}>
          <Canvas camera={{ position: [0, 0, 1] }} dpr={[1, 2]}>
            <EmberParticles />
            <StarField />
          </Canvas>
        </Suspense>
      </div>

      {/* Red glow at center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-brand-red/10 blur-[120px] pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 text-center px-5 max-w-4xl mx-auto pt-20 md:pt-0">
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.5em' }}
          animate={{ opacity: 1, letterSpacing: '0.3em' }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-brand-red text-xs font-bold tracking-[0.3em] md:tracking-[0.4em] uppercase mb-4 md:mb-6"
        >
          Yorkville Village · Toronto
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="font-display text-[3.5rem] sm:text-7xl md:text-8xl lg:text-[10rem] uppercase leading-none tracking-tight text-white text-glow-red mb-3 md:mb-4"
        >
          Kebab<span className="text-brand-red">erie</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.65 }}
          className="text-brand-muted text-sm md:text-xl font-semibold tracking-[0.15em] md:tracking-[0.2em] uppercase mb-3"
        >
          Authentic Middle Eastern Kitchen
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="w-16 md:w-24 h-0.5 bg-brand-red mx-auto mb-5 md:mb-8"
        />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-brand-muted text-sm md:text-base mb-8 md:mb-12 max-w-sm md:max-w-md mx-auto leading-relaxed"
        >
          Made fresh. Every day. From scratch.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center"
        >
          <motion.a
            href="#menu"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(200,16,46,0.5)' }}
            whileTap={{ scale: 0.97 }}
            className="px-8 md:px-10 py-3.5 md:py-4 bg-brand-red text-white font-bold tracking-widest uppercase text-sm rounded hover:bg-brand-glow transition-colors duration-200"
          >
            View The Menu
          </motion.a>
          <motion.a
            href="#menu"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 md:px-10 py-3.5 md:py-4 border border-white/30 text-white font-bold tracking-widest uppercase text-sm rounded hover:border-brand-red hover:text-brand-red transition-colors duration-200"
          >
            Family Packs
          </motion.a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-brand-muted text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-brand-red to-transparent"
        />
      </motion.div>
    </section>
  )
}
