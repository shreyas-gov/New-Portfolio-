import { useEffect, useState } from 'react'
import { useAsync } from '../../hooks/useAsync'
import { getSettings, updateSettings } from '../../lib/store'
import { useToast } from '../../lib/toast'
import { Button } from '../ui/Field'

const INTENSITIES = [
  { value: 'minimal', label: 'Minimal', hint: 'Fades only, no movement' },
  { value: 'normal', label: 'Normal', hint: 'Default — subtle, premium motion' },
  { value: 'high', label: 'Expressive', hint: 'More pronounced transitions' },
]

export default function Theme() {
  const { data: settings, loading } = useAsync(getSettings, [])
  const [theme, setTheme] = useState(null)
  const [saving, setSaving] = useState(false)
  const { push } = useToast()

  useEffect(() => {
    if (settings?.theme) setTheme(settings.theme)
  }, [settings])

  function set(key, value) {
    setTheme((t) => ({ ...t, [key]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    try {
      await updateSettings({ theme })
      push('Theme updated.')
    } catch (err) {
      push(err.message || 'Could not save theme.', 'error')
    } finally {
      setSaving(false)
    }
  }

  function reset() {
    setTheme({
      background: '#0a0908',
      text: '#f4f1ea',
      accent: '#c9a876',
      mode: 'dark',
      animation_intensity: 'normal',
    })
  }

  if (loading || !theme) return <p className="text-(--color-text-faint)">Loading…</p>

  return (
    <div className="max-w-xl">
      <p className="font-mono text-xs tracking-[0.16em] uppercase text-(--color-accent) mb-2">Theme</p>
      <h1 className="font-display text-4xl text-(--color-text) mb-2">Theme Settings</h1>
      <p className="text-sm text-(--color-text-dim) mb-8">
        Changes apply across the public site on next page load. Keep the palette sophisticated —
        avoid bright neon colors.
      </p>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <ColorField label="Background" value={theme.background} onChange={(v) => set('background', v)} />
          <ColorField label="Text" value={theme.text} onChange={(v) => set('text', v)} />
          <ColorField label="Accent" value={theme.accent} onChange={(v) => set('accent', v)} />
        </div>

        <div>
          <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-(--color-text-faint) mb-3">
            Mode
          </span>
          <div className="flex gap-3">
            {['dark', 'light'].map((m) => (
              <button
                type="button"
                key={m}
                onClick={() => set('mode', m)}
                className={`px-4 py-2 text-sm border transition-colors ${
                  theme.mode === m
                    ? 'border-(--color-accent) text-(--color-accent)'
                    : 'border-(--color-line) text-(--color-text-dim)'
                }`}
              >
                {m === 'dark' ? 'Dark' : 'Light'}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-(--color-text-faint)">
            Light mode is reserved for future use — the current design is built for the dark palette.
          </p>
        </div>

        <div>
          <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-(--color-text-faint) mb-3">
            Animation Intensity
          </span>
          <div className="space-y-2">
            {INTENSITIES.map(({ value, label, hint }) => (
              <label
                key={value}
                className={`flex items-center justify-between gap-4 border px-4 py-3 cursor-pointer transition-colors ${
                  theme.animation_intensity === value ? 'border-(--color-accent)' : 'border-(--color-line)'
                }`}
              >
                <div>
                  <p className="text-sm text-(--color-text)">{label}</p>
                  <p className="text-xs text-(--color-text-faint)">{hint}</p>
                </div>
                <input
                  type="radio"
                  name="intensity"
                  checked={theme.animation_intensity === value}
                  onChange={() => set('animation_intensity', value)}
                  className="accent-(--color-accent)"
                />
              </label>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save Theme'}</Button>
          <Button type="button" variant="ghost" onClick={reset}>Reset to Default</Button>
        </div>
      </form>
    </div>
  )
}

function ColorField({ label, value, onChange }) {
  return (
    <label className="block">
      <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-(--color-text-faint) mb-2">
        {label}
      </span>
      <div className="flex items-center gap-2 border border-(--color-line) bg-(--color-bg-raised) px-2 py-2">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="h-8 w-8 shrink-0 bg-transparent border-none cursor-pointer"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent text-sm text-(--color-text) outline-none"
        />
      </div>
    </label>
  )
}
