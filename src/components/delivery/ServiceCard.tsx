import React from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { getServiceIcon } from '../../lib/serviceIcons'

interface ServiceCardProps {
  nameKey: string
  icon: string
  price?: number
  currency?: string
  onClick?: () => void
}

export function ServiceCard({ nameKey, icon, price, currency = '€', onClick }: ServiceCardProps) {
  const { t } = useTranslation()
  const Icon = getServiceIcon(icon)

  return (
    <motion.button
      whileHover={{
        y: -3,
        transition: { duration: 0.2, ease: 'easeOut' },
      }}
      whileTap={{ scale: 0.96 }}
      onClick={onClick}
      className="glass-card flex flex-col items-start p-4 rounded-xl w-full text-left group"
      style={{ cursor: 'pointer' }}
    >
      <motion.div
        className="w-9 h-9 rounded-lg flex items-center justify-center mb-3.5"
        style={{
          background: 'rgba(200,137,74,0.12)',
          border: '1px solid rgba(200,137,74,0.2)',
        }}
        whileHover={{ background: 'rgba(200,137,74,0.2)' }}
      >
        <Icon size={16} className="text-treatr-warm" strokeWidth={1.8} />
      </motion.div>
      <span className="text-[13px] font-semibold leading-tight mb-1" style={{ color: 'rgba(255,255,255,0.88)' }}>
        {t(nameKey)}
      </span>
      {price !== undefined && (
        <span className="text-[11px] font-light" style={{ color: 'rgba(255,255,255,0.42)' }}>
          From {currency}{price}
        </span>
      )}
    </motion.button>
  )
}
