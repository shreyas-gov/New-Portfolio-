import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAsync } from '../hooks/useAsync'
import { getProfile } from '../lib/store'

const NAV_LINKS = [
  { label: 'Home', to: '/#home' },
  { label: 'About', to: '/#about' },
  { label: 'Projects', to: '/#work' },
  { label: 'Contact', to: '/#contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { data: profile } = useAsync(getProfile, [])

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location])

  const available = profile?.availability ?? true

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#0a0908]/85 backdrop-blur-md border-b border-(--color-line-soft)' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-[1600px] mx-auto flex items-center justify-between px-6 md:px-10 h-[76px]">
        <Link
          to="/#home"
          data-cursor="link"
          className="font-display text-2xl tracking-wide text-(--color-text) hover:text-(--color-accent) transition-colors"
        >
          SG
        </Link>

        <div className="hidden md:flex items-center gap-10 font-mono text-[11px] tracking-[0.18em] uppercase text-(--color-text-dim)">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.to}
              data-cursor="link"
              className="relative hover:text-(--color-text) transition-colors py-1 group"
            >
              {link.label}
              <span className="absolute left-0 -bottom-0.5 h-px w-0 bg-(--color-accent) group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] uppercase text-(--color-text-dim)">
          <span
            className={`h-[6px] w-[6px] rounded-full ${available ? 'bg-emerald-400' : 'bg-(--color-text-faint)'}`}
            style={available ? { boxShadow: '0 0 8px rgba(52,211,153,0.7)' } : undefined}
          />
          {available ? 'Available for work' : 'Not currently available'}
        </div>

        <button
          aria-label="Toggle menu"
          className="md:hidden text-(--color-text)"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-[#0a0908] border-b border-(--color-line-soft)"
          >
            <div className="flex flex-col px-6 py-6 gap-5 font-mono text-sm tracking-[0.14em] uppercase">
              {NAV_LINKS.map((link) => (
                <a key={link.label} href={link.to} className="text-(--color-text-dim)">
                  {link.label}
                </a>
              ))}
              <div className="flex items-center gap-2 text-(--color-text-dim) pt-2 border-t border-(--color-line-soft)">
                <span className={`h-[6px] w-[6px] rounded-full ${available ? 'bg-emerald-400' : 'bg-(--color-text-faint)'}`} />
                {available ? 'Available for work' : 'Not currently available'}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
