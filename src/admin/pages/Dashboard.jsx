import { Link } from 'react-router-dom'
import { FolderKanban, Sparkles, Link2, User, Plus, Upload } from 'lucide-react'
import { useAsync } from '../../hooks/useAsync'
import { listProjects, listSkills, getLinks, getProfile } from '../../lib/store'

export default function Dashboard() {
  const { data: projects } = useAsync(listProjects, [])
  const { data: skills } = useAsync(listSkills, [])
  const { data: links } = useAsync(getLinks, [])
  const { data: profile } = useAsync(getProfile, [])

  const linkCount = links ? Object.values(links).filter((v) => typeof v === 'string' && v).length : 0
  const featured = projects?.filter((p) => p.featured).length ?? 0

  const stats = [
    { label: 'Total Projects', value: projects?.length ?? '—', icon: FolderKanban },
    { label: 'Featured Projects', value: featured, icon: Sparkles },
    { label: 'Total Skills', value: skills?.length ?? '—', icon: Sparkles },
    { label: 'Social Links', value: linkCount, icon: Link2 },
  ]

  const quickActions = [
    { label: 'Add Project', to: '/admin/projects', icon: Plus },
    { label: 'Edit Profile', to: '/admin/profile', icon: User },
    { label: 'Manage Skills', to: '/admin/skills', icon: Sparkles },
    { label: 'Upload Image', to: '/admin/profile', icon: Upload },
    { label: 'Manage Links', to: '/admin/links', icon: Link2 },
  ]

  return (
    <div>
      <p className="font-mono text-xs tracking-[0.16em] uppercase text-(--color-accent) mb-2">Dashboard</p>
      <h1 className="font-display text-4xl text-(--color-text) mb-1">
        Welcome back{profile?.name ? `, ${profile.name.split(' ')[0]}` : ''}.
      </h1>
      <p className="text-(--color-text-dim) mb-10">
        Profile status: <span className="text-(--color-accent)">{profile ? 'Complete' : 'Loading…'}</span>
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-(--color-line-soft) mb-12">
        {stats.map(({ label, value, icon: Icon }) => (
          <div key={label} className="bg-(--color-bg) p-6">
            <Icon size={18} className="text-(--color-text-dim) mb-4" strokeWidth={1.5} />
            <p className="font-display text-3xl text-(--color-text)">{value}</p>
            <p className="mt-1 font-mono text-[10px] tracking-[0.14em] uppercase text-(--color-text-faint)">
              {label}
            </p>
          </div>
        ))}
      </div>

      <p className="font-mono text-xs tracking-[0.16em] uppercase text-(--color-text-faint) mb-4">
        Quick Actions
      </p>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-12">
        {quickActions.map(({ label, to, icon: Icon }) => (
          <Link
            key={label}
            to={to}
            className="flex flex-col items-center justify-center gap-2 border border-(--color-line) py-6 text-center hover:border-(--color-accent) transition-colors"
          >
            <Icon size={18} className="text-(--color-accent)" strokeWidth={1.5} />
            <span className="text-xs text-(--color-text-dim)">{label}</span>
          </Link>
        ))}
      </div>

      <p className="font-mono text-xs tracking-[0.16em] uppercase text-(--color-text-faint) mb-4">
        Recent Projects
      </p>
      <div className="border border-(--color-line) divide-y divide-(--color-line-soft)">
        {(projects || []).slice(0, 5).map((p) => (
          <div key={p.id} className="flex items-center justify-between px-5 py-4">
            <div>
              <p className="text-(--color-text)">{p.title}</p>
              <p className="text-xs text-(--color-text-faint)">{p.category} · {p.year}</p>
            </div>
            <span className={`font-mono text-[10px] uppercase tracking-wide ${p.featured ? 'text-(--color-accent)' : 'text-(--color-text-faint)'}`}>
              {p.featured ? 'Featured' : 'Draft'}
            </span>
          </div>
        ))}
        {(!projects || projects.length === 0) && (
          <p className="px-5 py-8 text-center text-(--color-text-faint) text-sm">No projects yet.</p>
        )}
      </div>
    </div>
  )
}
