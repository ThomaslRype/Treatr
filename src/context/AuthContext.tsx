import React, { createContext, useState, useEffect, useCallback } from 'react'
import { supabase, validateInviteCode } from '../lib/supabase'
import type { User } from '../types'

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (inviteCode: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  login: async () => ({ success: false }),
  logout: () => {},
})

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored session
    const storedUser = localStorage.getItem('treatr_user')
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch {
        localStorage.removeItem('treatr_user')
      }
    }
    setIsLoading(false)

    // Listen to Supabase auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        // Only clear if we don't have a local demo user
        const stored = localStorage.getItem('treatr_user')
        if (!stored) {
          setUser(null)
        }
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const login = useCallback(async (inviteCode: string): Promise<{ success: boolean; error?: string }> => {
    const isValid = await validateInviteCode(inviteCode)
    if (!isValid) {
      return { success: false, error: 'invalidCode' }
    }

    // Create a demo user object (in production this would create/fetch from Supabase)
    const newUser: User = {
      id: crypto.randomUUID(),
      invite_code: inviteCode.toUpperCase(),
      free_invites_remaining: 3,
      tier: 'standard',
      location: 'Casa Blanca',
      created_at: new Date().toISOString(),
    }

    setUser(newUser)
    localStorage.setItem('treatr_user', JSON.stringify(newUser))
    return { success: true }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    localStorage.removeItem('treatr_user')
    supabase.auth.signOut()
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
