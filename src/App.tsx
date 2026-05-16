import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { useAuth } from './hooks/useAuth'

import Onboarding from './pages/Onboarding'
import MainApp from './pages/MainApp'
import Delivery from './pages/Delivery'
import Experiences from './pages/Experiences'
import ExperienceDetail from './pages/ExperienceDetail'
import ServiceDetail from './pages/ServiceDetail'
import VIP from './pages/VIP'
import Orders from './pages/Orders'
import AIAssistant from './pages/AIAssistant'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-dvh flex items-center justify-center" style={{ background: '#0c0c0c' }}>
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-treatr-warm border-t-transparent rounded-full animate-spin" />
          <span className="text-white/30 text-[10px] font-light tracking-[0.3em] uppercase font-sans">Treatr</span>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return <>{children}</>
}

export default function App() {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-dvh flex items-center justify-center" style={{ background: '#0c0c0c' }}>
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-2 border-treatr-warm border-t-transparent rounded-full animate-spin" />
          <span className="text-white/30 text-[10px] font-light tracking-[0.3em] uppercase font-sans">Treatr</span>
        </div>
      </div>
    )
  }

  return (
    <div className="app-container">
      <AnimatePresence mode="wait">
        <Routes>
          {/* Unauthenticated */}
          <Route
            path="/"
            element={isAuthenticated ? <Navigate to="/home" replace /> : <Onboarding />}
          />

          {/* Authenticated shell */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <MainApp />
              </ProtectedRoute>
            }
          >
            <Route path="home" element={<Delivery />} />
            <Route path="service/:serviceId" element={<ServiceDetail />} />
            <Route path="experiences" element={<Experiences />} />
            <Route path="experiences/:id" element={<ExperienceDetail />} />
            <Route path="vip" element={<VIP />} />
            <Route path="orders" element={<Orders />} />
            <Route path="assistant" element={<AIAssistant />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<Navigate to={isAuthenticated ? '/home' : '/'} replace />} />
        </Routes>
      </AnimatePresence>
    </div>
  )
}
