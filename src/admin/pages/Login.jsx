import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { Lock } from 'lucide-react'
import { useAuth } from '../../lib/auth'
import { TextField, Button } from '../ui/Field'

export default function Login() {
  const { signIn, isDemo } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signIn(email, password)
      navigate(location.state?.from?.pathname || '/admin', { replace: true })
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-(--color-bg) px-6">
      <div className="grain" aria-hidden="true" />
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-3 mb-8">
          <div className="h-10 w-10 border border-(--color-line) flex items-center justify-center">
            <Lock size={16} className="text-(--color-accent)" />
          </div>
          <div>
            <p className="font-display text-2xl text-(--color-text)">Admin</p>
            <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-(--color-text-faint)">
              Shreyas Govalkar
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <TextField
            label="Email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="admin@shreyasgovalkar.dev"
          />
          <TextField
            label="Password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
          />
          {error && <p className="text-sm text-red-400">{error}</p>}
          <Button type="submit" disabled={loading} className="w-full">
            {loading ? 'Signing in…' : 'Sign In'}
          </Button>
        </form>

        {isDemo && (
          <p className="mt-6 text-xs text-(--color-text-faint) leading-relaxed border-t border-(--color-line-soft) pt-5">
            Running in local demo mode — no Supabase project connected yet. Sign in with any
            email and the password <span className="text-(--color-accent)">shreyas2026</span>{' '}
            (or set <code className="text-(--color-text-dim)">VITE_DEMO_ADMIN_PASSWORD</code>).
            Connect Supabase to enable real authentication — see{' '}
            <code className="text-(--color-text-dim)">supabase/schema.sql</code>.
          </p>
        )}
      </div>
    </div>
  )
}
