import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ServiceCard } from './ServiceCard'

interface ServiceItem {
  id: string
  nameKey: string
  icon: string
  price?: number
  currency?: string
}

interface CategorySectionProps {
  titleKey: string
  services: ServiceItem[]
  onServiceClick?: (serviceId: string) => void
}

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
}

export function CategorySection({ titleKey, services, onServiceClick }: CategorySectionProps) {
  const { t } = useTranslation()
  const title = t(titleKey) === titleKey ? titleKey : t(titleKey)

  return (
    <motion.section
      className="mb-10 px-5"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-40px' }}
      variants={containerVariants}
    >
      <motion.div
        variants={itemVariants}
        className="flex items-center gap-3 mb-4"
      >
        <span
          className="text-[10px] font-bold uppercase tracking-[0.2em] whitespace-nowrap flex-shrink-0"
          style={{ color: 'rgba(255,255,255,0.42)' }}
        >
          {title}
        </span>
        <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.08)' }} />
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2.5">
        {services.map((service) => (
          <motion.div key={service.id} variants={itemVariants}>
            <ServiceCard
              nameKey={service.nameKey}
              icon={service.icon}
              price={service.price}
              currency={service.currency}
              onClick={() => onServiceClick?.(service.id)}
            />
          </motion.div>
        ))}
      </div>
    </motion.section>
  )
}
