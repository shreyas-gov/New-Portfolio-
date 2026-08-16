import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import MagneticLink from '../MagneticLink'
import portrait from '../../assets/hero-portrait.jpg'
import { useAsync } from '../../hooks/useAsync'
import { getProfile } from '../../lib/store'

const easeOut = [0.22, 1, 0.36, 1]

export default function Hero() {
  const { data: profile } = useAsync(getProfile, [])

  const name = (profile?.name || 'Shreyas Uday Govalkar').split(' ')
  const first = name[0]
  const rest = name.slice(1).join(' ')

  return (
    <section id="home" className="relative min-h-[100svh] w-full overflow-hidden pt-[76px]">
      <div className="pointer-events-none absolute inset-0 z-0 opacity-70">
        <motion.div
          initial={{ opacity: 0, scaleY: 0.6 }}
          animate={{ opacity: 1, scaleY: 1 }}
          transition={{ duration: 1.6, ease: easeOut }}
          style={{
            position: 'absolute',
            top: '-10%',
            left: '4%',
            width: '38%',
            height: '130%',
            background: 'linear-gradient(100deg, rgba(201,168,118,0.05), transparent 60%)',
            transform: 'skewX(-14deg)',
            transformOrigin: 'top',
          }}
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.3, ease: easeOut }}
          style={{
            position: 'absolute',
            top: '-10%',
            left: '18%',
            width: '10%',
            height: '130%',
            background: 'linear-gradient(100deg, rgba(244,241,234,0.035), transparent 70%)',
            transform: 'skewX(-14deg)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-[1600px] mx-auto h-full grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-10 lg:gap-4 px-6 md:px-10">
        <div className="flex flex-col justify-center py-14 lg:py-0 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: easeOut }}
            className="flex gap-2 font-mono text-[11px] tracking-[0.2em] text-(--color-text-dim) mb-8"
          >
            {['CREATE', 'BUILD', 'INNOVATE'].map((w, i) => (
              <span key={w} className="flex items-center gap-2">
                {i > 0 && <span className="w-1 h-1 rounded-full bg-(--color-accent-dim)" />}
                {w}
              </span>
            ))}
          </motion.div>

          <h1 className="font-display leading-[0.92]">
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: easeOut, delay: 0.1 }}
              className="block text-[16vw] sm:text-[9vw] lg:text-[6.4vw] text-(--color-text)"
            >
              {first}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: easeOut, delay: 0.22 }}
              className="block text-[16vw] sm:text-[9vw] lg:text-[6.4vw] text-(--color-text-faint)"
            >
              {rest}
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-7 font-mono text-[11px] md:text-xs tracking-[0.14em] uppercase text-(--color-accent)"
          >
            {profile?.headline || 'Full-Stack Developer · Creative Technologist · Vibe Coder'}
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-3 h-px w-24 bg-(--color-line)"
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="mt-7 max-w-md text-(--color-text-dim) leading-relaxed"
          >
            {profile?.short_description ||
              'I build interactive digital experiences, modern web applications and ideas that turn into products.'}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.78 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticLink
              href="#work"
              className="group inline-flex items-center gap-2 bg-(--color-text) text-(--color-bg) px-6 py-3.5 text-sm font-medium tracking-wide"
            >
              View Projects
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </MagneticLink>
            <MagneticLink
              href="#contact"
              className="group inline-flex items-center gap-2 border border-(--color-line) text-(--color-text) px-6 py-3.5 text-sm font-medium tracking-wide hover:border-(--color-accent) transition-colors"
            >
              Let's Work Together
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </MagneticLink>
          </motion.div>
        </div>

        <div className="relative order-1 lg:order-2 h-[62vh] sm:h-[72vh] lg:h-[calc(100svh-76px)]">
          <motion.div
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: easeOut }}
            className="absolute inset-0 lg:right-[-2.5vw] overflow-hidden"
          >
            <img
              src={portrait}
              alt="Portrait of Shreyas Uday Govalkar"
              className="h-full w-full object-cover object-[center_18%]"
              style={{ filter: 'saturate(1.02) contrast(1.03)' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-(--color-bg) via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-(--color-bg) via-transparent to-transparent lg:hidden" />
            <div className="absolute inset-0 bg-gradient-to-b from-(--color-bg)/40 via-transparent to-transparent" />
          </motion.div>

          <div className="hidden lg:block absolute top-8 left-8 h-6 w-6 border-t border-l border-(--color-text-dim)/40" />
          <div className="hidden lg:block absolute bottom-8 left-8 h-6 w-6 border-b border-l border-(--color-text-dim)/40" />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="hidden lg:flex absolute top-10 right-6 flex-col items-end gap-1 font-mono text-[10px] tracking-[0.2em] text-(--color-text-dim) uppercase"
          >
            <span className="text-(--color-accent)">// 01</span>
            <span>Portfolio</span>
            <span>2026</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 flex-col gap-1.5"
          >
            {[1, 0.6, 0.35, 0.2].map((o, i) => (
              <span key={i} className="h-2 w-1 bg-(--color-accent)" style={{ opacity: o }} />
            ))}
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="hidden lg:flex absolute bottom-8 left-10 items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-(--color-text-faint) uppercase"
      >
        <span className="h-8 w-px bg-(--color-line)" />
        Scroll
      </motion.div>
    </section>
  )
}
