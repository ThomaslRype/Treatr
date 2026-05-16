import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Send, ArrowLeft, Sparkles } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { ChatMessage } from '../components/ai/ChatMessage'
import type { Message } from '../types'

const AI_RESPONSES: Record<string, string> = {
  default:
    "I'd be happy to help with that! I can arrange massages, book private chefs, organize yacht experiences, arrange transportation, and much more. What would you like to experience today?",
  massage:
    "Excellent choice! I can arrange a full-body massage for you. We have certified therapists available at your location within 30 minutes. Options start from €39. Shall I book one for you?",
  yacht:
    "Wonderful! We have some stunning yachts available in Puerto Banus. The Sunseeker 75 fits up to 12 guests from €2,500, or the more intimate Azimut 62 for 8 guests from €1,800. When would you like to set sail?",
  chef:
    "A private chef experience sounds perfect! Our Michelin-trained chefs can prepare a bespoke dinner at your villa. The full experience starts at €399 for up to 6 guests. What cuisine would you prefer?",
  transport:
    "I can arrange both taxi and chauffeur services immediately. A luxury chauffeur with a Mercedes S-Class is available right now. Would you like me to book it?",
  book:
    "I'll get that booked for you right away. Could you confirm your current location and preferred time? I'll have everything arranged within minutes.",
}

function getAIResponse(input: string): string {
  const lower = input.toLowerCase()
  if (lower.includes('massage') || lower.includes('spa') || lower.includes('relax')) return AI_RESPONSES.massage
  if (lower.includes('yacht') || lower.includes('boat') || lower.includes('sailing')) return AI_RESPONSES.yacht
  if (lower.includes('chef') || lower.includes('dinner') || lower.includes('food') || lower.includes('eat')) return AI_RESPONSES.chef
  if (lower.includes('taxi') || lower.includes('car') || lower.includes('transport') || lower.includes('driver')) return AI_RESPONSES.transport
  if (lower.includes('book') || lower.includes('reserve') || lower.includes('arrange')) return AI_RESPONSES.book
  return AI_RESPONSES.default
}

const suggestions = ['Book a massage', 'Arrange yacht', 'Private chef dinner', 'Get a chauffeur']

export default function AIAssistant() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [messages, setMessages] = useState<Message[]>([
    { id: '0', role: 'assistant', content: t('howCanIHelp'), timestamp: new Date() },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const sendMessage = async () => {
    const text = input.trim()
    if (!text) return

    const userMessage: Message = { id: Date.now().toString(), role: 'user', content: text, timestamp: new Date() }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsTyping(true)

    await new Promise(resolve => setTimeout(resolve, 900 + Math.random() * 600))

    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: getAIResponse(text),
      timestamp: new Date(),
    }
    setIsTyping(false)
    setMessages(prev => [...prev, aiMessage])
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="h-dvh md:h-screen flex flex-col" style={{ background: '#0c0c0c' }}>
      {/* Header */}
      <div
        className="flex items-center gap-3 px-5 pt-14 md:pt-5 pb-4 flex-shrink-0"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}
      >
        <button
          onClick={() => navigate(-1)}
          className="md:hidden p-2 rounded-xl hover:bg-white/[0.055] transition-colors"
        >
          <ArrowLeft size={17} className="text-white/50" />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl glass-warm flex items-center justify-center flex-shrink-0">
            <Sparkles size={15} className="text-treatr-warm" strokeWidth={1.8} />
          </div>
          <div>
            <p className="text-white text-[13px] font-semibold">Treatr Assistant</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div
                className="w-1.5 h-1.5 rounded-full bg-green-400"
                style={{ boxShadow: '0 0 5px rgba(74,222,128,0.8)' }}
              />
              <p className="text-white/30 text-[10px]">Available 24/7</p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-5 scrollbar-hide">
        {messages.map(msg => (
          <ChatMessage key={msg.id} message={msg} />
        ))}

        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2.5 mb-3"
            >
              <div className="w-6 h-6 rounded-xl glass-warm flex items-center justify-center flex-shrink-0">
                <Sparkles size={11} className="text-treatr-warm" strokeWidth={1.8} />
              </div>
              <div className="glass rounded-2xl rounded-tl-sm px-4 py-3">
                <div className="flex items-center gap-1">
                  {[0, 1, 2].map(i => (
                    <motion.div
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-white/30"
                      animate={{ y: [-2, 2, -2] }}
                      transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={bottomRef} />
      </div>

      {/* Quick suggestions */}
      {messages.length <= 1 && (
        <div className="px-4 pb-3 flex-shrink-0">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {suggestions.map(s => (
              <button
                key={s}
                onClick={() => { setInput(s); inputRef.current?.focus() }}
                className="flex-shrink-0 px-3.5 py-1.5 glass rounded-full text-white/45 text-[11px] font-medium hover:text-white/75 transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input bar */}
      <div
        className="px-4 py-3 pb-safe flex-shrink-0"
        style={{
          borderTop: '1px solid rgba(255,255,255,0.05)',
          background: 'rgba(0,0,0,0.65)',
          backdropFilter: 'blur(22px)',
          WebkitBackdropFilter: 'blur(22px)',
        }}
      >
        <div className="flex items-center gap-2.5 glass rounded-2xl px-4 py-2.5">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t('askAssistant')}
            className="flex-1 bg-transparent text-white text-[13px] placeholder-white/20 outline-none"
          />
          <motion.button
            whileTap={{ scale: 0.88 }}
            onClick={sendMessage}
            disabled={!input.trim()}
            className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-200"
            style={{
              background: input.trim() ? '#C8894A' : 'rgba(255,255,255,0.06)',
              color: input.trim() ? '#ffffff' : 'rgba(255,255,255,0.2)',
            }}
          >
            <Send size={12} />
          </motion.button>
        </div>
      </div>
    </div>
  )
}
