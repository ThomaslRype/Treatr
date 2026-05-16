import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Clock, Package, X } from 'lucide-react'
import { useOrder } from '../context/OrderContext'
import { getServiceIcon } from '../lib/serviceIcons'
import { DeliveryMap, type LatLng } from '../components/orders/DeliveryMap'

const USER_LOCATION: LatLng = { lat: 36.5095, lng: -4.8830 }

const SERVICE_ORIGINS: Record<string, LatLng> = {
  massage:     { lat: 36.4920, lng: -4.8650 },
  beauty:      { lat: 36.5180, lng: -4.9020 },
  privateChef: { lat: 36.4980, lng: -4.8540 },
  alcohol:     { lat: 36.5220, lng: -4.8750 },
  snacks:      { lat: 36.5010, lng: -4.9100 },
  food:        { lat: 36.5150, lng: -4.8480 },
  taxi:        { lat: 36.4890, lng: -4.8900 },
  chauffeur:   { lat: 36.5260, lng: -4.8620 },
  golf:        { lat: 36.4780, lng: -4.8390 },
  yacht:       { lat: 36.4850, lng: -4.9020 },
}

async function fetchRoute(from: LatLng, to: LatLng): Promise<LatLng[]> {
  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson`
    const res = await fetch(url)
    const data = await res.json()
    return (data.routes[0].geometry.coordinates as [number, number][]).map(([lng, lat]) => ({ lat, lng }))
  } catch {
    return []
  }
}

const STATUSES = [
  { key: 'confirmed',  label: 'Confirmed' },
  { key: 'preparing',  label: 'Preparing' },
  { key: 'on_the_way', label: 'On the way' },
  { key: 'arrived',    label: 'Arrived' },
] as const

type StatusKey = typeof STATUSES[number]['key']

const PAST = [
  { id: 'p1', iconName: 'chef-hat', name: 'Private Chef Dinner',   date: '17 Mar 2026', total: 399  },
  { id: 'p2', iconName: 'anchor',   name: 'Sunseeker 75 Yacht',    date: '12 Mar 2026', total: 2500 },
  { id: 'p3', iconName: 'wine',     name: 'Premium Bottle Service', date: '5 Mar 2026',  total: 680  },
]

export default function Orders() {
  const { activeOrder, clearOrder } = useOrder()
  const [deliveryPos, setDeliveryPos] = useState<LatLng>(USER_LOCATION)
  const [route, setRoute] = useState<LatLng[]>([])
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState<StatusKey>('confirmed')
  const [eta, setEta] = useState(0)

  useEffect(() => {
    if (!activeOrder) return
    const origin = SERVICE_ORIGINS[activeOrder.serviceId] ?? SERVICE_ORIGINS.massage
    setDeliveryPos(origin)
    setEta(activeOrder.etaMinutes)
    setStatus('confirmed')
    setProgress(0)
    setRoute([])
    fetchRoute(origin, USER_LOCATION).then(setRoute)

    const totalMs = activeOrder.etaMinutes * 60 * 1000
    const startTime = Date.now()

    const tick = () => {
      const elapsed = Date.now() - startTime
      const t = Math.min(elapsed / totalMs, 1)
      setProgress(t)
      setRoute((currentRoute) => {
        if (currentRoute.length > 1) {
          const idx = Math.min(Math.floor(t * (currentRoute.length - 1)), currentRoute.length - 2)
          const localT = t * (currentRoute.length - 1) - idx
          setDeliveryPos({
            lat: currentRoute[idx].lat + (currentRoute[idx + 1].lat - currentRoute[idx].lat) * localT,
            lng: currentRoute[idx].lng + (currentRoute[idx + 1].lng - currentRoute[idx].lng) * localT,
          })
        }
        return currentRoute
      })
      setEta(Math.max(0, Math.ceil((totalMs - elapsed) / 60000)))
      if (t < 0.15)      setStatus('confirmed')
      else if (t < 0.40) setStatus('preparing')
      else if (t < 0.95) setStatus('on_the_way')
      else               setStatus('arrived')
    }

    tick()
    const id = setInterval(tick, 3000)
    return () => clearInterval(id)
  }, [activeOrder])

  const currentStep = STATUSES.findIndex((s) => s.key === status)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-dvh" style={{ background: '#0c0c0c' }}
    >
      <AnimatePresence>
        {activeOrder && (() => {
          const ActiveIcon = getServiceIcon(activeOrder.serviceIcon)
          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="h-[48vh] md:h-[52vh] w-full relative">
                <DeliveryMap userPos={USER_LOCATION} deliveryPos={deliveryPos} route={route} zoom={14} />
                <button
                  onClick={clearOrder}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center z-20 transition-colors"
                  style={{ background: 'rgba(0,0,0,0.55)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}
                >
                  <X size={13} className="text-white/50" />
                </button>
              </div>

              <div className="px-5 md:px-8 pt-5 pb-6">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: 'rgba(45,212,191,0.1)', border: '1px solid rgba(45,212,191,0.18)' }}
                    >
                      <ActiveIcon size={16} className="text-treatr-teal" strokeWidth={1.8} />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-[13px]">{activeOrder.serviceName}</p>
                      <p className="text-white/30 text-xs">{activeOrder.optionLabel} · {activeOrder.guests} {activeOrder.guests === 1 ? 'guest' : 'guests'}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-white font-bold text-[13px]">€{activeOrder.total}</p>
                    {status !== 'arrived' && eta > 0 ? (
                      <div className="flex items-center gap-1 justify-end mt-0.5">
                        <Clock size={10} className="text-treatr-teal" />
                        <span className="text-treatr-teal text-xs">~{eta} min</span>
                      </div>
                    ) : status === 'arrived' ? (
                      <p className="text-green-400 text-xs">Arrived</p>
                    ) : null}
                  </div>
                </div>

                <div className="h-[2px] rounded-full overflow-hidden mb-5" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <motion.div
                    className="h-full rounded-full bg-treatr-teal"
                    animate={{ width: `${progress * 100}%` }}
                    transition={{ duration: 2, ease: 'easeOut' }}
                  />
                </div>

                <div className="relative flex items-start justify-between">
                  <div className="absolute top-[5px] left-[6px] right-[6px] h-px" style={{ background: 'rgba(255,255,255,0.07)' }} />
                  <div
                    className="absolute top-[5px] left-[6px] h-px bg-treatr-teal/40 transition-all duration-700"
                    style={{ width: `${Math.min((currentStep / (STATUSES.length - 1)) * 100, 100)}%` }}
                  />
                  {STATUSES.map((s, i) => {
                    const done = i <= currentStep
                    const active = i === currentStep
                    return (
                      <div key={s.key} className="flex flex-col items-center gap-1.5 z-10 flex-1">
                        <div className={`w-3 h-3 rounded-full border transition-all duration-500 ${
                          active ? 'border-treatr-teal bg-treatr-teal scale-110' :
                          done   ? 'border-treatr-teal/40 bg-treatr-teal/35' :
                                   'border-white/10 bg-black'
                        }`} />
                        <p className={`text-[9px] text-center leading-tight transition-colors ${
                          active ? 'text-treatr-teal' : done ? 'text-white/30' : 'text-white/12'
                        }`}>
                          {s.label}
                        </p>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="h-px mx-5 mb-5" style={{ background: 'rgba(255,255,255,0.05)' }} />
            </motion.div>
          )
        })()}
      </AnimatePresence>

      {/* Past orders */}
      <div className="px-5 md:px-8 pb-28 md:pb-10">
        <h2 className="font-sans font-bold text-white/60 text-base mb-4 tracking-tight">
          {activeOrder ? 'Previous orders' : 'Orders'}
        </h2>

        {!activeOrder && (
          <div className="flex flex-col items-center py-12 text-center mb-4">
            <Package size={24} className="text-white/10 mb-3" strokeWidth={1.5} />
            <p className="text-white/18 text-[13px]">No active orders</p>
            <p className="text-white/10 text-xs mt-1">Book a service to get started</p>
          </div>
        )}

        <div className="flex flex-col gap-2">
          {PAST.map((order) => {
            const Icon = getServiceIcon(order.iconName)
            return (
              <div
                key={order.id}
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}
                >
                  <Icon size={15} className="text-white/40" strokeWidth={1.7} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white/60 text-[13px] font-medium truncate">{order.name}</p>
                  <p className="text-white/20 text-[11px] mt-0.5">{order.date}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-white/50 text-[13px] font-semibold">€{order.total}</p>
                  <div className="flex items-center gap-1 justify-end mt-0.5">
                    <CheckCircle2 size={9} className="text-green-500/40" />
                    <span className="text-green-500/40 text-[10px]">Completed</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </motion.div>
  )
}
