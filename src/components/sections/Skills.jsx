import { motion } from 'framer-motion'
import {
  Code2, Palette, Braces, Zap, Database, Sparkles, FileCode2,
} from 'lucide-react'
import Reveal, { Stagger, StaggerItem } from '../Reveal'
import SectionLabel from '../SectionLabel'
import { useAsync } from '../../hooks/useAsync'
import { listSkills } from '../../lib/store'

const ICONS = {
  html: Code2,
  css: Palette,
  javascript: Braces,
  react: Sparkles,
  vite: Zap,
  supabase: Database,
  'vibe coding': Sparkles,
  python: FileCode2,
}

export default function Skills() {
  const { data: skills } = useAsync(listSkills, [])

  return (
    <section id="skills" className="relative py-28 md:py-36 border-t border-(--color-line-soft)">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        <Reveal>
          <SectionLabel index="// 03" title="Capabilities" />
        </Reveal>

        <Reveal delay={0.05} className="max-w-2xl">
          <p className="mt-4 text-(--color-text-dim) leading-relaxed">
            Tools I reach for when turning an idea into something people can actually use.
          </p>
        </Reveal>

        <Stagger className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-px bg-(--color-line-soft)">
          {(skills || []).map((skill) => {
            const Icon = ICONS[skill.name.toLowerCase()] || Code2
            return (
              <StaggerItem key={skill.id}>
                <motion.div
                  whileHover={{ backgroundColor: 'rgba(201,168,118,0.05)' }}
                  className="group relative bg-(--color-bg) h-40 md:h-48 flex flex-col justify-between p-5 md:p-6 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <Icon
                      size={22}
                      strokeWidth={1.4}
                      className="text-(--color-text-dim) group-hover:text-(--color-accent) transition-colors"
                    />
                    <span className="font-mono text-[10px] text-(--color-text-faint)">
                      {String(skill.sort_order).padStart(2, '0')}
                    </span>
                  </div>
                  <div>
                    <p className="font-display text-2xl md:text-3xl text-(--color-text) group-hover:text-(--color-accent) transition-colors">
                      {skill.name}
                    </p>
                    {skill.category && (
                      <p className="mt-1 font-mono text-[10px] tracking-[0.14em] uppercase text-(--color-text-faint)">
                        {skill.category}
                      </p>
                    )}
                  </div>
                </motion.div>
              </StaggerItem>
            )
          })}
        </Stagger>
      </div>
    </section>
  )
}
