import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { getServiceIcon } from '../../lib/serviceIcons'
import type { Order } from '../../types'

interface OrderTrackerProps {
  order: Order
}

export function OrderTracker({ order }: OrderTrackerProps) {
  const { t } = useTranslation()
  const [minutesLeft, setMinutesLeft] = useState(order.estimated_arrival || 30)

  const Icon = getServiceIcon(order.service_type)
  const totalMinutes = order.estimated_arrival || 30
  const progress = Math.max(0, Math.min(1, 1 - minutesLeft / totalMinutes))

  useEffect(() => {
    const interval = setInterval(() => {
      setMinutesLeft((prev) => {
        if (prev <= 1) { clearInterval(interval); return 0 }
        return prev - 1
      })
    }, 60000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="rounded-xl p-5 mb-3" style={{ background: 'rgba(13,27,42,0.8)', border: '1px solid rgba(45,212,191,0.15)' }}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: 'rgba(45,212,191,0.1)', border: '1px solid rgba(45,212,191,0.18)' }}
          >
            <Icon size={20} className="text-treatr-teal" strokeWidth={1.5} />
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm">{order.service_name}</h4>
            <p className="text-white/40 text-xs mt-0.5">
              {order.quantity > 1 ? `${order.quantity}×` : ''} {order.service_name}
            </p>
          </div>
        </div>
        <span className="text-white font-bold text-base">€{order.total_price.toFixed(0)}</span>
      </div>

      <div className="h-[2px] rounded-full overflow-hidden mb-3" style={{ background: 'rgba(255,255,255,0.07)' }}>
        <motion.div
          className="h-full bg-treatr-teal rounded-full"
          initial={{ width: '5%' }}
          animate={{ width: `${Math.max(5, progress * 100)}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>

      <p className="text-white/45 text-xs">
        {t('willArriveIn')}{' '}
        <span className="text-treatr-teal font-semibold">{minutesLeft} {t('minutes')}</span>
      </p>
    </div>
  )
}
