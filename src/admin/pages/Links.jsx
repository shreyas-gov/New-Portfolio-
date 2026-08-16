import { useEffect, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { useAsync } from '../../hooks/useAsync'
import { getLinks, updateLinks } from '../../lib/store'
import { useToast } from '../../lib/toast'
import { TextField, Button } from '../ui/Field'

const PLATFORMS = [
  { key: 'github', label: 'GitHub', placeholder: 'https://github.com/username' },
  { key: 'linkedin', label: 'LinkedIn', placeholder: 'https://linkedin.com/in/username' },
  { key: 'instagram', label: 'Instagram', placeholder: 'https://instagram.com/username' },
  { key: 'youtube', label: 'YouTube', placeholder: 'https://youtube.com/@username' },
  { key: 'twitter', label: 'X / Twitter', placeholder: 'https://x.com/username' },
  { key: 'discord', label: 'Discord', placeholder: 'https://discord.gg/invite' },
]

export default function Links() {
  const { data: links, loading } = useAsync(getLinks, [])
  const [form, setForm] = useState(null)
  const [saving, setSaving] = useState(false)
  const { push } = useToast()

  useEffect(() => {
    if (links) setForm({ ...links, custom: links.custom || [] })
  }, [links])

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  function setCustom(idx, patch) {
    setForm((f) => ({
      ...f,
      custom: f.custom.map((c, i) => (i === idx ? { ...c, ...patch } : c)),
    }))
  }

  function addCustom() {
    setForm((f) => ({ ...f, custom: [...f.custom, { label: '', url: '' }] }))
  }

  function removeCustom(idx) {
    setForm((f) => ({ ...f, custom: f.custom.filter((_, i) => i !== idx) }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    try {
      await updateLinks(form)
      push('Links updated.')
    } catch (err) {
      push(err.message || 'Could not save links.', 'error')
    } finally {
      setSaving(false)
    }
  }

  if (loading || !form) return <p className="text-(--color-text-faint)">Loading…</p>

  return (
    <div className="max-w-xl">
      <p className="font-mono text-xs tracking-[0.16em] uppercase text-(--color-accent) mb-2">Links</p>
      <h1 className="font-display text-4xl text-(--color-text) mb-8">Social Links</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {PLATFORMS.map(({ key, label, placeholder }) => (
          <TextField
            key={key}
            label={label}
            value={form[key] || ''}
            onChange={(e) => set(key, e.target.value)}
            placeholder={placeholder}
          />
        ))}

        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-(--color-text-faint)">
              Custom Links
            </span>
            <button
              type="button"
              onClick={addCustom}
              className="inline-flex items-center gap-1.5 text-xs text-(--color-accent) hover:opacity-80"
            >
              <Plus size={13} /> Add
            </button>
          </div>
          <div className="space-y-3">
            {form.custom.map((c, i) => (
              <div key={i} className="flex gap-2 items-start">
                <input
                  value={c.label}
                  onChange={(e) => setCustom(i, { label: e.target.value })}
                  placeholder="Label"
                  className="w-1/3 bg-(--color-bg-raised) border border-(--color-line) px-3 py-2.5 text-sm outline-none focus:border-(--color-accent)"
                />
                <input
                  value={c.url}
                  onChange={(e) => setCustom(i, { url: e.target.value })}
                  placeholder="https://…"
                  className="flex-1 bg-(--color-bg-raised) border border-(--color-line) px-3 py-2.5 text-sm outline-none focus:border-(--color-accent)"
                />
                <button
                  type="button"
                  onClick={() => removeCustom(i)}
                  className="p-2.5 text-(--color-text-faint) hover:text-red-400"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
            {form.custom.length === 0 && (
              <p className="text-xs text-(--color-text-faint)">No custom links yet.</p>
            )}
          </div>
        </div>

        <div className="pt-2">
          <Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save Changes'}</Button>
        </div>
      </form>
    </div>
  )
}
