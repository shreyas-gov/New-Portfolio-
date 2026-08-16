import { supabase, isSupabaseConfigured } from './supabase'
import {
  seedProfile,
  seedSkills,
  seedProjects,
  seedInterests,
  seedLinks,
  seedSettings,
} from '../data/seed'

// ---------------------------------------------------------------------
// Demo store: mirrors the Supabase schema so the admin panel and public
// site are fully clickable/editable even before a real Supabase project
// is wired up. Swap VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY in and
// every call below transparently switches to real Postgres queries —
// no component code needs to change.
// ---------------------------------------------------------------------

const LS_KEY = 'sg_portfolio_demo_v1'

function readLocal() {
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (raw) return JSON.parse(raw)
  } catch (_e) {
    /* ignore corrupt local state */
  }
  const initial = {
    profile: seedProfile,
    skills: seedSkills,
    projects: seedProjects,
    interests: seedInterests,
    links: seedLinks,
    settings: seedSettings,
  }
  localStorage.setItem(LS_KEY, JSON.stringify(initial))
  return initial
}

function writeLocal(data) {
  localStorage.setItem(LS_KEY, JSON.stringify(data))
}

function uid(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
}

function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

// ---------- READ ----------

export async function getProfile() {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('profiles').select('*').single()
    if (error) throw error
    return data
  }
  return readLocal().profile
}

export async function listSkills() {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('skills').select('*').order('sort_order')
    if (error) throw error
    return data
  }
  return [...readLocal().skills].sort((a, b) => a.sort_order - b.sort_order)
}

export async function listProjects({ featuredOnly = false } = {}) {
  if (isSupabaseConfigured) {
    let q = supabase.from('projects').select('*').order('sort_order')
    if (featuredOnly) q = q.eq('featured', true)
    const { data, error } = await q
    if (error) throw error
    return data
  }
  const items = [...readLocal().projects].sort((a, b) => a.sort_order - b.sort_order)
  return featuredOnly ? items.filter((p) => p.featured) : items
}

export async function getProject(slug) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('projects').select('*').eq('slug', slug).single()
    if (error) throw error
    return data
  }
  return readLocal().projects.find((p) => p.slug === slug) || null
}

export async function listInterests() {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('interests').select('*').order('sort_order')
    if (error) throw error
    return data
  }
  return [...readLocal().interests].sort((a, b) => a.sort_order - b.sort_order)
}

export async function getLinks() {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('social_links').select('*').single()
    if (error) throw error
    return data
  }
  return readLocal().links
}

export async function getSettings() {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('site_settings').select('*').single()
    if (error) throw error
    return data
  }
  return readLocal().settings
}

// ---------- WRITE (admin only — protected by RLS in real Supabase) ----------

export async function updateProfile(patch) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('profiles').update(patch).eq('id', 1).select().single()
    if (error) throw error
    return data
  }
  const db = readLocal()
  db.profile = { ...db.profile, ...patch }
  writeLocal(db)
  return db.profile
}

export async function createProject(project) {
  const withDefaults = {
    id: uid('p'),
    slug: project.slug || slugify(project.title || 'untitled'),
    sort_order: project.sort_order ?? 999,
    featured: !!project.featured,
    technologies: project.technologies || [],
    features: project.features || [],
    ...project,
  }
  if (isSupabaseConfigured) {
    const { id: _id, ...rest } = withDefaults
    const { data, error } = await supabase.from('projects').insert(rest).select().single()
    if (error) throw error
    return data
  }
  const db = readLocal()
  db.projects.push(withDefaults)
  writeLocal(db)
  return withDefaults
}

export async function updateProject(id, patch) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('projects').update(patch).eq('id', id).select().single()
    if (error) throw error
    return data
  }
  const db = readLocal()
  db.projects = db.projects.map((p) => (p.id === id ? { ...p, ...patch } : p))
  writeLocal(db)
  return db.projects.find((p) => p.id === id)
}

export async function deleteProject(id) {
  if (isSupabaseConfigured) {
    const { error } = await supabase.from('projects').delete().eq('id', id)
    if (error) throw error
    return true
  }
  const db = readLocal()
  db.projects = db.projects.filter((p) => p.id !== id)
  writeLocal(db)
  return true
}

export async function reorderProjects(orderedIds) {
  if (isSupabaseConfigured) {
    await Promise.all(
      orderedIds.map((id, i) => supabase.from('projects').update({ sort_order: i }).eq('id', id))
    )
    return true
  }
  const db = readLocal()
  db.projects = db.projects
    .map((p) => ({ ...p, sort_order: orderedIds.indexOf(p.id) }))
    .sort((a, b) => a.sort_order - b.sort_order)
  writeLocal(db)
  return true
}

export async function createSkill(skill) {
  const withDefaults = { id: uid('s'), sort_order: 999, ...skill }
  if (isSupabaseConfigured) {
    const { id: _id, ...rest } = withDefaults
    const { data, error } = await supabase.from('skills').insert(rest).select().single()
    if (error) throw error
    return data
  }
  const db = readLocal()
  db.skills.push(withDefaults)
  writeLocal(db)
  return withDefaults
}

export async function updateSkill(id, patch) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('skills').update(patch).eq('id', id).select().single()
    if (error) throw error
    return data
  }
  const db = readLocal()
  db.skills = db.skills.map((s) => (s.id === id ? { ...s, ...patch } : s))
  writeLocal(db)
  return db.skills.find((s) => s.id === id)
}

export async function deleteSkill(id) {
  if (isSupabaseConfigured) {
    const { error } = await supabase.from('skills').delete().eq('id', id)
    if (error) throw error
    return true
  }
  const db = readLocal()
  db.skills = db.skills.filter((s) => s.id !== id)
  writeLocal(db)
  return true
}

export async function createInterest(interest) {
  const withDefaults = { id: uid('i'), sort_order: 999, ...interest }
  if (isSupabaseConfigured) {
    const { id: _id, ...rest } = withDefaults
    const { data, error } = await supabase.from('interests').insert(rest).select().single()
    if (error) throw error
    return data
  }
  const db = readLocal()
  db.interests.push(withDefaults)
  writeLocal(db)
  return withDefaults
}

export async function updateInterest(id, patch) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('interests').update(patch).eq('id', id).select().single()
    if (error) throw error
    return data
  }
  const db = readLocal()
  db.interests = db.interests.map((i) => (i.id === id ? { ...i, ...patch } : i))
  writeLocal(db)
  return db.interests.find((i) => i.id === id)
}

export async function deleteInterest(id) {
  if (isSupabaseConfigured) {
    const { error } = await supabase.from('interests').delete().eq('id', id)
    if (error) throw error
    return true
  }
  const db = readLocal()
  db.interests = db.interests.filter((i) => i.id !== id)
  writeLocal(db)
  return true
}

export async function updateLinks(patch) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('social_links').update(patch).eq('id', 1).select().single()
    if (error) throw error
    return data
  }
  const db = readLocal()
  db.links = { ...db.links, ...patch }
  writeLocal(db)
  return db.links
}

export async function updateSettings(patch) {
  if (isSupabaseConfigured) {
    const { data, error } = await supabase.from('site_settings').update(patch).eq('id', 1).select().single()
    if (error) throw error
    return data
  }
  const db = readLocal()
  db.settings = { ...db.settings, ...patch, theme: { ...db.settings.theme, ...(patch.theme || {}) } }
  writeLocal(db)
  return db.settings
}

export function resetDemoData() {
  localStorage.removeItem(LS_KEY)
  readLocal()
}
