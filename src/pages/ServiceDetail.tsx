import { useState, useMemo } from 'react'
import { useParams, useNavigate, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Clock, Star, Minus, Plus } from 'lucide-react'
import { useOrder } from '../context/OrderContext'
import { SERVICES } from '../data/services'
import { getServiceIcon } from '../lib/serviceIcons'
import type { DishItem } from '../data/services'

const TIME_SLOTS = [
  { id: 'now',     label: 'Now',        sub: 'Delivered ASAP' },
  { id: '1h',      label: 'In 1 hour',  sub: 'Scheduled' },
  { id: '2h',      label: 'In 2 hours', sub: 'Scheduled' },
  { id: 'tonight', label: 'Tonight',    sub: '19:00 – 23:00' },
]

function DishRow({ dish, qty, onAdd, onRemove }: {
  dish: DishItem; qty: number; onAdd: () => void; onRemove: () => void
}) {
  return (
    <div className="flex items-center justify-between py-3.5" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="flex-1 min-w-0 pr-4">
        <p className="text-[13px] font-medium leading-tight" style={{ color: 'rgba(255,255,255,0.78)' }}>{dish.name}</p>
        <p className="text-xs mt-0.5 leading-tight" style={{ color: 'rgba(255,255,255,0.3)' }}>{dish.description}</p>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <span className="text-[13px] font-medium w-10 text-right" style={{ color: 'rgba(255,255,255,0.4)' }}>€{dish.price}</span>
        {qty === 0 ? (
          <button
            onClick={onAdd}
            className="w-7 h-7 rounded-full flex items-center justify-center transition-all text-lg leading-none"
            style={{ border: '1px solid rgba(255,255,255,0.14)', color: 'rgba(255,255,255,0.45)' }}
          >+</button>
        ) : (
          <div className="flex items-center gap-2">
            <button onClick={onRemove} className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold transition-all" style={{ background: 'rgba(255,255,255,0.08)', color: '#fff' }}>−</button>
            <span className="text-white font-semibold text-sm w-3 text-center tabular-nums">{qty}</span>
            <button onClick={onAdd} className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold transition-all hover:opacity-90" style={{ background: '#fff', color: '#0c0c0c' }}>+</button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function ServiceDetail() {
  const { serviceId } = useParams<{ serviceId: string }>()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const service = serviceId ? SERVICES[serviceId] : null

  const optionParam = searchParams.get('option')
  const initialOption = service ? Math.max(0, service.options.findIndex(o => o.id === optionParam)) : 0

  const [selectedOption, setSelectedOption] = useState(initialOption)
  const [guests, setGuests] = useState(1)
  const [timeSlot, setTimeSlot] = useState('now')
  const [notes, setNotes] = useState('')
  const [dishQtys, setDishQtys] = useState<Record<string, number>>({})
  const { placeOrder } = useOrder()

  const dishTotal = useMemo(() =>
    Object.entries(dishQtys).reduce((sum, [id, qty]) => {
      const dish = service?.dishes?.find(d => d.id === id)
      return sum + (dish ? dish.price * qty : 0)
    }, 0)
  , [dishQtys, service])

  const dishCategories = useMemo(() => {
    if (!service?.dishes) return []
    return [...new Set(service.dishes.map(d => d.category))]
  }, [service])

  if (!service) return (
    <div className="min-h-dvh flex items-center justify-center" style={{ background: '#0c0c0c' }}>
      <p style={{ color: 'rgba(255,255,255,0.25)' }} className="text-sm">Service not found</p>
    </div>
  )

  const ServiceIcon = getServiceIcon(service.icon)
  const selected = service.options[selectedOption]
  const grandTotal = selected.price * guests + dishTotal
  const hasDishes = (service.dishes?.length ?? 0) > 0

  const OVERLAY = 'linear-gradient(to top, rgba(12,12,12,0.92) 0%, rgba(12,12,12,0.5) 45%, rgba(12,12,12,0.25) 100%)'
  const OVERLAY_RIGHT = 'linear-gradient(to right, rgba(12,12,12,0.6) 0%, rgba(12,12,12,0) 40%)'

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      className="min-h-dvh flex flex-col lg:flex-row"
      style={{ background: '#0c0c0c' }}
    >
      {/* ── LEFT: cinematic hero panel ── */}
      <div className="lg:w-[52%] lg:sticky lg:top-0 lg:h-screen relative overflow-hidden flex-shrink-0">
        {/* Hero image */}
        <img
          src={service.heroImage}
          alt={service.name}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Gradient overlays */}
        <div className="absolute inset-0" style={{ background: OVERLAY }} />
        <div className="hidden lg:block absolute inset-0" style={{ background: OVERLAY_RIGHT }} />

        {/* Mobile: constrain height */}
        <div className="lg:hidden" style={{ height: '42vh' }} />

        {/* Back button */}
        <div className="absolute top-7 left-6 z-20">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 transition-colors group"
            style={{ color: 'rgba(255,255,255,0.55)' }}
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
            <span className="text-xs font-medium tracking-wide">Back</span>
          </button>
        </div>

        {/* Service info — bottom of hero */}
        <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-10 z-10">
          {/* Icon */}
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center mb-5"
            style={{ background: 'rgba(200,137,74,0.16)', border: '1px solid rgba(200,137,74,0.28)' }}
          >
            <ServiceIcon size={18} className="text-treatr-warm" strokeWidth={1.8} />
          </div>

          {/* Name */}
          <h1
            className="font-sans font-black text-white mb-2"
            style={{ fontSize: 'clamp(2.6rem, 5.5vw, 4rem)', lineHeight: 1.0, letterSpacing: '-0.03em' }}
          >
            {service.name}
          </h1>
          <p className="text-[15px] font-light mb-5" style={{ color: 'rgba(255,255,255,0.52)' }}>
            {service.tagline}
          </p>

          {/* Rating + ETA */}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={11} fill={i < Math.floor(service.rating) ? 'currentColor' : 'none'} className="text-amber-400" />
              ))}
              <span className="text-xs ml-1.5" style={{ color: 'rgba(255,255,255,0.38)' }}>
                {service.rating} ({service.reviewCount})
              </span>
            </div>
            <span style={{ color: 'rgba(255,255,255,0.12)' }}>·</span>
            <div className="flex items-center gap-1.5" style={{ color: 'rgba(255,255,255,0.38)' }}>
              <Clock size={10} strokeWidth={1.8} />
              <span className="text-xs">{service.deliveryTime}</span>
            </div>
          </div>

          {/* Description */}
          <div className="w-10 h-px mb-5" style={{ background: 'rgba(255,255,255,0.14)' }} />
          <p className="text-[13px] leading-relaxed mb-5 max-w-md" style={{ color: 'rgba(255,255,255,0.48)' }}>
            {service.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {[...service.tags, 'Free cancellation'].map(tag => (
              <span
                key={tag}
                className="text-[11px] px-3 py-1 rounded-full"
                style={{ color: 'rgba(255,255,255,0.42)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── RIGHT: booking panel ── */}
      <div
        className="flex-1 px-6 lg:px-12 pt-8 lg:pt-14 pb-32 lg:pb-16 space-y-8 lg:overflow-y-auto"
        style={{ borderLeft: '1px solid rgba(255,255,255,0.06)' }}
      >

        {/* Price */}
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold mb-2.5" style={{ color: 'rgba(255,255,255,0.3)' }}>From</p>
          <div className="flex items-baseline gap-2.5">
            <span
              className="font-black text-white"
              style={{ fontSize: 'clamp(2.8rem, 5vw, 3.6rem)', lineHeight: 1, letterSpacing: '-0.04em' }}
            >
              €{selected.price}
            </span>
            <span className="text-sm" style={{ color: 'rgba(255,255,255,0.35)' }}>per person</span>
          </div>
        </div>

        {/* Options */}
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold mb-3" style={{ color: 'rgba(255,255,255,0.3)' }}>Select</p>
          <div className="flex flex-wrap gap-2">
            {service.options.map((opt, i) => {
              const isActive = selectedOption === i
              return (
                <motion.button
                  key={opt.id}
                  onClick={() => setSelectedOption(i)}
                  whileTap={{ scale: 0.97 }}
                  className="flex flex-col items-start px-4 py-3 rounded-xl transition-all duration-150 min-w-[100px]"
                  style={{
                    background: isActive ? '#ffffff' : 'rgba(255,255,255,0.04)',
                    border: isActive ? '1px solid #ffffff' : '1px solid rgba(255,255,255,0.1)',
                    color: isActive ? '#0c0c0c' : 'rgba(255,255,255,0.5)',
                  }}
                >
                  <span className="text-[13px] font-semibold">{opt.label}</span>
                  <span className="text-[11px] mt-0.5" style={{ color: isActive ? 'rgba(0,0,0,0.45)' : 'rgba(255,255,255,0.28)' }}>
                    {opt.description}
                  </span>
                </motion.button>
              )
            })}
          </div>
        </div>

        {/* Guests */}
        <div
          className="flex items-center justify-between py-5"
          style={{ borderTop: '1px solid rgba(255,255,255,0.07)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}
        >
          <div>
            <p className="text-[13px] font-medium" style={{ color: 'rgba(255,255,255,0.7)' }}>Guests</p>
            <p className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.28)' }}>
              €{selected.price} × {guests}{dishTotal > 0 ? ` + €${dishTotal} extras` : ''}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setGuests(g => Math.max(1, g - 1))}
              className="w-8 h-8 rounded-full flex items-center justify-center transition-all"
              style={{
                border: guests <= 1 ? '1px solid rgba(255,255,255,0.07)' : '1px solid rgba(255,255,255,0.15)',
                color: guests <= 1 ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.55)',
                cursor: guests <= 1 ? 'not-allowed' : 'pointer',
              }}
            >
              <Minus size={12} />
            </button>
            <span className="text-white font-semibold w-5 text-center tabular-nums">{guests}</span>
            <button
              onClick={() => setGuests(g => Math.min(20, g + 1))}
              className="w-8 h-8 rounded-full flex items-center justify-center transition-all"
              style={{ border: '1px solid rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.55)' }}
            >
              <Plus size={12} />
            </button>
          </div>
        </div>

        {/* Dish browser */}
        {hasDishes && (
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] font-bold mb-4" style={{ color: 'rgba(255,255,255,0.3)' }}>
              Add items <span className="normal-case tracking-normal ml-1" style={{ color: 'rgba(255,255,255,0.18)' }}>— optional</span>
            </p>
            {dishCategories.map(cat => (
              <div key={cat} className="mb-5">
                <p className="text-[10px] uppercase tracking-[0.14em] font-medium mb-1" style={{ color: 'rgba(255,255,255,0.22)' }}>{cat}</p>
                {service.dishes!.filter(d => d.category === cat).map(dish => (
                  <DishRow
                    key={dish.id}
                    dish={dish}
                    qty={dishQtys[dish.id] ?? 0}
                    onAdd={() => setDishQtys(q => ({ ...q, [dish.id]: (q[dish.id] ?? 0) + 1 }))}
                    onRemove={() => setDishQtys(q => ({ ...q, [dish.id]: Math.max(0, (q[dish.id] ?? 0) - 1) }))}
                  />
                ))}
              </div>
            ))}
          </div>
        )}

        {/* When */}
        {service.schedulable && (
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] font-bold mb-3" style={{ color: 'rgba(255,255,255,0.3)' }}>When</p>
            <div className="grid grid-cols-2 gap-2">
              {TIME_SLOTS.map(slot => {
                const isActive = timeSlot === slot.id
                return (
                  <button
                    key={slot.id}
                    onClick={() => setTimeSlot(slot.id)}
                    className="flex flex-col items-start px-4 py-3 rounded-xl text-left transition-all duration-150"
                    style={{
                      background: isActive ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.025)',
                      border: isActive ? '1px solid rgba(255,255,255,0.22)' : '1px solid rgba(255,255,255,0.07)',
                    }}
                  >
                    <span className="text-[13px] font-medium" style={{ color: isActive ? '#fff' : 'rgba(255,255,255,0.45)' }}>
                      {slot.label}
                    </span>
                    <span className="text-[10px] mt-0.5" style={{ color: 'rgba(255,255,255,0.22)' }}>{slot.sub}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Special requests */}
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] font-bold mb-2" style={{ color: 'rgba(255,255,255,0.3)' }}>Special requests</p>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            placeholder="Allergies, preferences, or anything else…"
            rows={3}
            className="w-full rounded-xl px-4 py-3 text-[13px] resize-none outline-none transition-colors"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: 'rgba(255,255,255,0.65)',
            }}
            onFocus={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.18)' }}
            onBlur={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)' }}
          />
        </div>

        {/* CTA */}
        <div>
          <motion.button
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              placeOrder({
                serviceId: serviceId!,
                serviceName: service.name,
                serviceIcon: service.icon,
                optionLabel: selected.label,
                guests,
                total: grandTotal,
                status: 'confirmed',
                etaMinutes: parseInt(service.deliveryTime) || 30,
              })
              navigate('/orders')
            }}
            className="w-full font-black text-[13px] py-4 rounded-xl transition-colors tracking-wide"
            style={{ background: '#ffffff', color: '#0c0c0c', letterSpacing: '0.03em' }}
          >
            Book Now — €{grandTotal}
          </motion.button>
          <p className="text-center text-[11px] mt-3" style={{ color: 'rgba(255,255,255,0.2)' }}>
            Free cancellation up to 2 hours before
          </p>
        </div>
      </div>
    </motion.div>
  )
}
