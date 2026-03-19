import { motion } from 'framer-motion'

export default function OrderBanner() {
  return (
    <section className="py-20 bg-brand-black border-t border-b border-brand-red/20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8"
      >
        {/* Text */}
        <div className="text-center md:text-left">
          <p className="text-brand-red text-xs font-bold tracking-[0.4em] uppercase mb-2">
            Skip the Line
          </p>
          <h2 className="font-display text-4xl md:text-5xl uppercase text-white leading-tight">
            Order Directly<br />
            <span className="text-brand-red">from Ritual</span>
          </h2>
          <p className="text-brand-muted text-sm mt-3 max-w-sm">
            Fast, easy online ordering. No waiting — just great food ready for pickup.
          </p>
        </div>

        {/* Ritual CTA */}
        <div className="flex flex-col items-center gap-5">
          {/* Ritual logo placeholder */}
          <div className="bg-white rounded px-8 py-4 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#FF6B35] flex items-center justify-center">
              <span className="text-white font-black text-sm">R</span>
            </div>
            <span className="font-black text-[#1a1a1a] text-xl tracking-tight">ritual</span>
          </div>

          <motion.a
            href="https://ritual.co"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(200,16,46,0.5)' }}
            whileTap={{ scale: 0.97 }}
            className="px-10 py-4 bg-brand-red text-white font-bold tracking-widest uppercase text-sm rounded hover:bg-brand-glow transition-colors duration-200"
          >
            Order on Ritual
          </motion.a>
        </div>
      </motion.div>
    </section>
  )
}
