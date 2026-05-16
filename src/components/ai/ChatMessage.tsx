import React from 'react'
import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import type { Message } from '../../types'

interface ChatMessageProps {
  message: Message
}

export function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user'

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}
    >
      {!isUser && (
        <div
          className="w-7 h-7 rounded-lg glass-warm flex items-center justify-center mr-2 flex-shrink-0 mt-0.5"
        >
          <Sparkles size={13} className="text-treatr-warm" strokeWidth={1.8} />
        </div>
      )}

      <div
        className={`max-w-[78%] rounded-xl px-4 py-3 ${
          isUser
            ? 'rounded-tr-sm'
            : 'rounded-tl-sm'
        }`}
        style={{
          background: isUser ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.07)',
        }}
      >
        <p className="text-[13px] text-white/85 leading-relaxed whitespace-pre-wrap">{message.content}</p>
        <span className="text-[10px] text-white/25 mt-1.5 block">
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </motion.div>
  )
}
