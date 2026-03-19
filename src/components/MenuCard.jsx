import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function MenuCard({ item, index }) {
  const cardRef = useRef(null)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -16
    setTilt({ x, y })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 })
    setHovered(false)
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(600px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
        transition: hovered ? 'transform 0.1s ease' : 'transform 0.4s ease',
        boxShadow: hovered ? '0 0 30px rgba(200,16,46,0.25)' : 'none',
      }}
      className="bg-brand-surface border border-white/10 rounded overflow-hidden hover:border-brand-red/50 transition-colors duration-300 cursor-pointer"
    >
      <div className="p-5 flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <h4 className="font-bold text-white text-sm leading-tight">{item.name}</h4>
          <div className="flex flex-col items-end gap-1 shrink-0">
            <span className="text-brand-red font-bold text-base">${item.price.toFixed(2)}</span>
            {item.isVegetarian && (
              <span className="text-xs text-green-400 border border-green-400/40 px-2 py-0.5 rounded-full">
                Vegetarian
              </span>
            )}
          </div>
        </div>
        <p className="text-brand-muted text-xs leading-relaxed">{item.description}</p>
        {item.includes && (
          <p className="text-brand-muted/60 text-xs italic">{item.includes}</p>
        )}
        {item.addOnPrice && (
          <p className="text-brand-muted/70 text-xs">
            + Add Assorted Sides — <span className="text-white">${item.addOnPrice.toFixed(2)}</span>
          </p>
        )}
        {item.variants && (
          <div className="flex gap-2 flex-wrap">
            {item.variants.map((v) => (
              <span
                key={v}
                className="text-xs text-brand-muted border border-white/10 px-2 py-0.5 rounded-full"
              >
                {v}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}
