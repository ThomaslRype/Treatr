import React, { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Copy, Check, Users, CreditCard, Sparkles } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import { Button } from '../components/ui/Button'

function AnimatedNumber({ value }: { value: number }) {
  const [display, setDisplay] = useState(0)
  const raf = useRef<number | null>(null)

  useEffect(() => {
    const start = Date.now()
    const duration = 900
    const tick = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * value))
      if (progress < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
    return () => { if (raf.current) cancelAnimationFrame(raf.current) }
  }, [value])

  return <>{display}</>
}

export default function VIP() {
  const { t } = useTranslation()
  const { user } = useAuth()
  const [copied, setCopied] = useState(false)

  const inviteCode = user?.invite_code || 'TREATR01'
  const invitesLeft = user?.free_invites_remaining ?? 3
  const tier = (user?.tier || 'standard').toUpperCase()
  const memberSince = user?.created_at
    ? new Date(user.created_at).toLocaleDateString('en-GB', { year: 'numeric', month: 'long' })
    : 'March 2026'

  const handleCopy = () => {
    navigator.clipboard.writeText(inviteCode).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-dvh px-5 pt-14 pb-10 relative overflow-hidden" style={{ background: '#0c0c0c' }}
    >
      {/* Top ambient glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: 440,
          height: 220,
          background: 'radial-gradient(ellipse, rgba(200,137,74,0.16) 0%, transparent 70%)',
          filter: 'blur(55px)',
        }}
      />

      <div className="relative z-10">
        <h1 className="font-sans font-black text-white mb-8" style={{ fontSize: 'clamp(2.2rem, 9vw, 2.8rem)', lineHeight: 1.0, letterSpacing: '-0.03em' }}>
          {t('vipAccess')}
        </h1>

        {/* Membership card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="relative rounded-2xl p-5 mb-4 overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #0a0a0a 0%, #111111 100%)',
            border: '1px solid rgba(200,137,74,0.22)',
          }}
        >
          {/* Corner glow */}
          <div
            className="absolute top-0 right-0 pointer-events-none"
            style={{
              width: 200,
              height: 200,
              background: 'radial-gradient(circle, rgba(200,137,74,0.1) 0%, transparent 65%)',
              filter: 'blur(32px)',
              transform: 'translate(30%, -30%)',
            }}
          />

          {/* Diagonal stripe texture */}
          <div
            className="absolute inset-0 opacity-[0.025] pointer-events-none"
            style={{
              backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.6) 0px, rgba(255,255,255,0.6) 1px, transparent 1px, transparent 14px)',
            }}
          />

          <div className="relative z-10">
            {/* Top row */}
            <div className="flex items-start justify-between mb-9">
              <span className="font-sans text-white/25 text-[11px] font-bold tracking-[0.22em] uppercase">
                Treatr
              </span>
              <div className="flex items-center gap-1.5">
                <Sparkles size={11} className="text-treatr-warm" />
                <span className="text-treatr-warm text-[10px] font-bold uppercase tracking-[0.14em]">
                  {tier} Member
                </span>
              </div>
            </div>

            {/* Bottom row */}
            <div className="flex items-end justify-between">
              <div>
                <p className="text-white/22 text-[10px] uppercase tracking-widest mb-1.5">Member since</p>
                <p className="text-white font-semibold text-[13px]">{memberSince}</p>
              </div>
              <div className="text-right">
                <p className="text-white/22 text-[10px] uppercase tracking-widest mb-1">{t('inviteCredits')}</p>
                <p className="text-white font-black leading-none" style={{ fontSize: '2.2rem', letterSpacing: '-0.04em' }}>
                  <AnimatedNumber value={invitesLeft} />
                </p>
                <p className="text-white/28 text-[10px] mt-0.5">{t('invitesRemaining')}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Invite code section */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.45 }}
          className="glass rounded-2xl p-5 mb-3"
        >
          <div className="flex items-center gap-2 mb-4">
            <Users size={14} className="text-treatr-warm" />
            <h3 className="text-white text-[13px] font-semibold">{t('inviteAFriend')}</h3>
          </div>

          <p className="text-white/25 text-[10px] uppercase tracking-[0.18em] mb-3">{t('yourInviteCode')}</p>

          <button
            onClick={handleCopy}
            className="w-full flex items-center justify-between rounded-xl px-4 py-3.5 transition-all duration-200 group"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.12)'
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(255,255,255,0.07)'
            }}
          >
            <span className="font-mono text-[1.3rem] font-bold text-white tracking-[0.28em]">
              {inviteCode}
            </span>
            <div className="text-white/28 group-hover:text-white/55 transition-colors">
              {copied ? (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-1.5">
                  <Check size={14} className="text-treatr-teal" />
                  <span className="text-treatr-teal text-[11px] font-medium">Copied</span>
                </motion.div>
              ) : (
                <Copy size={14} />
              )}
            </div>
          </button>

          <p className="text-white/18 text-[11px] mt-3 text-center">
            {invitesLeft} of 3 invites remaining
          </p>
        </motion.div>

        {/* Purchase more */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.45 }}
          className="glass rounded-2xl p-5"
        >
          <div className="flex items-center gap-2 mb-3">
            <CreditCard size={14} className="text-treatr-warm" />
            <h3 className="text-white text-[13px] font-semibold">{t('purchaseMore')}</h3>
          </div>

          <p className="text-white/32 text-[13px] mb-4 leading-relaxed">
            Get 3 additional invite credits to share Treatr with your circle.
          </p>

          <div
            className="flex items-center justify-between rounded-xl px-4 py-3.5 mb-4"
            style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div>
              <p className="text-white font-semibold text-[13px]">3 Invite Credits</p>
              <p className="text-white/28 text-[11px] mt-0.5">One-time purchase</p>
            </div>
            <span className="text-white font-black text-[1.3rem]" style={{ letterSpacing: '-0.02em' }}>€1,000</span>
          </div>

          <Button
            variant="primary"
            fullWidth
            size="lg"
            className="bg-treatr-warm text-white hover:bg-treatr-warm-light font-semibold"
            onClick={() => alert('Stripe payment integration — configure your Stripe key to enable.')}
          >
            {t('purchaseInvites')} · €1,000
          </Button>
        </motion.div>
      </div>
    </motion.div>
  )
}
