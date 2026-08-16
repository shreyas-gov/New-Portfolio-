import { supabase, isSupabaseConfigured } from './supabase'

// Uploads to Supabase Storage when configured; otherwise inlines the file
// as a data URL so image uploads still work end-to-end in local demo mode.
export async function uploadImage(bucket, file) {
  if (!file) return null

  if (isSupabaseConfigured) {
    const ext = file.name.split('.').pop()
    const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`
    const { error } = await supabase.storage.from(bucket).upload(path, file, { upsert: true })
    if (error) throw error
    const { data } = supabase.storage.from(bucket).getPublicUrl(path)
    return data.publicUrl
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}
