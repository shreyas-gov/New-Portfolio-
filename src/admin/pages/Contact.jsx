import { useEffect, useState } from 'react'
import { useAsync } from '../../hooks/useAsync'
import { getSettings, updateSettings } from '../../lib/store'
import { useToast } from '../../lib/toast'
import { TextField } from '../ui/Field'
import { Button } from '../ui/Field'

export default function Contact() {
  const { data: settings, loading } = useAsync(getSettings, [])
  const [form, setForm] = useState(null)
  const [saving, setSaving] = useState(false)
  const { push } = useToast()

  useEffect(() => {
    if (settings) setForm(settings)
  }, [settings])

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    try {
      await updateSettings(form)
      push('Contact info updated. The public site reflects this immediately.')
    } catch (err) {
      push(err.message || 'Could not save contact info.', 'error')
    } finally {
      setSaving(false)
    }
  }

  if (loading || !form) return <p className="text-(--color-text-faint)">Loading…</p>

  return (
    <div className="max-w-xl">
      <p className="font-mono text-xs tracking-[0.16em] uppercase text-(--color-accent) mb-2">Contact</p>
      <h1 className="font-display text-4xl text-(--color-text) mb-2">Contact Settings</h1>
      <p className="text-sm text-(--color-text-dim) mb-8">
        The hiring email powers the "Start a Conversation" button and contact card on the public site.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <TextField
          label="Hiring Email"
          type="email"
          required
          value={form.hiring_email || ''}
          onChange={(e) => set('hiring_email', e.target.value)}
          hint="Used for the 'Start a Conversation' CTA."
        />
        <TextField
          label="Contact Email"
          type="email"
          value={form.contact_email || ''}
          onChange={(e) => set('contact_email', e.target.value)}
          hint="Shown in the footer and contact card."
        />
        <TextField
          label="Location"
          value={form.location || ''}
          onChange={(e) => set('location', e.target.value)}
        />
        <TextField
          label="Availability Message"
          value={form.availability_message || ''}
          onChange={(e) => set('availability_message', e.target.value)}
          placeholder="Available for work"
        />

        <div className="pt-2">
          <Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save Changes'}</Button>
        </div>
      </form>
    </div>
  )
}
