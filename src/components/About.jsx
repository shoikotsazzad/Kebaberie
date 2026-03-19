import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const pillars = [
  { icon: '🔥', label: 'Made Fresh Daily', detail: 'Never frozen. Ever.' },
  { icon: '🥩', label: 'Best Butcher Cuts', detail: 'Shipped fresh daily' },
  { icon: '🌿', label: 'Premium Spices', detail: 'Old-world recipes' },
  { icon: '👨‍🍳', label: 'From Scratch', detail: 'Every meal, on premises' },
]

function AnimatedPillar({ icon, label, detail, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className="flex flex-col items-center gap-2 p-6 border border-white/10 rounded bg-brand-surface hover:border-brand-red/50 transition-colors duration-300"
    >
      <span className="text-3xl">{icon}</span>
      <span className="font-bold text-white text-sm tracking-widest uppercase">{label}</span>
      <span className="text-brand-muted text-xs">{detail}</span>
    </motion.div>
  )
}

export default function About() {
  const headingRef = useRef(null)
  const headingInView = useInView(headingRef, { once: true, margin: '-80px' })
  const textRef = useRef(null)
  const textInView = useInView(textRef, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-16 md:py-28 bg-brand-black">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top label */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.2em' }}
          whileInView={{ opacity: 1, letterSpacing: '0.4em' }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-brand-red text-xs font-bold tracking-[0.4em] uppercase text-center mb-4"
        >
          Fresh Daily
        </motion.p>

        {/* Main heading */}
        <motion.h2
          ref={headingRef}
          initial={{ opacity: 0, y: 40 }}
          animate={headingInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl uppercase text-center text-white leading-none mb-6"
        >
          Family <span className="text-brand-red">Tradition</span>
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-24 h-0.5 bg-brand-red mx-auto mb-16"
        />

        {/* Two-column layout */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center mb-12 md:mb-20">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded overflow-hidden bg-brand-surface border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80"
                alt="Fresh kebab preparation"
                className="w-full h-full object-cover opacity-80"
              />
            </div>
            {/* Red accent corner — hidden on very small screens to avoid overflow */}
            <div className="hidden sm:block absolute -bottom-4 -right-4 w-24 h-24 border-r-2 border-b-2 border-brand-red rounded-br" />
            <div className="hidden sm:block absolute -top-4 -left-4 w-24 h-24 border-l-2 border-t-2 border-brand-red/40 rounded-tl" />
          </motion.div>

          {/* Text side */}
          <motion.div
            ref={textRef}
            initial={{ opacity: 0, x: 50 }}
            animate={textInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9 }}
            className="flex flex-col gap-6"
          >
            <h3 className="font-display text-3xl md:text-4xl uppercase text-white leading-tight">
              Generations Old<br />
              <span className="text-brand-red">Family Recipes</span>
            </h3>

            <div className="w-12 h-0.5 bg-brand-red" />

            <p className="text-brand-muted leading-relaxed">
              It's a long-standing family tradition that everything is always made super fresh.
              In keeping with those family traditions, every meal is prepared on premises every
              day — never made from frozen.
            </p>

            <p className="text-brand-muted leading-relaxed">
              We only use the best butcher cuts, shipped daily produce, and premium spices.
              Kebaberie brings generations-old family recipes into the mainstream for the world
              to enjoy.
            </p>

            <p className="text-brand-muted leading-relaxed">
              With a focus on from-scratch recipes, fresh quality ingredients, and old-world
              cooking methods, Kebaberie aims to reintroduce North America to the Middle East's
              greatest culinary hits.
            </p>

            <motion.a
              href="#menu"
              whileHover={{ scale: 1.04, boxShadow: '0 0 20px rgba(200,16,46,0.4)' }}
              whileTap={{ scale: 0.97 }}
              className="self-start px-8 py-3 bg-brand-red text-white font-bold tracking-widest uppercase text-sm rounded hover:bg-brand-glow transition-colors duration-200"
            >
              Takeout Menu
            </motion.a>
          </motion.div>
        </div>

        {/* Pillars grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {pillars.map((p, i) => (
            <AnimatedPillar key={p.label} {...p} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
