import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Header } from '../components/layout/Header'
import { CategorySection } from '../components/delivery/CategorySection'
import { CATEGORIES } from '../data/services'

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}

const heroVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.13, delayChildren: 0.1 },
  },
}

const heroLineVariants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Delivery() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const firstName = user?.email?.split('@')[0] ?? ''
  const nameSuffix = firstName ? `, ${firstName.charAt(0).toUpperCase() + firstName.slice(1)}` : ''

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="min-h-dvh" style={{ background: '#0c0c0c' }}
    >
      {/* Sticky top bar */}
      <div
        className="sticky top-0 z-20"
        style={{
          background: 'rgba(0,0,0,0.82)',
          backdropFilter: 'blur(22px)',
          WebkitBackdropFilter: 'blur(22px)',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        <Header />
      </div>

      {/* Hero */}
      <div className="relative px-5 pt-10 pb-12 overflow-hidden">
        <motion.div
          className="absolute pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          style={{
            width: 420,
            height: 260,
            background: 'radial-gradient(ellipse, rgba(200,137,74,0.15) 0%, transparent 70%)',
            filter: 'blur(55px)',
            top: -60,
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        />
        <motion.div
          className="relative z-10"
          variants={heroVariants}
          initial="hidden"
          animate="show"
        >
          <motion.p
            variants={heroLineVariants}
            className="text-[10px] font-medium uppercase tracking-[0.22em] mb-3"
            style={{ color: 'rgba(255,255,255,0.38)' }}
          >
            {getGreeting()}{nameSuffix}
          </motion.p>
          <motion.h1
            variants={heroLineVariants}
            className="font-sans font-black"
            style={{ fontSize: 'clamp(2.4rem, 9vw, 3.2rem)', lineHeight: 1.02, letterSpacing: '-0.035em' }}
          >
            <span className="text-white">What shall we</span>
            <br />
            <span style={{ color: 'rgba(255,255,255,0.4)' }}>arrange for you?</span>
          </motion.h1>
        </motion.div>
      </div>

      {/* Services */}
      <div className="pb-28 md:pb-10">
        {CATEGORIES.map((cat) => (
          <CategorySection
            key={cat.id}
            titleKey={cat.label}
            services={cat.services.map((s) => ({
              id: s.id,
              nameKey: s.name,
              icon: s.icon,
              price: s.options[0]?.price,
            }))}
            onServiceClick={(id) => navigate(`/service/${id}`)}
          />
        ))}
      </div>
    </motion.div>
  )
}
