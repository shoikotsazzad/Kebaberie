import { motion } from 'framer-motion'

export default function ReadyToGrill() {
  return (
    <section className="py-16 md:py-24 bg-brand-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <p className="text-brand-red text-xs font-bold tracking-[0.4em] uppercase">
              Made to Order
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase text-white leading-tight">
              Ready-to-Grill<br />
              <span className="text-brand-red">Kebabs</span>
            </h2>
            <div className="w-12 h-0.5 bg-brand-red" />
            <p className="text-brand-muted leading-relaxed">
              Skip the cook — we do all the prep so you just need to fire up the grill.
              Every box comes loaded with our house-made sauces and fresh pitas.
            </p>

            <ul className="space-y-3">
              {[
                'House Hummus',
                'Kebaberie Sauce',
                'Fresh Made Garlic Sauce',
                'Pita Bread',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-brand-muted text-sm">
                  <span className="w-2 h-2 rounded-full bg-brand-red shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="flex gap-4 flex-wrap">
              <motion.a
                href="#menu"
                whileHover={{ scale: 1.04, boxShadow: '0 0 24px rgba(200,16,46,0.4)' }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  // Switch to Family Packs tab handled by navigating to #menu
                }}
                className="px-8 py-3 bg-brand-red text-white font-bold tracking-widest uppercase text-sm rounded hover:bg-brand-glow transition-colors duration-200"
              >
                Order Kebabs
              </motion.a>
            </div>
          </motion.div>

          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative"
          >
            <div className="aspect-square rounded overflow-hidden border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=800&q=80"
                alt="Ready to grill kebabs"
                className="w-full h-full object-cover opacity-80"
              />
            </div>
            {/* Floating price tag */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
              className="absolute bottom-3 left-3 sm:-bottom-4 sm:-left-4 bg-brand-red text-white px-5 py-3 rounded"
            >
              <p className="font-display text-4xl leading-none">$49</p>
              <p className="text-white/70 text-xs mt-1">+ TAX · 12 KEBABS</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
