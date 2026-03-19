import { motion } from 'framer-motion'

export default function EventCatering() {
  return (
    <section id="catering" className="py-24 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="relative rounded overflow-hidden bg-gradient-to-br from-brand-red/90 to-[#7a0015]">
          {/* Background pattern */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `repeating-linear-gradient(
                45deg,
                transparent,
                transparent 10px,
                rgba(255,255,255,0.1) 10px,
                rgba(255,255,255,0.1) 11px
              )`,
            }}
          />

          <div className="relative z-10 grid md:grid-cols-2 gap-8 md:gap-12 items-center p-6 sm:p-10 md:p-16">
            {/* Text */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex flex-col gap-6"
            >
              <p className="text-white/60 text-xs font-bold tracking-[0.4em] uppercase">
                Event Catering
              </p>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase text-white leading-tight">
                We Cater<br />Big & Small
              </h2>
              <div className="w-12 h-0.5 bg-white/50" />
              <p className="text-white/80 leading-relaxed">
                Team lunch? Company training event? We can cater any event — big or small.
                You can order from our menu, or we can customize something just for you.
              </p>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.04, backgroundColor: '#0A0A0A' }}
                whileTap={{ scale: 0.97 }}
                className="self-start px-8 py-3 bg-white text-brand-red font-bold tracking-widest uppercase text-sm rounded transition-colors duration-200"
              >
                Catering Menu
              </motion.a>
            </motion.div>

            {/* Info cards */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="grid grid-cols-1 gap-4"
            >
              {[
                { icon: '🏢', title: 'Corporate Catering', desc: 'Team lunches, training events, client meetings' },
                { icon: '🎉', title: 'Private Events', desc: 'Birthdays, celebrations, family gatherings' },
                { icon: '🍽️', title: 'Custom Menus', desc: 'Tailored to your dietary needs and preferences' },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-start gap-4 bg-white/10 backdrop-blur rounded p-5"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <div>
                    <h4 className="font-bold text-white text-sm mb-1">{item.title}</h4>
                    <p className="text-white/60 text-xs">{item.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
