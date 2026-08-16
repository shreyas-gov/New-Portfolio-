import { motion } from 'framer-motion'
import { Guitar, Gamepad2 } from 'lucide-react'
import Reveal from '../Reveal'
import SectionLabel from '../SectionLabel'
import { useAsync } from '../../hooks/useAsync'
import { listInterests } from '../../lib/store'

const ICONS = { guitar: Guitar, gamepad: Gamepad2 }

export default function BeyondCode() {
  const { data: interests } = useAsync(listInterests, [])

  return (
    <section id="beyond" className="relative py-28 md:py-36 border-t border-(--color-line-soft)">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        <Reveal>
          <SectionLabel index="// 04" title="Beyond Code" />
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-4 font-display text-4xl md:text-6xl text-(--color-text)">
            What keeps me sharp.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          {(interests || []).map((interest, i) => {
            const Icon = ICONS[interest.icon] || Guitar
            return (
              <Reveal key={interest.id} delay={i * 0.1} y={30}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden border border-(--color-line) bg-(--color-bg-raised) p-8 md:p-10 min-h-[280px] flex flex-col justify-between"
                >
                  <div
                    className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full opacity-[0.06]"
                    style={{ background: 'radial-gradient(circle, var(--color-accent), transparent 70%)' }}
                  />
                  <div className="flex items-center justify-between">
                    <Icon size={30} strokeWidth={1.2} className="text-(--color-accent)" />
                    <span className="font-mono text-[10px] tracking-[0.16em] text-(--color-text-faint) uppercase">
                      0{i + 1}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display text-3xl md:text-4xl text-(--color-text) mb-3">
                      {interest.title}
                    </h3>
                    <p className="text-(--color-text-dim) leading-relaxed max-w-sm">{interest.text}</p>
                  </div>
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
