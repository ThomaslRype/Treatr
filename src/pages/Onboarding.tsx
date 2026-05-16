import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { InviteSheet } from '../components/onboarding/InviteSheet'

const slides = [
  { titleKey: 'slide1Title', subtitleKey: 'slide1Subtitle' },
  { titleKey: 'slide2Title', subtitleKey: 'slide2Subtitle' },
  { titleKey: 'slide3Title', subtitleKey: 'slide3Subtitle' },
]

export default function Onboarding() {
  const { t } = useTranslation()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const [dragStartX, setDragStartX] = useState(0)

  const goNext = () => { if (currentSlide < slides.length - 1) setCurrentSlide(s => s + 1) }
  const goPrev = () => { if (currentSlide > 0) setCurrentSlide(s => s - 1) }

  const handleTouchStart = (e: React.TouchEvent) => setDragStartX(e.touches[0].clientX)
  const handleTouchEnd = (e: React.TouchEvent) => {
    const delta = dragStartX - e.changedTouches[0].clientX
    if (Math.abs(delta) > 50) delta > 0 ? goNext() : goPrev()
  }

  const slide = slides[currentSlide]

  return (
    <div
      className="relative min-h-dvh overflow-hidden flex flex-col" style={{ background: '#0c0c0c' }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Floating ambient orbs */}
      <div
        className="orb animate-orb-a"
        style={{
          width: 560,
          height: 560,
          background: 'radial-gradient(circle, rgba(200,137,74,0.18) 0%, transparent 65%)',
          filter: 'blur(72px)',
          top: -200,
          right: -160,
        }}
      />
      <div
        className="orb animate-orb-b"
        style={{
          width: 440,
          height: 440,
          background: 'radial-gradient(circle, rgba(180,100,30,0.13) 0%, transparent 65%)',
          filter: 'blur(80px)',
          bottom: 60,
          left: -140,
        }}
      />
      <div
        className="orb animate-orb-c"
        style={{
          width: 240,
          height: 240,
          background: 'radial-gradient(circle, rgba(230,170,80,0.08) 0%, transparent 65%)',
          filter: 'blur(48px)',
          top: '44%',
          left: '55%',
        }}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)
          `,
          backgroundSize: '68px 68px',
        }}
      />

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between px-7 pt-14">
        <motion.span
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="font-sans text-white text-[11px] font-light tracking-[0.38em] uppercase"
        >
          Treatr
        </motion.span>
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-white/18 text-[11px] font-mono tracking-widest"
        >
          {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </motion.span>
      </div>

      {/* Slide content — editorial, bottom-anchored */}
      <div className="flex-1 flex flex-col justify-end relative z-10 px-7 pb-8">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          style={{ transformOrigin: 'left' }}
          className="w-full h-px bg-white/[0.07] mb-8"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1
              className="font-sans font-black text-white mb-5"
              style={{ fontSize: 'clamp(2.8rem, 11vw, 4.4rem)', lineHeight: 1.0, letterSpacing: '-0.03em' }}
            >
              {t(slide.titleKey)}
            </h1>
            <p className="text-[15px] font-light leading-relaxed max-w-[290px]" style={{ color: 'rgba(255,255,255,0.5)' }}>
              {t(slide.subtitleKey)}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom controls */}
      <div className="relative z-10 px-7 pb-14 space-y-5">
        {/* Progress bars */}
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button key={i} onClick={() => setCurrentSlide(i)}>
              <motion.div
                animate={{
                  width: i === currentSlide ? 30 : 7,
                  opacity: i === currentSlide ? 1 : 0.18,
                }}
                transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                className="h-[2px] bg-white rounded-full"
              />
            </button>
          ))}
        </div>

        {/* CTA button */}
        <motion.button
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.55, ease: 'easeOut' }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsSheetOpen(true)}
          className="w-full glass rounded-full py-[15px] text-[13px] font-semibold text-white tracking-[0.14em] uppercase relative overflow-hidden group"
        >
          <span className="relative z-10">{t('haveYouBeenInvited')}</span>
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(200,137,74,0.07), transparent)' }}
          />
        </motion.button>
      </div>

      <InviteSheet isOpen={isSheetOpen} onClose={() => setIsSheetOpen(false)} />
    </div>
  )
}
