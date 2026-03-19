import { motion } from 'framer-motion'
import { useSanityMenu } from '../hooks/useSanityMenu'

export default function Contact() {
  const { settings } = useSanityMenu()

  const infoBlocks = [
    {
      label: 'Address',
      lines: settings.address
        ? [settings.address]
        : ['Yorkville Village Food Court', '55 Avenue Road', 'Toronto, Ontario  M5R 3L2'],
      icon: '📍',
      link: 'https://maps.google.com/?q=55+Avenue+Road+Toronto+Ontario',
    },
    {
      label: 'Hours',
      lines: [
        settings.weekdayHours || settings.hours?.weekdays || 'Mon–Sat  10AM – 6PM',
        settings.sundayHours || settings.hours?.sunday || 'Sun  11AM – 5PM',
      ],
      icon: '🕐',
      note: 'COVID hours may apply',
    },
    {
      label: 'Catering',
      lines: [
        settings.cateringContact || 'Mustafa',
        settings.cateringEmail || 'gmkibria76@gmail.com',
        settings.phone || '647-786-7739',
      ],
      icon: '🍽️',
      link: `mailto:${settings.cateringEmail || 'gmkibria76@gmail.com'}`,
    },
    {
      label: 'Phone',
      lines: [settings.phone || '647-786-7739'],
      icon: '📞',
      link: `tel:${settings.phone || '6477867739'}`,
    },
  ]

  return (
    <footer id="contact" className="bg-[#080808] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 md:px-6 pt-14 md:pt-20 pb-8 md:pb-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-brand-red text-xs font-bold tracking-[0.4em] uppercase mb-4">
            Find Us
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl uppercase text-white leading-tight mb-6">
            Come Visit <span className="text-brand-red">Us</span>
          </h2>
          <div className="w-24 h-0.5 bg-brand-red mx-auto" />
        </motion.div>

        {/* Info grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {infoBlocks.map((block, i) => (
            <motion.div
              key={block.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-brand-surface border border-white/10 rounded p-6 hover:border-brand-red/40 transition-colors duration-300"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">{block.icon}</span>
                <span className="text-brand-red text-xs font-bold tracking-widest uppercase">
                  {block.label}
                </span>
              </div>
              <div className="space-y-1">
                {block.lines.map((line) => (
                  <p key={line} className="text-white text-sm">{line}</p>
                ))}
                {block.note && (
                  <p className="text-brand-muted text-xs mt-2 italic">{block.note}</p>
                )}
              </div>
              {block.link && (
                <a
                  href={block.link}
                  target={block.link.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="inline-block mt-4 text-brand-red text-xs font-bold tracking-widest uppercase hover:text-brand-glow transition-colors"
                >
                  {block.link.startsWith('mailto')
                    ? 'Send Email →'
                    : block.link.startsWith('tel')
                    ? 'Call Now →'
                    : 'Get Directions →'}
                </a>
              )}
            </motion.div>
          ))}
        </div>

        {/* Map embed placeholder */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full h-64 rounded overflow-hidden border border-white/10 mb-16 bg-brand-surface flex items-center justify-center"
        >
          <a
            href="https://maps.google.com/?q=55+Avenue+Road+Toronto+Ontario"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-3 text-brand-muted hover:text-white transition-colors"
          >
            <span className="text-4xl">📍</span>
            <span className="font-bold text-sm tracking-widest uppercase">
              55 Avenue Road, Yorkville Village, Toronto
            </span>
            <span className="text-brand-red text-xs tracking-widest uppercase font-bold">
              Open in Google Maps →
            </span>
          </a>
        </motion.div>

        {/* Footer bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <span className="font-display text-xl tracking-widest text-white uppercase">
            Kebab<span className="text-brand-red">erie</span>
          </span>

          {/* Social */}
          <a
            href={settings.facebookUrl || 'https://facebook.com'}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-muted hover:text-white transition-colors text-sm font-bold tracking-widest uppercase"
          >
            Facebook
          </a>

          {/* Copyright */}
          <p className="text-brand-muted text-xs">
            © 2020 Kebaberie Mideast Kitchen
          </p>
        </div>
      </div>
    </footer>
  )
}
