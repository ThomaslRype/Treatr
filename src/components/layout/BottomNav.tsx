import React from 'react'
import { NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Truck, Compass, Star, Receipt, MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'

const navItems = [
  { path: '/home', icon: Truck, labelKey: 'navDelivery' },
  { path: '/experiences', icon: Compass, labelKey: 'navExperiences' },
  { path: '/vip', icon: Star, labelKey: 'navVIP' },
  { path: '/orders', icon: Receipt, labelKey: 'navOrders' },
  { path: '/assistant', icon: MessageCircle, labelKey: 'navAssistant' },
]

export function BottomNav() {
  const { t } = useTranslation()

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto z-30"
      style={{
        background: 'rgba(10,10,10,0.92)',
        backdropFilter: 'blur(28px)',
        WebkitBackdropFilter: 'blur(28px)',
        borderTop: '1px solid rgba(255,255,255,0.09)',
      }}
    >
      <div className="flex items-center justify-around px-1 pb-safe pt-2">
        {navItems.map(({ path, icon: Icon, labelKey }) => (
          <NavLink
            key={path}
            to={path}
            className="relative flex flex-col items-center gap-0.5 py-1.5 px-3"
          >
            {({ isActive }) => (
              <>
                <div className="relative mb-0.5">
                  {isActive && (
                    <motion.div
                      layoutId="bottom-nav-bg"
                      className="absolute rounded-lg"
                      style={{ inset: '-6px -8px', background: 'rgba(255,255,255,0.055)' }}
                      transition={{ type: 'spring', damping: 26, stiffness: 280 }}
                    />
                  )}
                  <Icon
                    size={19}
                    strokeWidth={isActive ? 2.1 : 1.5}
                    style={{ color: isActive ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.42)' }}
                    className="transition-colors relative z-10"
                  />
                  {isActive && (
                    <motion.div
                      layoutId="bottom-nav-dot"
                      className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-treatr-warm"
                      style={{ boxShadow: '0 0 5px 1px rgba(200,137,74,0.7)' }}
                    />
                  )}
                </div>
                <span
                  className="text-[9px] font-medium transition-colors"
                  style={{ color: isActive ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.38)' }}
                >
                  {t(labelKey)}
                </span>
                {labelKey === 'navOrders' && (
                  <span className="absolute top-1 right-1.5 w-1.5 h-1.5 bg-treatr-warm rounded-full" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
