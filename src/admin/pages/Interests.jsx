import { useState } from 'react'
import { Plus, Trash2, X } from 'lucide-react'
import { useAsync } from '../../hooks/useAsync'
import { listInterests, createInterest, updateInterest, deleteInterest } from '../../lib/store'
import { useToast } from '../../lib/toast'
import { TextField, TextArea, Button } from '../ui/Field'

const EMPTY = { title: '', icon: 'guitar', text: '' }
const ICONS = ['guitar', 'gamepad']

export default function Interests() {
  const { data: interests, loading, refetch } = useAsync(listInterests, [])
  const [editing, setEditing] = useState(null)
  const { push } = useToast()

  async function remove(interest) {
    if (!confirm(`Delete "${interest.title}"?`)) return
    await deleteInterest(interest.id)
    push('Interest deleted.')
    refetch()
  }

  if (editing) {
    return (
      <InterestForm
        interest={editing === 'new' ? null : editing}
        nextOrder={(interests?.length || 0) + 1}
        onDone={() => {
          setEditing(null)
          refetch()
        }}
        onCancel={() => setEditing(null)}
      />
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="font-mono text-xs tracking-[0.16em] uppercase text-(--color-accent) mb-2">Interests</p>
          <h1 className="font-display text-4xl text-(--color-text)">Beyond Code</h1>
        </div>
        <Button onClick={() => setEditing('new')}>
          <Plus size={15} /> Add Interest
        </Button>
      </div>

      {loading && <p className="text-(--color-text-faint)">Loading…</p>}

      <div className="border border-(--color-line) divide-y divide-(--color-line-soft)">
        {(interests || []).map((i) => (
          <div key={i.id} className="flex items-center gap-4 px-5 py-4">
            <button onClick={() => setEditing(i)} className="flex-1 min-w-0 text-left">
              <p className="text-(--color-text)">{i.title}</p>
              <p className="text-xs text-(--color-text-faint) truncate">{i.text}</p>
            </button>
            <button onClick={() => remove(i)} className="text-(--color-text-faint) hover:text-red-400">
              <Trash2 size={16} strokeWidth={1.5} />
            </button>
          </div>
        ))}
        {!loading && (!interests || interests.length === 0) && (
          <p className="px-5 py-10 text-center text-(--color-text-faint) text-sm">No interests yet.</p>
        )}
      </div>
    </div>
  )
}

function InterestForm({ interest, nextOrder, onDone, onCancel }) {
  const [form, setForm] = useState(interest || { ...EMPTY, sort_order: nextOrder })
  const [saving, setSaving] = useState(false)
  const { push } = useToast()

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    try {
      if (interest) {
        await updateInterest(interest.id, form)
        push('Interest updated.')
      } else {
        await createInterest(form)
        push('Interest added.')
      }
      onDone()
    } catch (err) {
      push(err.message || 'Could not save interest.', 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-md">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-4xl text-(--color-text)">{interest ? 'Edit Interest' : 'New Interest'}</h1>
        <button onClick={onCancel} className="text-(--color-text-faint) hover:text-(--color-text)">
          <X size={20} />
        </button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <TextField label="Title" required value={form.title} onChange={(e) => set('title', e.target.value)} placeholder="Guitarist" />
        <label className="block">
          <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-(--color-text-faint) mb-2">Icon</span>
          <select
            value={form.icon}
            onChange={(e) => set('icon', e.target.value)}
            className="w-full bg-(--color-bg-raised) border border-(--color-line) px-3.5 py-2.5 text-sm outline-none focus:border-(--color-accent)"
          >
            {ICONS.map((i) => <option key={i} value={i}>{i}</option>)}
          </select>
        </label>
        <TextArea label="Text" rows={3} value={form.text} onChange={(e) => set('text', e.target.value)} placeholder="Music is my escape…" />
        <div className="flex gap-3 pt-2">
          <Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save Interest'}</Button>
          <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        </div>
      </form>
    </div>
  )
}
