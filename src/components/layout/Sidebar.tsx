import React from 'react'
import { NavLink } from 'react-router-dom'
import { Truck, Compass, Star, Receipt, MessageCircle, ChevronLeft, ChevronRight, Gift, Sparkles, type LucideIcon } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '../../hooks/useAuth'
import { useSidebar } from '../../context/SidebarContext'
import { ActiveOrderWidget } from '../orders/ActiveOrderWidget'

interface NavItem {
  path: string
  icon: LucideIcon
  label: string
  badgeCount?: number
}

interface NavSection {
  label: string
  items: NavItem[]
}

const sections: NavSection[] = [
  {
    label: 'Overview',
    items: [
      { path: '/home', icon: Truck, label: 'Delivery' },
    ],
  },
  {
    label: 'Experiences',
    items: [
      { path: '/experiences', icon: Compass, label: 'Explore' },
      { path: '/vip', icon: Star, label: 'VIP' },
    ],
  },
  {
    label: 'Activity',
    items: [
      { path: '/orders', icon: Receipt, label: 'Orders', badgeCount: 1 },
      { path: '/assistant', icon: MessageCircle, label: 'Assistant' },
    ],
  },
]

const ACTIVE_PERK = {
  title: '2 hrs Free Massage',
  subtitle: 'Full body · At your location',
  expiry: 'Expires Apr 15, 2026',
}

export function Sidebar() {
  const { user } = useAuth()
  const { collapsed, setCollapsed } = useSidebar()

  const firstName = user?.email?.split('@')[0] ?? 'there'
  const displayName = firstName.charAt(0).toUpperCase() + firstName.slice(1)

  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 248 }}
      transition={{ type: 'spring', damping: 32, stiffness: 280 }}
      className="hidden md:flex flex-col fixed left-0 top-0 bottom-0 z-30 overflow-hidden"
      style={{ background: '#060606', borderRight: '1px solid rgba(255,255,255,0.07)' }}
    >
      {/* Logo + collapse toggle */}
      <div className="flex items-center justify-between px-4 pt-7 pb-5 flex-shrink-0">
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.12 }}
              className="font-sans text-[11px] font-light tracking-[0.36em] uppercase" style={{ color: 'rgba(255,255,255,0.75)' }}
            >
              Treatr
            </motion.span>
          )}
        </AnimatePresence>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={`w-6 h-6 rounded-md flex items-center justify-center transition-colors hover:bg-white/[0.06] flex-shrink-0 ${collapsed ? 'mx-auto' : ''}`}
        >
          {collapsed
            ? <ChevronRight size={11} className="text-white/30" />
            : <ChevronLeft size={11} className="text-white/30" />
          }
        </button>
      </div>

      {/* Welcome section */}
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }}
            className="px-4 pb-5 flex-shrink-0 overflow-hidden"
          >
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }} className="pt-4">
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] mb-1.5" style={{ color: 'rgba(255,255,255,0.35)' }}>
                Welcome back
              </p>
              <p className="font-sans text-[17px] font-semibold leading-snug" style={{ color: 'rgba(255,255,255,0.9)' }}>{displayName}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto scrollbar-hide py-2">
        {sections.map((section) => (
          <div key={section.label} className="mb-4">
            <AnimatePresence>
              {!collapsed && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.12 }}
                  className="text-[9px] font-bold uppercase tracking-[0.2em] px-4 mb-0.5" style={{ color: 'rgba(255,255,255,0.32)' }}
                >
                  {section.label}
                </motion.p>
              )}
            </AnimatePresence>

            {section.items.map(({ path, icon: Icon, label, badgeCount }) => (
              <NavLink key={path} to={path} className="block px-2 mb-px">
                {({ isActive }) => (
                  <div
                    className={`relative flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 ${collapsed ? 'justify-center' : ''}`}
                    style={{ color: isActive ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.48)' }}
                  >
                    {/* Active background */}
                    {isActive && (
                      <div className="absolute inset-0 rounded-lg" style={{ background: 'rgba(255,255,255,0.04)' }} />
                    )}

                    {/* Active left bar with warm glow */}
                    {isActive && (
                      <motion.div
                        layoutId="sidebar-indicator"
                        className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-4 bg-treatr-warm rounded-full"
                        style={{ boxShadow: '0 0 8px 1px rgba(200,137,74,0.55)' }}
                        transition={{ type: 'spring', damping: 28, stiffness: 280 }}
                      />
                    )}

                    <Icon
                      size={15}
                      strokeWidth={isActive ? 2.2 : 1.5}
                      className="flex-shrink-0 relative z-10"
                    />

                    <AnimatePresence>
                      {!collapsed && (
                        <motion.span
                          initial={{ opacity: 0, width: 0 }}
                          animate={{ opacity: 1, width: 'auto' }}
                          exit={{ opacity: 0, width: 0 }}
                          transition={{ duration: 0.12 }}
                          className="text-[13px] font-medium relative z-10 whitespace-nowrap overflow-hidden"
                        >
                          {label}
                        </motion.span>
                      )}
                    </AnimatePresence>

                    {badgeCount && !collapsed && (
                      <span className="ml-auto relative z-10 min-w-[16px] h-[16px] rounded-full text-[9px] font-bold flex items-center justify-center px-1"
                            style={{ background: 'rgba(200,137,74,0.15)', color: '#C8894A' }}>
                        {badgeCount}
                      </span>
                    )}
                    {badgeCount && collapsed && (
                      <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-treatr-warm rounded-full" />
                    )}
                  </div>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* Active order */}
      <div className={`flex-shrink-0 px-2 pb-2 ${collapsed ? 'flex justify-center' : ''}`}>
        <ActiveOrderWidget collapsed={collapsed} />
      </div>

      {/* Active perk */}
      <div
        className={`flex-shrink-0 p-2 ${collapsed ? 'flex justify-center' : ''}`}
        style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}
      >
        <AnimatePresence mode="wait">
          {collapsed ? (
            <motion.button
              key="collapsed-perk"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-9 h-9 rounded-xl glass-warm flex items-center justify-center"
              title={ACTIVE_PERK.title}
            >
              <Gift size={14} className="text-treatr-warm" />
            </motion.button>
          ) : (
            <motion.div
              key="expanded-perk"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.18 }}
              className="w-full rounded-xl p-3.5 relative overflow-hidden"
              style={{ background: '#050505', border: '1px solid rgba(200,137,74,0.16)' }}
            >
              {/* Warm glow */}
              <div
                className="absolute top-0 right-0 pointer-events-none"
                style={{
                  width: 100,
                  height: 100,
                  background: 'radial-gradient(circle, rgba(200,137,74,0.12) 0%, transparent 70%)',
                  filter: 'blur(20px)',
                  transform: 'translate(30%, -30%)',
                }}
              />

              <div className="flex items-center gap-1.5 mb-2 relative z-10">
                <Sparkles size={10} className="text-treatr-warm" />
                <span className="text-treatr-warm text-[9px] font-bold uppercase tracking-[0.16em]">Active Perk</span>
              </div>
              <p className="text-white font-sans font-medium text-[15px] leading-snug mb-0.5 relative z-10">
                {ACTIVE_PERK.title}
              </p>
              <p className="text-white/30 text-[11px] mb-3 relative z-10">{ACTIVE_PERK.subtitle}</p>
              <div
                className="pt-2.5 flex items-center justify-between relative z-10"
                style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
              >
                <span className="text-white/22 text-[10px]">{ACTIVE_PERK.expiry}</span>
                <button className="text-[11px] font-semibold text-treatr-warm hover:text-white transition-colors">
                  Claim →
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
  )
}
