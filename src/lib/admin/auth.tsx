'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import type { Session } from '@supabase/supabase-js'
import { sb } from './client'

interface AuthValue {
  session: Session | null
  email: string | null
  loading: boolean
  /** True after arriving from a password-reset email, until a new one is set. */
  recovery: boolean
  signIn: (email: string, password: string) => Promise<{ error: string | null }>
  signOut: () => Promise<void>
  requestReset: (email: string) => Promise<{ error: string | null }>
  setPassword: (password: string) => Promise<{ error: string | null }>
}

const AuthContext = createContext<AuthValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  const [recovery, setRecovery] = useState(false)

  useEffect(() => {
    const supabase = sb()

    void supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })

    const { data: sub } = supabase.auth.onAuthStateChange((event, next) => {
      setSession(next)
      setLoading(false)
      // Supabase signs the visitor in when they open a reset link. Without
      // this flag they would land straight on the dashboard and never get the
      // chance to choose a new password.
      if (event === 'PASSWORD_RECOVERY') setRecovery(true)
    })

    return () => sub.subscription.unsubscribe()
  }, [])

  const value = useMemo<AuthValue>(
    () => ({
      session,
      email: session?.user?.email ?? null,
      loading,
      recovery,
      signIn: async (email, password) => {
        const { error } = await sb().auth.signInWithPassword({ email, password })
        return { error: error?.message ?? null }
      },
      signOut: async () => {
        await sb().auth.signOut()
        setRecovery(false)
      },
      requestReset: async (email) => {
        const { error } = await sb().auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/admin`,
        })
        return { error: error?.message ?? null }
      },
      setPassword: async (password) => {
        const { error } = await sb().auth.updateUser({ password })
        if (!error) setRecovery(false)
        return { error: error?.message ?? null }
      },
    }),
    [session, loading, recovery],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
