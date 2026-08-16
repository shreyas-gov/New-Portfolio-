import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Github } from '../components/BrandIcons'
import Reveal from '../components/Reveal'
import { useAsync } from '../hooks/useAsync'
import { getProject } from '../lib/store'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { data: project, loading, error } = useAsync(() => getProject(slug), [slug])

  if (loading) {
    return <div className="pt-[76px] min-h-screen" />
  }

  if (error || !project) {
    return (
      <div className="pt-[76px] min-h-[70vh] flex flex-col items-center justify-center gap-4 px-6 text-center">
        <p className="font-display text-4xl text-(--color-text)">Project not found</p>
        <Link to="/projects" className="text-(--color-accent) inline-flex items-center gap-2">
          <ArrowLeft size={16} /> Back to projects
        </Link>
      </div>
    )
  }

  return (
    <motion.article
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="pt-[76px]"
    >
      <section className="relative h-[52vh] md:h-[64vh] overflow-hidden border-b border-(--color-line-soft)">
        {project.image_url ? (
          <img src={project.image_url} alt={project.title} className="h-full w-full object-cover" />
        ) : (
          <div
            className="h-full w-full"
            style={{ background: 'linear-gradient(135deg, rgba(201,168,118,0.14), rgba(10,9,8,0.9))' }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-(--color-bg) via-(--color-bg)/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 max-w-[1600px] mx-auto px-6 md:px-10 pb-10">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-(--color-text-dim) hover:text-(--color-accent) mb-6"
          >
            <ArrowLeft size={14} /> All Projects
          </Link>
          <h1 className="font-display text-5xl md:text-7xl text-(--color-text)">{project.title}</h1>
          <p className="mt-3 font-mono text-xs tracking-[0.14em] uppercase text-(--color-text-dim)">
            {project.category} · {project.year}
          </p>
        </div>
      </section>

      <section className="max-w-[1600px] mx-auto px-6 md:px-10 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-14">
          <Reveal>
            <Field title="Overview" text={project.long_description || project.description} />
          </Reveal>
          {project.problem && (
            <Reveal>
              <Field title="Problem" text={project.problem} />
            </Reveal>
          )}
          {project.solution && (
            <Reveal>
              <Field title="Solution" text={project.solution} />
            </Reveal>
          )}
          {project.features?.length > 0 && (
            <Reveal>
              <p className="font-mono text-xs tracking-[0.16em] uppercase text-(--color-accent) mb-4">
                Features
              </p>
              <ul className="space-y-3">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-(--color-text-dim)">
                    <span className="mt-2 h-1 w-1 rounded-full bg-(--color-accent) shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
          {project.challenges && (
            <Reveal>
              <Field title="Challenges" text={project.challenges} />
            </Reveal>
          )}
          {project.outcome && (
            <Reveal>
              <Field title="Outcome" text={project.outcome} />
            </Reveal>
          )}
        </div>

        <div className="lg:col-span-4">
          <Reveal className="sticky top-24 border border-(--color-line) p-6 space-y-6">
            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-(--color-text-faint) mb-3">
                Technology Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {(project.technologies || []).map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] tracking-[0.1em] uppercase text-(--color-text-dim) border border-(--color-line) px-2 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-2 border-t border-(--color-line-soft)">
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between border border-(--color-line) px-4 py-3 text-sm text-(--color-text) hover:border-(--color-accent) hover:text-(--color-accent) transition-colors"
                >
                  Live Demo <ArrowUpRight size={15} />
                </a>
              )}
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between border border-(--color-line) px-4 py-3 text-sm text-(--color-text) hover:border-(--color-accent) hover:text-(--color-accent) transition-colors"
                >
                  GitHub <Github size={15} />
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </motion.article>
  )
}

function Field({ title, text }) {
  return (
    <div>
      <p className="font-mono text-xs tracking-[0.16em] uppercase text-(--color-accent) mb-3">{title}</p>
      <p className="text-(--color-text-dim) leading-relaxed max-w-2xl">{text}</p>
    </div>
  )
}
