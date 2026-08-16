import { useState } from 'react'
import { Plus, Trash2, ArrowUp, ArrowDown, Star, Upload, X } from 'lucide-react'
import { useAsync } from '../../hooks/useAsync'
import { createProject, updateProject, deleteProject, listProjects, reorderProjects } from '../../lib/store'
import { uploadImage } from '../../lib/upload'
import { useToast } from '../../lib/toast'
import { TextField, TextArea, Toggle, Button } from '../ui/Field'

const EMPTY = {
  title: '', description: '', long_description: '', problem: '', solution: '',
  challenges: '', outcome: '', category: '', year: String(new Date().getFullYear()),
  technologies: '', live_url: '', github_url: '', featured: true, image_url: '', features: '',
}

export default function ProjectsAdmin() {
  const { data: projects, loading, refetch } = useAsync(listProjects, [])
  const [editing, setEditing] = useState(null) // null = list view, 'new' or project object
  const { push } = useToast()

  if (editing) {
    return (
      <ProjectForm
        project={editing === 'new' ? null : editing}
        onDone={() => {
          setEditing(null)
          refetch()
        }}
        onCancel={() => setEditing(null)}
      />
    )
  }

  async function move(id, dir) {
    const ids = projects.map((p) => p.id)
    const idx = ids.indexOf(id)
    const swap = idx + dir
    if (swap < 0 || swap >= ids.length) return
    ;[ids[idx], ids[swap]] = [ids[swap], ids[idx]]
    await reorderProjects(ids)
    refetch()
  }

  async function toggleFeatured(p) {
    await updateProject(p.id, { featured: !p.featured })
    refetch()
  }

  async function remove(p) {
    if (!confirm(`Delete "${p.title}"? This cannot be undone.`)) return
    await deleteProject(p.id)
    push('Project deleted.')
    refetch()
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="font-mono text-xs tracking-[0.16em] uppercase text-(--color-accent) mb-2">Projects</p>
          <h1 className="font-display text-4xl text-(--color-text)">Manage Projects</h1>
        </div>
        <Button onClick={() => setEditing('new')}>
          <Plus size={15} /> Add Project
        </Button>
      </div>

      {loading && <p className="text-(--color-text-faint)">Loading…</p>}

      <div className="border border-(--color-line) divide-y divide-(--color-line-soft)">
        {(projects || []).map((p, i) => (
          <div key={p.id} className="flex items-center gap-4 px-5 py-4">
            <div className="flex flex-col gap-1 shrink-0">
              <button onClick={() => move(p.id, -1)} disabled={i === 0} className="text-(--color-text-faint) hover:text-(--color-accent) disabled:opacity-20">
                <ArrowUp size={14} />
              </button>
              <button onClick={() => move(p.id, 1)} disabled={i === projects.length - 1} className="text-(--color-text-faint) hover:text-(--color-accent) disabled:opacity-20">
                <ArrowDown size={14} />
              </button>
            </div>

            <button onClick={() => setEditing(p)} className="flex-1 min-w-0 text-left">
              <p className="text-(--color-text) truncate">{p.title}</p>
              <p className="text-xs text-(--color-text-faint) truncate">{p.category} · {p.year} · /{p.slug}</p>
            </button>

            <button
              onClick={() => toggleFeatured(p)}
              title="Toggle featured"
              className={p.featured ? 'text-(--color-accent)' : 'text-(--color-text-faint)'}
            >
              <Star size={16} fill={p.featured ? 'currentColor' : 'none'} strokeWidth={1.5} />
            </button>
            <button onClick={() => remove(p)} className="text-(--color-text-faint) hover:text-red-400">
              <Trash2 size={16} strokeWidth={1.5} />
            </button>
          </div>
        ))}
        {!loading && (!projects || projects.length === 0) && (
          <p className="px-5 py-10 text-center text-(--color-text-faint) text-sm">
            No projects yet — add your first one.
          </p>
        )}
      </div>
    </div>
  )
}

