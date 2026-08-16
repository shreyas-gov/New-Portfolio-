import { useState } from 'react'
import { Plus, Trash2, ArrowUp, ArrowDown, X } from 'lucide-react'
import { useAsync } from '../../hooks/useAsync'
import { listSkills, createSkill, updateSkill, deleteSkill } from '../../lib/store'
import { useToast } from '../../lib/toast'
import { TextField, Button } from '../ui/Field'

const EMPTY = { name: '', category: '', icon: '' }

export default function Skills() {
  const { data: skills, loading, refetch } = useAsync(listSkills, [])
  const [editing, setEditing] = useState(null)
  const { push } = useToast()

  async function move(id, dir) {
    const ordered = [...skills].sort((a, b) => a.sort_order - b.sort_order)
    const idx = ordered.findIndex((s) => s.id === id)
    const swap = idx + dir
    if (swap < 0 || swap >= ordered.length) return
    const a = ordered[idx]
    const b = ordered[swap]
    await Promise.all([
      updateSkill(a.id, { sort_order: b.sort_order }),
      updateSkill(b.id, { sort_order: a.sort_order }),
    ])
    refetch()
  }

  async function remove(skill) {
    if (!confirm(`Delete "${skill.name}"?`)) return
    await deleteSkill(skill.id)
    push('Skill deleted.')
    refetch()
  }

  if (editing) {
    return (
      <SkillForm
        skill={editing === 'new' ? null : editing}
        nextOrder={(skills?.length || 0) + 1}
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
          <p className="font-mono text-xs tracking-[0.16em] uppercase text-(--color-accent) mb-2">Skills</p>
          <h1 className="font-display text-4xl text-(--color-text)">Manage Skills</h1>
        </div>
        <Button onClick={() => setEditing('new')}>
          <Plus size={15} /> Add Skill
        </Button>
      </div>

      {loading && <p className="text-(--color-text-faint)">Loading…</p>}

      <div className="border border-(--color-line) divide-y divide-(--color-line-soft)">
        {(skills || [])
          .slice()
          .sort((a, b) => a.sort_order - b.sort_order)
          .map((s, i) => (
            <div key={s.id} className="flex items-center gap-4 px-5 py-4">
              <div className="flex flex-col gap-1 shrink-0">
                <button onClick={() => move(s.id, -1)} disabled={i === 0} className="text-(--color-text-faint) hover:text-(--color-accent) disabled:opacity-20">
                  <ArrowUp size={14} />
                </button>
                <button onClick={() => move(s.id, 1)} disabled={i === skills.length - 1} className="text-(--color-text-faint) hover:text-(--color-accent) disabled:opacity-20">
                  <ArrowDown size={14} />
                </button>
              </div>
              <button onClick={() => setEditing(s)} className="flex-1 min-w-0 text-left">
                <p className="text-(--color-text)">{s.name}</p>
                {s.category && <p className="text-xs text-(--color-text-faint)">{s.category}</p>}
              </button>
              <button onClick={() => remove(s)} className="text-(--color-text-faint) hover:text-red-400">
                <Trash2 size={16} strokeWidth={1.5} />
              </button>
            </div>
          ))}
        {!loading && (!skills || skills.length === 0) && (
          <p className="px-5 py-10 text-center text-(--color-text-faint) text-sm">
            No skills yet — add your first one.
          </p>
        )}
      </div>
    </div>
  )
}

function SkillForm({ skill, nextOrder, onDone, onCancel }) {
  const [form, setForm] = useState(skill || { ...EMPTY, sort_order: nextOrder })
  const [saving, setSaving] = useState(false)
  const { push } = useToast()

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    try {
      if (skill) {
        await updateSkill(skill.id, form)
        push('Skill updated.')
      } else {
        await createSkill(form)
        push('Skill added.')
      }
      onDone()
    } catch (err) {
      push(err.message || 'Could not save skill.', 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-md">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-4xl text-(--color-text)">{skill ? 'Edit Skill' : 'New Skill'}</h1>
        <button onClick={onCancel} className="text-(--color-text-faint) hover:text-(--color-text)">
          <X size={20} />
        </button>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <TextField
          label="Name"
          required
          value={form.name}
          onChange={(e) => set('name', e.target.value)}
          placeholder="React"
        />
        <TextField
          label="Category"
          value={form.category || ''}
          onChange={(e) => set('category', e.target.value)}
          placeholder="Framework"
          hint="Shown as a small tag under the skill name."
        />
        <div className="flex gap-3 pt-2">
          <Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save Skill'}</Button>
          <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        </div>
      </form>
    </div>
  )
}
