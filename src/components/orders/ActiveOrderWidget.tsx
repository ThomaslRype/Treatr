import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getServiceIcon } from '../../lib/serviceIcons'
import { useOrder } from '../../context/OrderContext'

const STATUS_LABELS = {
  confirmed: 'Confirmed',
  preparing: 'Preparing',
  on_the_way: 'On the way',
  arrived: 'Arrived',
}

const STATUS_PROGRESS = {
  confirmed: 0.08,
  preparing: 0.35,
  on_the_way: 0.72,
  arrived: 1,
}

export function ActiveOrderWidget({ collapsed }: { collapsed: boolean }) {
  const { activeOrder } = useOrder()
  const navigate = useNavigate()
  const [eta, setEta] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!activeOrder) return
    const totalMs = activeOrder.etaMinutes * 60 * 1000
    const tick = () => {
      const elapsed = Date.now() - activeOrder.startedAt
      const pct = Math.min(elapsed / totalMs, 1)
      setProgress(pct)
      setEta(Math.max(0, Math.ceil((totalMs - elapsed) / 60000)))
    }
    tick()
    const id = setInterval(tick, 5000)
    return () => clearInterval(id)
  }, [activeOrder])

  if (!activeOrder) return null

  const Icon = getServiceIcon(activeOrder.serviceIcon)
  const statusProgress = STATUS_PROGRESS[activeOrder.status]
  const displayProgress = Math.max(progress, statusProgress)

  if (collapsed) {
    return (
      <motion.button
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={() => navigate('/orders')}
        className="relative w-9 h-9 rounded-xl flex items-center justify-center"
        style={{ background: 'rgba(45,212,191,0.12)', border: '1px solid rgba(45,212,191,0.22)' }}
        title={`${activeOrder.serviceName} — ${eta > 0 ? `~${eta} min` : 'Arrived'}`}
      >
        <Icon size={15} className="text-treatr-teal" strokeWidth={1.8} />
        <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-treatr-teal rounded-full animate-pulse" />
      </motion.button>
    )
  }

  return (
    <motion.button
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      onClick={() => navigate('/orders')}
      className="w-full rounded-xl p-3.5 text-left transition-all"
      style={{
        background: 'rgba(14,26,26,0.8)',
        border: '1px solid rgba(45,212,191,0.18)',
      }}
      onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(45,212,191,0.32)' }}
      onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(45,212,191,0.18)' }}
    >
      <div className="flex items-center gap-2.5 mb-2.5">
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(45,212,191,0.1)', border: '1px solid rgba(45,212,191,0.18)' }}
        >
          <Icon size={13} className="text-treatr-teal" strokeWidth={1.8} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-white/80 text-[12px] font-semibold truncate">{activeOrder.serviceName}</p>
          <p className="text-treatr-teal text-[10px] font-medium">{STATUS_LABELS[activeOrder.status]}</p>
        </div>
        <p className="text-white/40 text-[10px] flex-shrink-0">{eta > 0 ? `~${eta} min` : 'Now'}</p>
      </div>

      <div className="h-[2px] rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <motion.div
          className="h-full rounded-full bg-treatr-teal"
          initial={{ width: 0 }}
          animate={{ width: `${displayProgress * 100}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
    </motion.button>
  )
}
