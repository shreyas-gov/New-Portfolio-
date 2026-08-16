import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, User, FolderKanban, Sparkles, Link2, Heart, Mail, Palette, LogOut, ExternalLink,
} from 'lucide-react'
import { useAuth } from '../lib/auth'

const LINKS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/profile', label: 'Profile', icon: User },
  { to: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { to: '/admin/skills', label: 'Skills', icon: Sparkles },
  { to: '/admin/links', label: 'Links', icon: Link2 },
  { to: '/admin/interests', label: 'Interests', icon: Heart },
  { to: '/admin/contact', label: 'Contact', icon: Mail },
  { to: '/admin/theme', label: 'Theme', icon: Palette },
]

export default function AdminLayout() {
  const { signOut, user, isDemo } = useAuth()
  const navigate = useNavigate()

  async function handleSignOut() {
    await signOut()
    navigate('/admin/login')
  }

  return (
    <div className="min-h-screen bg-(--color-bg) text-(--color-text) flex">
      <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-(--color-line-soft) h-screen sticky top-0">
        <div className="px-6 py-6 border-b border-(--color-line-soft)">
          <p className="font-display text-2xl">SG Admin</p>
          <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-(--color-text-faint) mt-1">
            {isDemo ? 'Local demo mode' : 'Live'}
          </p>
        </div>

        <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
          {LINKS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 text-sm rounded-sm transition-colors ${
                  isActive
                    ? 'bg-(--color-bg-raised) text-(--color-accent)'
                    : 'text-(--color-text-dim) hover:text-(--color-text) hover:bg-(--color-bg-raised)'
                }`
              }
            >
              <Icon size={16} strokeWidth={1.6} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="px-3 py-5 border-t border-(--color-line-soft) space-y-1">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 px-3.5 py-2.5 text-sm text-(--color-text-dim) hover:text-(--color-text)"
          >
            <ExternalLink size={16} strokeWidth={1.6} /> View site
          </a>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-3 px-3.5 py-2.5 text-sm text-(--color-text-dim) hover:text-red-400 w-full text-left"
          >
            <LogOut size={16} strokeWidth={1.6} /> Sign out
          </button>
          <p className="px-3.5 pt-2 text-xs text-(--color-text-faint) truncate">{user?.email}</p>
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <MobileTabs />
        <main className="max-w-6xl mx-auto px-5 md:px-10 py-8 md:py-12">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

function MobileTabs() {
  return (
    <div className="md:hidden sticky top-0 z-40 bg-(--color-bg) border-b border-(--color-line-soft) overflow-x-auto no-scrollbar">
      <div className="flex gap-1 px-3 py-3 min-w-max">
        {LINKS.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `px-3 py-1.5 text-xs font-mono uppercase tracking-wide whitespace-nowrap rounded-sm ${
                isActive ? 'bg-(--color-bg-raised) text-(--color-accent)' : 'text-(--color-text-dim)'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </div>
    </div>
  )
}
