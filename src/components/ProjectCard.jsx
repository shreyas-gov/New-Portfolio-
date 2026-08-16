import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export default function ProjectCard({ project, index }) {
  return (
    <Link to={`/projects/${project.slug}`} data-cursor="project" className="group block">
      <motion.div
        whileHover="hover"
        className="relative overflow-hidden border-t border-(--color-line-soft) py-8 md:py-10"
      >
        <div className="flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
          <span className="font-mono text-xs text-(--color-text-faint) md:w-14 shrink-0">
            {String(index + 1).padStart(2, '0')}
          </span>

          <div className="relative h-44 w-full md:h-32 md:w-52 shrink-0 overflow-hidden bg-(--color-bg-raised) border border-(--color-line-soft)">
            {project.image_url ? (
              <motion.img
                src={project.image_url}
                alt={project.title}
                variants={{ hover: { scale: 1.08 } }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-cover"
              />
            ) : (
              <motion.div
                variants={{ hover: { scale: 1.08 } }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full flex items-center justify-center"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(201,168,118,0.14), rgba(10,9,8,0.4))',
                }}
              >
                <span className="font-display text-3xl text-(--color-accent)/60">
                  {project.title.slice(0, 2).toUpperCase()}
                </span>
              </motion.div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3 className="font-display text-3xl md:text-4xl text-(--color-text) group-hover:text-(--color-accent) transition-colors">
                {project.title}
              </h3>
              <span className="font-mono text-[11px] text-(--color-text-faint)">{project.year}</span>
            </div>
            <p className="mt-2 text-(--color-text-dim) max-w-lg">{project.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {(project.technologies || []).map((t) => (
                <span
                  key={t}
                  className="font-mono text-[10px] tracking-[0.1em] uppercase text-(--color-text-faint) border border-(--color-line) px-2 py-1"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <motion.div
            variants={{ hover: { x: 6, y: -6, borderColor: 'var(--color-accent)' } }}
            transition={{ duration: 0.35 }}
            className="hidden md:flex h-12 w-12 items-center justify-center border border-(--color-line) shrink-0 text-(--color-text-dim) group-hover:text-(--color-accent)"
          >
            <ArrowUpRight size={18} strokeWidth={1.5} />
          </motion.div>
        </div>
      </motion.div>
    </Link>
  )
}
