import React, { useRef, useState } from 'react'
import { motion } from 'framer-motion'

interface CodeInputProps {
  value: string
  onChange: (value: string) => void
  maxLength?: number
}

export function CodeInput({ value, onChange, maxLength = 8 }: CodeInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isFocused, setIsFocused] = useState(false)

  const handleClick = () => {
    inputRef.current?.focus()
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^a-zA-Z0-9]/g, '').toUpperCase()
    if (raw.length <= maxLength) {
      onChange(raw)
    }
  }

  return (
    <div className="relative flex flex-col items-center gap-4">
      {/* Hidden real input */}
      <input
        ref={inputRef}
        type="text"
        inputMode="text"
        value={value}
        onChange={handleChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        maxLength={maxLength}
        className="absolute opacity-0 w-0 h-0 pointer-events-none"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="characters"
        spellCheck={false}
      />

      {/* Visual dots / characters */}
      <motion.div
        onClick={handleClick}
        className={`flex items-center gap-2.5 px-5 py-4 rounded-full cursor-text transition-all duration-200 ${
          isFocused
            ? 'bg-[#1A1A1A] ring-2 ring-treatr-warm/60'
            : 'bg-[#1A1A1A]'
        }`}
        whileTap={{ scale: 0.99 }}
      >
        {Array.from({ length: maxLength }).map((_, i) => {
          const char = value[i]
          const isCurrent = i === value.length && isFocused

          return (
            <motion.div
              key={i}
              className="relative flex items-center justify-center"
              style={{ width: 28, height: 32 }}
            >
              {char ? (
                <motion.span
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-white font-semibold text-lg tracking-widest"
                >
                  {char}
                </motion.span>
              ) : (
                <motion.div
                  className={`rounded-full transition-all duration-150 ${
                    isCurrent
                      ? 'w-0.5 h-5 bg-treatr-warm'
                      : 'w-2 h-2 bg-white/25 rounded-full'
                  }`}
                  animate={isCurrent ? { opacity: [1, 0, 1] } : { opacity: 1 }}
                  transition={isCurrent ? { duration: 1, repeat: Infinity } : {}}
                />
              )}
            </motion.div>
          )
        })}
      </motion.div>

      {isFocused && (
        <p className="text-white/40 text-xs">
          {value.length} / {maxLength}
        </p>
      )}
    </div>
  )
}
