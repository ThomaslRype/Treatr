import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Header } from '../components/layout/Header'
import { ExperienceCard } from '../components/experiences/ExperienceCard'
import type { Experience } from '../types'

const ALL_EXPERIENCES: Experience[] = [
  {
    id: 'yacht-sailing',
    name: 'Yacht Sailing',
    subtitle: 'Biggest yachts in Marbella',
    imageUrl: 'https://images.unsplash.com/photo-1540946485063-a40da27545f8?w=800&q=80',
    location: 'Puerto Banus',
    category: 'leisure',
    items: [
      { id: 'y1', name: 'Sunseeker 75', capacity: 12, priceFrom: 2500, currency: '€', description: 'Luxury motor yacht' },
      { id: 'y2', name: 'Azimut 62', capacity: 8, priceFrom: 1800, currency: '€', description: 'Sport yacht' },
      { id: 'y3', name: 'Ferretti 550', capacity: 10, priceFrom: 2100, currency: '€', description: 'Italian design' },
    ],
  },
  {
    id: 'skydiving',
    name: 'Skydiving',
    subtitle: 'Do you have the balls?',
    imageUrl: 'https://images.unsplash.com/photo-1601024445121-e5b82f020549?w=800&q=80',
    location: 'Malaga',
    category: 'extreme',
    items: [
      { id: 's1', name: 'Tandem Jump', capacity: 1, priceFrom: 250, currency: '€', description: 'With instructor' },
      { id: 's2', name: 'Group Package', capacity: 4, priceFrom: 900, currency: '€', description: 'Jump together' },
    ],
  },
  {
    id: 'private-racing',
    name: 'Private Racing',
    subtitle: 'Take control of the track',
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    location: 'Circuito Ascari',
    category: 'sport',
    items: [
      { id: 'r1', name: 'Ferrari 488', capacity: 1, priceFrom: 1200, currency: '€', description: 'Full day experience' },
      { id: 'r2', name: 'Lamborghini Huracan', capacity: 1, priceFrom: 1400, currency: '€', description: 'Full day experience' },
      { id: 'r3', name: 'Porsche GT3', capacity: 1, priceFrom: 900, currency: '€', description: 'Half day' },
    ],
  },
  {
    id: 'casino-night',
    name: 'Private Casino Night',
    subtitle: 'The thrill of the high-rollers table',
    imageUrl: 'https://images.unsplash.com/photo-1511193311914-0346f16efe90?w=800&q=80',
    location: 'Marbella',
    category: 'gambling',
    items: [
      { id: 'c1', name: 'VIP Table', capacity: 8, priceFrom: 5000, currency: '€', description: 'Private dealer' },
      { id: 'c2', name: 'Full Casino Night', capacity: 20, priceFrom: 15000, currency: '€', description: 'Full setup' },
    ],
  },
  {
    id: 'golf',
    name: 'Golf at Valderrama',
    subtitle: 'Play where the legends play',
    imageUrl: 'https://images.unsplash.com/photo-1587174486073-ae5e5cff23aa?w=800&q=80',
    location: 'Sotogrande',
    category: 'sport',
    items: [
      { id: 'g1', name: '18 Holes', capacity: 4, priceFrom: 350, currency: '€', description: 'Per person' },
      { id: 'g2', name: 'Private Lesson', capacity: 1, priceFrom: 200, currency: '€', description: 'With pro caddy' },
    ],
  },
]

type FilterType = 'all' | 'sport' | 'gambling' | 'extreme'

const filters: { key: FilterType; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'sport', label: 'Sport' },
  { key: 'gambling', label: 'Gambling' },
  { key: 'extreme', label: 'Extreme' },
]

export default function Experiences() {
  const navigate = useNavigate()
  const [filter, setFilter] = useState<FilterType>('all')

  const filtered =
    filter === 'all' ? ALL_EXPERIENCES : ALL_EXPERIENCES.filter((e) => e.category === filter)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-dvh" style={{ background: '#0c0c0c' }}
    >
      {/* Sticky header */}
      <div
        className="sticky top-0 z-20"
        style={{
          background: 'rgba(0,0,0,0.82)',
          backdropFilter: 'blur(22px)',
          WebkitBackdropFilter: 'blur(22px)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        <Header />

        {/* Filter pills */}
        <div className="px-5 pb-3.5 flex items-center gap-2 overflow-x-auto scrollbar-hide">
          {filters.map(({ key, label }) => (
            <motion.button
              key={key}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(key)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-[12px] font-semibold transition-all duration-200 ${
                filter === key
                  ? 'bg-white text-black'
                  : 'text-white/38 hover:text-white/65'
              }`}
              style={filter !== key ? { border: '1px solid rgba(255,255,255,0.09)' } : {}}
            >
              {label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Cards grid */}
      <div className="px-5 pt-5 pb-28 md:pb-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
        {filtered.map((exp, i) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.055, duration: 0.4, ease: 'easeOut' }}
          >
            <ExperienceCard
              experience={exp}
              onClick={() => navigate(`/experiences/${exp.id}`, { state: { experience: exp } })}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export { ALL_EXPERIENCES }
