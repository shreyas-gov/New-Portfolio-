import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// The app must run (and look finished) even before real Supabase
// credentials are supplied, so every consumer of `supabase` checks
// `isSupabaseConfigured` first and falls back to the local demo store
// defined in lib/store.js.
export const isSupabaseConfigured = Boolean(url && anonKey)

export const supabase = isSupabaseConfigured
  ? createClient(url, anonKey)
  : null
