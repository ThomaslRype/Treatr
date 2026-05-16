import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate, useLocation, useParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, MapPin, Users } from 'lucide-react'
import { ALL_EXPERIENCES } from './Experiences'
import type { Experience } from '../types'
import { Button } from '../components/ui/Button'

type PriceFilter = 'all' | 'low' | 'high'

export default function ExperienceDetail() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { state } = useLocation()
  const { id } = useParams()
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all')
  const [personCount, setPersonCount] = useState(2)

  const experience: Experience =
    state?.experience || ALL_EXPERIENCES.find((e) => e.id === id) || ALL_EXPERIENCES[0]

  const sortedItems = [...experience.items].sort((a, b) => {
    if (priceFilter === 'low') return a.priceFrom - b.priceFrom
    if (priceFilter === 'high') return b.priceFrom - a.priceFrom
    return 0
  })

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white min-h-dvh"
    >
      {/* Hero image */}
      <div className="relative" style={{ height: '42vh' }}>
        <img
          src={experience.imageUrl}
          alt={experience.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-12 left-4 w-10 h-10 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/50 transition-colors"
        >
          <ArrowLeft size={20} />
        </button>

        {/* Location badge */}
        <div className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-black/40 backdrop-blur-sm rounded-full px-3 py-1.5">
          <MapPin size={12} className="text-white/80" />
          <span className="text-white text-xs font-medium">{experience.location}</span>
        </div>
      </div>

      {/* Content card */}
      <div className="bg-white rounded-t-3xl -mt-4 relative z-10 px-5 pt-6 pb-8">
        {/* Title */}
        <h1 className="font-sans text-2xl font-semibold text-gray-900 mb-1" style={{ letterSpacing: '-0.02em' }}>
          {experience.name}
        </h1>
        <p className="text-gray-500 text-sm mb-6">{experience.subtitle}</p>

        {/* Filters */}
        <div className="flex items-center gap-2 mb-5 flex-wrap">
          {(['all', 'low', 'high'] as PriceFilter[]).map((f) => (
            <button
              key={f}
              onClick={() => setPriceFilter(f)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 capitalize ${
                priceFilter === f
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              {f === 'all' ? t('all') : f === 'low' ? 'Low price' : 'High price'}
            </button>
          ))}

          {/* Person count */}
          <div className="flex items-center gap-2 ml-auto bg-gray-100 rounded-full px-3 py-1.5">
            <button
              onClick={() => setPersonCount((p) => Math.max(1, p - 1))}
              className="text-gray-600 text-lg leading-none font-bold w-5 flex items-center justify-center"
            >
              −
            </button>
            <div className="flex items-center gap-1">
              <Users size={12} className="text-gray-500" />
              <span className="text-sm font-semibold text-gray-800">{personCount}</span>
            </div>
            <button
              onClick={() => setPersonCount((p) => p + 1)}
              className="text-gray-600 text-lg leading-none font-bold w-5 flex items-center justify-center"
            >
              +
            </button>
          </div>
        </div>

        {/* Items list */}
        <div className="flex flex-col gap-3">
          {sortedItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              className="flex items-center justify-between p-4 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900 text-sm">{item.name}</h4>
                <div className="flex items-center gap-2 mt-0.5">
                  <div className="flex items-center gap-1 text-gray-400 text-xs">
                    <Users size={10} />
                    <span>Up to {item.capacity}</span>
                  </div>
                  {item.description && (
                    <span className="text-gray-400 text-xs">· {item.description}</span>
                  )}
                </div>
                <p className="text-sm font-bold text-gray-900 mt-1">
                  From {item.currency}{(item.priceFrom * personCount).toLocaleString()}
                </p>
              </div>

              <Button
                variant="primary"
                size="sm"
                className="ml-3 bg-black text-white text-xs px-4 py-2 flex-shrink-0"
              >
                {t('explore')}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
