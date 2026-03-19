import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import MenuCard from './MenuCard'
import { useSanityMenu } from '../hooks/useSanityMenu'

const tabs = ['Takeout Menu', 'Family Packs', 'Catering']

function TakeoutTab({ menuSections }) {
  return (
    <div className="space-y-14">
      {menuSections.map((section) => (
        <div key={section.title}>
          <div className="flex items-center gap-4 mb-6">
            <h3 className="font-display text-2xl md:text-3xl uppercase text-white tracking-wider">
              {section.title}
            </h3>
            <div className="flex-1 h-px bg-white/10" />
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {section.items.map((item, i) => (
              <MenuCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function FamilyPacksTab({ familyPacksData }) {
  const pack = familyPacksData?.[0]
  const proteinChoices = pack?.proteinChoices || pack?.choices?.[0]?.options ||
    ['Chicken Kebab', 'Beef Kafta Kebab', 'Veggie Kebab', 'Mixed (4 of each)']
  const comesWith = pack?.comesWith || pack?.choices?.[1]?.options ||
    ['House Hummus', 'Kebaberie Sauce', 'Fresh Made Garlic Sauce', 'Pita Bread']

  return (
    <div className="max-w-3xl mx-auto">
      <p className="text-brand-muted text-center mb-10 text-sm tracking-wide">
        Fresh meals for 4 or more. Great for 6 people, 4 if you're really hungry.
      </p>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-brand-surface border border-brand-red/30 rounded overflow-hidden"
      >
        {/* Card header */}
        <div className="bg-brand-red px-6 md:px-8 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h3 className="font-display text-2xl md:text-3xl uppercase text-white tracking-wider">
              {pack?.name || 'Ready-to-Grill Kebabs'}
            </h3>
            <p className="text-white/70 text-sm mt-1">
              {pack?.quantity || '12 pieces'} · Great for {pack?.serves || '4–6 people'}
            </p>
          </div>
          <div className="sm:text-right">
            <span className="font-display text-5xl text-white">${pack?.price || 49}</span>
            <span className="text-white/70 text-sm block">+ TAX</span>
          </div>
        </div>

        <div className="p-5 md:p-8 grid md:grid-cols-2 gap-6 md:gap-8">
          <div>
            <h4 className="font-bold text-white text-xs tracking-widest uppercase mb-4">
              Choose Your Protein
            </h4>
            <ul className="space-y-2">
              {proteinChoices.map((opt) => (
                <li key={opt} className="flex items-center gap-3 text-brand-muted text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-red shrink-0" />
                  {opt}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white text-xs tracking-widest uppercase mb-4">
              Comes With
            </h4>
            <ul className="space-y-2">
              {comesWith.map((opt) => (
                <li key={opt} className="flex items-center gap-3 text-brand-muted text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-red shrink-0" />
                  {opt}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="px-5 md:px-8 pb-5 md:pb-8">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03, boxShadow: '0 0 24px rgba(200,16,46,0.5)' }}
            whileTap={{ scale: 0.97 }}
            className="block w-full text-center py-4 bg-brand-red text-white font-bold tracking-widest uppercase text-sm rounded hover:bg-brand-glow transition-colors duration-200"
          >
            Order Family Pack
          </motion.a>
        </div>
      </motion.div>
    </div>
  )
}

function CateringTab() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-2xl mx-auto text-center"
    >
      <p className="text-brand-muted text-xs tracking-[0.4em] uppercase mb-4">Event Catering</p>
      <h3 className="font-display text-4xl md:text-5xl uppercase text-white mb-6">
        We Cater <span className="text-brand-red">Any Event</span>
      </h3>
      <div className="w-12 h-0.5 bg-brand-red mx-auto mb-8" />
      <p className="text-brand-muted leading-relaxed mb-4">
        Team lunch? Company training event? We can cater any event — big or small.
        You can order from our menu. We can also customize something just for you.
      </p>
      <p className="text-brand-muted leading-relaxed mb-10">
        Reach out to Mustafa directly to discuss your catering needs.
      </p>

      <div className="grid sm:grid-cols-3 gap-4 mb-10">
        {[
          { label: 'Contact', value: 'Mustafa' },
          { label: 'Email', value: 'gmkibria76@gmail.com' },
          { label: 'Phone', value: '647-786-7739' },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-brand-surface border border-white/10 rounded p-5"
          >
            <p className="text-brand-red text-xs font-bold tracking-widest uppercase mb-2">{item.label}</p>
            <p className="text-white text-sm">{item.value}</p>
          </div>
        ))}
      </div>

      <motion.a
        href="#contact"
        whileHover={{ scale: 1.04 }}
        className="inline-block px-10 py-4 bg-brand-red text-white font-bold tracking-widest uppercase text-sm rounded hover:bg-brand-glow transition-colors duration-200"
      >
        Get in Touch
      </motion.a>
    </motion.div>
  )
}

export default function Menu() {
  const [activeTab, setActiveTab] = useState(0)
  const { menuSections, familyPacksData } = useSanityMenu()

  return (
    <section id="menu" className="py-24 md:py-32 bg-[#0D0D0D]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-brand-red text-xs font-bold tracking-[0.4em] uppercase text-center mb-4"
        >
          What We Serve
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-display text-4xl sm:text-5xl md:text-7xl uppercase text-white text-center leading-none mb-6"
        >
          The <span className="text-brand-red">Menu</span>
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="w-24 h-0.5 bg-brand-red mx-auto mb-12"
        />

        {/* Tabs */}
        <div className="flex justify-center mb-10 md:mb-14 overflow-x-auto px-1">
          <div className="flex border border-white/10 rounded overflow-hidden shrink-0">
            {tabs.map((tab, i) => (
              <button
                key={tab}
                onClick={() => setActiveTab(i)}
                className={`px-4 md:px-6 py-3 text-xs font-bold tracking-wider md:tracking-widest uppercase transition-colors duration-200 whitespace-nowrap ${
                  activeTab === i
                    ? 'bg-brand-red text-white'
                    : 'text-brand-muted hover:text-white hover:bg-white/5'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
          >
            {activeTab === 0 && <TakeoutTab menuSections={menuSections} />}
            {activeTab === 1 && <FamilyPacksTab familyPacksData={familyPacksData} />}
            {activeTab === 2 && <CateringTab />}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
