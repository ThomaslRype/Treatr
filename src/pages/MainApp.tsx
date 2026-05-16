import React from 'react'
import { Outlet } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BottomNav } from '../components/layout/BottomNav'
import { Sidebar } from '../components/layout/Sidebar'
import { SidebarProvider, useSidebar } from '../context/SidebarContext'

function MainLayout() {
  const { collapsed } = useSidebar()

  return (
    <div className="min-h-dvh relative" style={{ background: '#0c0c0c' }}>
      <Sidebar />

      <motion.main
        animate={{ marginLeft: collapsed ? 72 : 256 }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="pb-24 md:pb-0 ml-0 md:ml-0"
      >
        <Outlet />
      </motion.main>

      <BottomNav />
    </div>
  )
}

export default function MainApp() {
  return (
    <SidebarProvider>
      <MainLayout />
    </SidebarProvider>
  )
}
