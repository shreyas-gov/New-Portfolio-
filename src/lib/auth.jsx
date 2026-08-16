import { createContext, useContext, useEffect, useState } from 'react'
import { supabase, isSupabaseConfigured } from './supabase'

const AuthContext = createContext(null)
const DEMO_SESSION_KEY = 'sg_admin_demo_session'
const DEMO_PASSWORD = import.meta.env.VITE_DEMO_ADMIN_PASSWORD || 'shreyas2026'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (isSupabaseConfigured) {
      supabase.auth.getSession().then(({ data }) => {
        setUser(data.session?.user ?? null)
        setLoading(false)
      })
      const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null)
      })
      return () => sub.subscription.unsubscribe()
    }
    const demo = sessionStorage.getItem(DEMO_SESSION_KEY)
    setUser(demo ? { email: demo, demo: true } : null)
    setLoading(false)
  }, [])

  async function signIn(email, password) {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) throw error
      setUser(data.user)
      return data.user
    }
    if (password !== DEMO_PASSWORD) {
      throw new Error('Incorrect password.')
    }
    sessionStorage.setItem(DEMO_SESSION_KEY, email || 'admin@shreyasgovalkar.dev')
    const demoUser = { email: email || 'admin@shreyasgovalkar.dev', demo: true }
    setUser(demoUser)
    return demoUser
  }

  async function signOut() {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut()
    } else {
      sessionStorage.removeItem(DEMO_SESSION_KEY)
    }
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut, isDemo: !isSupabaseConfigured }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
