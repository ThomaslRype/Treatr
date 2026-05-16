import React from 'react'
import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import type { Experience } from '../../types'

const categoryChip: Record<string, { bg: string; text: string; border: string }> = {
  sport:    { bg: 'rgba(59,130,246,0.18)',  text: 'rgba(147,197,253,0.9)',  border: 'rgba(59,130,246,0.22)'  },
  extreme:  { bg: 'rgba(239,68,68,0.16)',   text: 'rgba(252,165,165,0.9)',  border: 'rgba(239,68,68,0.20)'   },
  gambling: { bg: 'rgba(168,85,247,0.16)',  text: 'rgba(216,180,254,0.9)',  border: 'rgba(168,85,247,0.20)'  },
  leisure:  { bg: 'rgba(45,212,191,0.14)',  text: 'rgba(94,234,212,0.9)',   border: 'rgba(45,212,191,0.18)'  },
}

interface ExperienceCardProps {
  experience: Experience
  onClick?: () => void
}

export function ExperienceCard({ experience, onClick }: ExperienceCardProps) {
  const chip = categoryChip[experience.category] ?? {
    bg: 'rgba(255,255,255,0.1)',
    text: 'rgba(255,255,255,0.7)',
    border: 'rgba(255,255,255,0.12)',
  }

  return (
    <motion.button
      whileHover={{ scale: 1.012 }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      className="relative w-full rounded-2xl overflow-hidden text-left group"
      style={{ height: 'clamp(220px, 35vw, 300px)' }}
    >
      <img
        src={experience.imageUrl}
        alt={experience.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        loading="lazy"
      />

      {/* Cinematic overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.28) 55%, rgba(0,0,0,0.08) 100%)',
        }}
      />

      {/* Top badges */}
      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
        <span
          className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-[5px] rounded-full backdrop-blur-sm"
          style={{ background: chip.bg, color: chip.text, border: `1px solid ${chip.border}` }}
        >
          {experience.category}
        </span>
        <div
          className="flex items-center gap-1 rounded-full px-2.5 py-[5px] backdrop-blur-sm"
          style={{ background: 'rgba(0,0,0,0.45)', border: '1px solid rgba(255,255,255,0.08)' }}
        >
          <MapPin size={9} className="text-white/65" />
          <span className="text-white/80 text-[10px] font-medium">{experience.location}</span>
        </div>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h3 className="font-sans text-[1.25rem] font-semibold text-white leading-tight mb-0.5" style={{ letterSpacing: '-0.02em' }}>
          {experience.name}
        </h3>
        <p className="text-white/52 text-[13px] font-light">{experience.subtitle}</p>
      </div>
    </motion.button>
  )
}
