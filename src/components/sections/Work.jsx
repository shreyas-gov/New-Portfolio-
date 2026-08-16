import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from '../Reveal'
import SectionLabel from '../SectionLabel'
import ProjectCard from '../ProjectCard'
import { useAsync } from '../../hooks/useAsync'
import { listProjects } from '../../lib/store'

export default function Work() {
  const { data: projects, loading } = useAsync(() => listProjects({ featuredOnly: true }), [])

  return (
    <section id="work" className="relative py-28 md:py-36 border-t border-(--color-line-soft)">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <Reveal>
              <SectionLabel index="// 05" title="Selected Work" />
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-4 font-display text-4xl md:text-6xl text-(--color-text)">
                Things I've built.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Link
              to="/projects"
              data-cursor="link"
              className="hidden md:inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-(--color-text-dim) hover:text-(--color-accent) transition-colors"
            >
              View all projects <ArrowRight size={14} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14">
          {loading && (
            <div className="space-y-6">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-32 bg-(--color-bg-raised) animate-pulse border-t border-(--color-line-soft)" />
              ))}
            </div>
          )}
          {!loading && (!projects || projects.length === 0) && (
            <p className="py-16 text-center text-(--color-text-faint) border-t border-(--color-line-soft)">
              Projects will appear here once added from the admin dashboard.
            </p>
          )}
          {!loading &&
            projects?.map((project, i) => <ProjectCard key={project.id} project={project} index={i} />)}
        </div>

        <div className="mt-10 md:hidden">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] uppercase text-(--color-text-dim)"
          >
            View all projects <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )
}
