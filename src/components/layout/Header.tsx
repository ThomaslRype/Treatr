import React from 'react'
import { MapPin, ShoppingBag } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useAuth } from '../../hooks/useAuth'

interface HeaderProps {
  showCart?: boolean
}

export function Header({ showCart = true }: HeaderProps) {
  const { t } = useTranslation()
  const { user } = useAuth()
  const location = user?.location || t('location')

  return (
    <div className="flex items-center justify-between px-5 py-3.5">
      <button className="flex items-center gap-1.5 group">
        <MapPin size={12} className="text-treatr-warm flex-shrink-0" fill="currentColor" strokeWidth={0} />
        <span className="text-[13px] font-semibold text-white/75 group-hover:text-white transition-colors tracking-tight">
          {location}
        </span>
        <svg className="w-2.5 h-2.5 text-white/18 mt-px" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {showCart && (
        <button className="relative p-2 rounded-xl hover:bg-white/[0.055] transition-colors">
          <ShoppingBag size={17} className="text-white/45" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-treatr-warm rounded-full" />
        </button>
      )}
    </div>
  )
}
