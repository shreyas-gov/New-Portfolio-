import { Mail } from 'lucide-react'
import { Github, Linkedin, Instagram } from './BrandIcons'
import { useAsync } from '../hooks/useAsync'
import { getLinks, getSettings } from '../lib/store'

export default function Footer() {
  const { data: links } = useAsync(getLinks, [])
  const { data: settings } = useAsync(getSettings, [])
  const email = settings?.contact_email

  const socials = [
    { key: 'github', label: 'GitHub', icon: Github, href: links?.github },
    { key: 'linkedin', label: 'LinkedIn', icon: Linkedin, href: links?.linkedin },
    { key: 'instagram', label: 'Instagram', icon: Instagram, href: links?.instagram },
    { key: 'email', label: 'Email', icon: Mail, href: email ? `mailto:${email}` : null },
  ].filter((s) => s.href)

  return (
    <footer className="relative border-t border-(--color-line-soft)">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10 py-14 flex flex-col md:flex-row md:items-end md:justify-between gap-10">
        <div>
          <p className="font-display text-3xl md:text-4xl text-(--color-text)">Shreyas Govalkar</p>
          <p className="mt-3 text-sm text-(--color-text-dim) max-w-xs">
            Built with curiosity, code and caffeine.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex gap-5">
            {socials.map(({ key, label, icon: Icon, href }) => (
              <a
                key={key}
                href={href}
                target={key === 'email' ? undefined : '_blank'}
                rel="noreferrer"
                aria-label={label}
                data-cursor="link"
                className="h-10 w-10 flex items-center justify-center rounded-full border border-(--color-line) text-(--color-text-dim) hover:text-(--color-accent) hover:border-(--color-accent) transition-colors"
              >
                <Icon size={16} strokeWidth={1.5} />
              </a>
            ))}
          </div>
          <p className="font-mono text-[11px] tracking-[0.14em] text-(--color-text-faint) uppercase">
            © 2026 Shreyas Uday Govalkar
          </p>
        </div>
      </div>
    </footer>
  )
}
