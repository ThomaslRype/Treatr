import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Sheet } from '../ui/Sheet'
import { CodeInput } from './CodeInput'
import { Button } from '../ui/Button'
import { useAuth } from '../../hooks/useAuth'
import { useNavigate } from 'react-router-dom'
import { X } from 'lucide-react'

interface InviteSheetProps {
  isOpen: boolean
  onClose: () => void
}

export function InviteSheet({ isOpen, onClose }: InviteSheetProps) {
  const { t } = useTranslation()
  const { login } = useAuth()
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    if (code.length !== 8) return

    setIsLoading(true)
    setError('')

    const result = await login(code)

    setIsLoading(false)

    if (result.success) {
      onClose()
      navigate('/home')
    } else {
      setError(t('invalidCode'))
    }
  }

  const handleCodeChange = (val: string) => {
    setCode(val)
    setError('')
    if (val.length === 8) {
      // Auto-submit when complete
      setTimeout(() => {
        handleSubmitWithCode(val)
      }, 300)
    }
  }

  const handleSubmitWithCode = async (codeVal: string) => {
    setIsLoading(true)
    setError('')

    const result = await login(codeVal)
    setIsLoading(false)

    if (result.success) {
      onClose()
      navigate('/home')
    } else {
      setError(t('invalidCode'))
    }
  }

  return (
    <Sheet isOpen={isOpen} onClose={onClose}>
      <div className="bg-white rounded-t-3xl px-6 pt-6 pb-10">
        {/* Handle bar */}
        <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-6" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <X size={20} className="text-gray-500" />
        </button>

        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="font-sans text-2xl font-semibold text-black mb-2" style={{ letterSpacing: '-0.02em' }}>
            {t('typeInCode')}
          </h2>
          <p className="text-gray-500 text-sm">
            {t('receivedCode')}
          </p>
        </div>

        {/* Code input */}
        <div className="flex flex-col items-center gap-4 mb-6">
          <CodeInput value={code} onChange={handleCodeChange} maxLength={8} />

          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-500 text-sm text-center"
            >
              {error}
            </motion.p>
          )}
        </div>

        {/* Submit button */}
        <Button
          variant="primary"
          fullWidth
          size="lg"
          loading={isLoading}
          disabled={code.length !== 8 || isLoading}
          onClick={handleSubmit}
          className="bg-black text-white hover:bg-gray-800 font-semibold tracking-wide"
        >
          {isLoading ? t('validatingCode') : t('continue')}
        </Button>
      </div>
    </Sheet>
  )
}
