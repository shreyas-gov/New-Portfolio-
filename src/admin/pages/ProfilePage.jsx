import { useEffect, useState } from 'react'
import { Upload } from 'lucide-react'
import { useAsync } from '../../hooks/useAsync'
import { getProfile, updateProfile } from '../../lib/store'
import { uploadImage } from '../../lib/upload'
import { useToast } from '../../lib/toast'
import { TextField, TextArea, Toggle, Button } from '../ui/Field'

export default function ProfilePage() {
  const { data: profile, loading } = useAsync(getProfile, [])
  const [form, setForm] = useState(null)
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const { push } = useToast()

  useEffect(() => {
    if (profile) setForm(profile)
  }, [profile])

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleSave(e) {
    e.preventDefault()
    setSaving(true)
    try {
      await updateProfile(form)
      push('Profile updated.')
    } catch (err) {
      push(err.message || 'Could not save profile.', 'error')
    } finally {
      setSaving(false)
    }
  }

  async function handleImage(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const url = await uploadImage('profile-images', file)
      set('profile_image', url)
      push('Image uploaded.')
    } catch (err) {
      push(err.message || 'Upload failed.', 'error')
    } finally {
      setUploading(false)
    }
  }

  if (loading || !form) return <p className="text-(--color-text-faint)">Loading…</p>

  return (
    <div className="max-w-2xl">
      <p className="font-mono text-xs tracking-[0.16em] uppercase text-(--color-accent) mb-2">Profile</p>
      <h1 className="font-display text-4xl text-(--color-text) mb-8">Edit Profile</h1>

      <form onSubmit={handleSave} className="space-y-6">
        <div>
          <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-(--color-text-faint) mb-2">
            Profile Image
          </span>
          <div className="flex items-center gap-4">
            <div className="h-20 w-20 border border-(--color-line) overflow-hidden bg-(--color-bg-raised) shrink-0">
              {form.profile_image && (
                <img src={form.profile_image} alt="Profile" className="h-full w-full object-cover" />
              )}
            </div>
            <label className="inline-flex items-center gap-2 border border-(--color-line) px-4 py-2.5 text-sm cursor-pointer hover:border-(--color-accent) transition-colors">
              <Upload size={14} /> {uploading ? 'Uploading…' : 'Upload'}
              <input type="file" accept="image/*" className="hidden" onChange={handleImage} disabled={uploading} />
            </label>
          </div>
        </div>

        <TextField label="Name" value={form.name || ''} onChange={(e) => set('name', e.target.value)} />
        <TextField label="Headline" value={form.headline || ''} onChange={(e) => set('headline', e.target.value)} />
        <TextArea label="Short Description (hero)" value={form.short_description || ''} onChange={(e) => set('short_description', e.target.value)} rows={2} />
        <TextArea label="Bio (about section)" value={form.bio || ''} onChange={(e) => set('bio', e.target.value)} rows={4} />
        <TextField label="Location" value={form.location || ''} onChange={(e) => set('location', e.target.value)} />
        <TextField label="Resume URL" value={form.resume_url || ''} onChange={(e) => set('resume_url', e.target.value)} placeholder="https://…" />
        <TextArea label="Portfolio Description" value={form.portfolio_description || ''} onChange={(e) => set('portfolio_description', e.target.value)} rows={2} />

        <Toggle label="Available for work" checked={!!form.availability} onChange={(v) => set('availability', v)} />

        <div className="pt-2">
          <Button type="submit" disabled={saving}>{saving ? 'Saving…' : 'Save Changes'}</Button>
        </div>
      </form>
    </div>
  )
}