function ProjectForm({ project, onDone, onCancel }) {
  const [form, setForm] = useState(() =>
    project
      ? {
          ...EMPTY,
          ...project,
          technologies: (project.technologies || []).join(', '),
          features: (project.features || []).join('\n'),
        }
      : EMPTY
  )
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const { push } = useToast()

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleImage(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const url = await uploadImage('project-images', file)
      set('image_url', url)
    } catch (err) {
      push(err.message || 'Upload failed.', 'error')
    } finally {
      setUploading(false)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    const payload = {
      ...form,
      technologies: form.technologies.split(',').map((t) => t.trim()).filter(Boolean),
      features: form.features.split('\n').map((t) => t.trim()).filter(Boolean),
    }
    try {
      if (project) {
        await updateProject(project.id, payload)
        push('Project updated.')
      } else {
        await createProject(payload)
        push('Project created.')
      }
      onDone()
    } catch (err) {
      push(err.message || 'Could not save project.', 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-2xl">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-display text-4xl text-(--color-text)">
          {project ? 'Edit Project' : 'New Project'}
        </h1>
        <button onClick={onCancel} className="text-(--color-text-faint) hover:text-(--color-text)">
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-(--color-text-faint) mb-2">
            Project Image
          </span>
          <div className="flex items-center gap-4">
            <div className="h-20 w-28 border border-(--color-line) overflow-hidden bg-(--color-bg-raised) shrink-0">
              {form.image_url && <img src={form.image_url} alt="" className="h-full w-full object-cover" />}
            </div>
            <label className="inline-flex items-center gap-2 border border-(--color-line) px-4 py-2.5 text-sm cursor-pointer hover:border-(--color-accent) transition-colors">
              <Upload size={14} /> {uploading ? 'Uploading…' : 'Upload'}
              <input type="file" accept="image/*" className="hidden" onChange={handleImage} disabled={uploading} />
            </label>
          </div>
        </div>

        <TextField label="Title" required value={form.title} onChange={(e) => set('title', e.target.value)} />
        <TextField label="Slug (auto if left blank)" value={form.slug || ''} onChange={(e) => set('slug', e.target.value)} placeholder="my-project" />
        <TextArea label="Short Description" required rows={2} value={form.description} onChange={(e) => set('description', e.target.value)} />
        <TextArea label="Long Description / Overview" rows={3} value={form.long_description} onChange={(e) => set('long_description', e.target.value)} />
        <TextArea label="Problem" rows={2} value={form.problem} onChange={(e) => set('problem', e.target.value)} />
        <TextArea label="Solution" rows={2} value={form.solution} onChange={(e) => set('solution', e.target.value)} />
        <TextArea label="Features (one per line)" rows={3} value={form.features} onChange={(e) => set('features', e.target.value)} />
        <TextArea label="Challenges" rows={2} value={form.challenges} onChange={(e) => set('challenges', e.target.value)} />
        <TextArea label="Outcome" rows={2} value={form.outcome} onChange={(e) => set('outcome', e.target.value)} />

        <div className="grid grid-cols-2 gap-4">
          <TextField label="Category" value={form.category} onChange={(e) => set('category', e.target.value)} />
          <TextField label="Year" value={form.year} onChange={(e) => set('year', e.target.value)} />
        </div>
        <TextField label="Technologies (comma separated)" value={form.technologies} onChange={(e) => set('technologies', e.target.value)} placeholder="React, Supabase, AI" />
        <div className="grid grid-cols-2 gap-4">
          <TextField label="Live Demo URL" value={form.live_url} onChange={(e) => set('live_url', e.target.value)} />
          <TextField label="GitHub URL" value={form.github_url} onChange={(e) => set('github_url', e.target.value)} />
        </div>

        <Toggle label="Featured on homepage" checked={!!form.featured} onChange={(v) => set('featured', v)} />

        <div className="flex gap-3 pt-2">
          <Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save Project'}</Button>
          <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        </div>
      </form>
    </div>
  )
}
