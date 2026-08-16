import Reveal from '../components/Reveal'
import SectionLabel from '../components/SectionLabel'
import ProjectCard from '../components/ProjectCard'
import { useAsync } from '../hooks/useAsync'
import { listProjects } from '../lib/store'

export default function Projects() {
  const { data: projects, loading } = useAsync(() => listProjects(), [])

  return (
    <div className="pt-[76px] min-h-screen">
      <section className="max-w-[1600px] mx-auto px-6 md:px-10 py-20 md:py-28">
        <Reveal>
          <SectionLabel index="// 05" title="Full Archive" />
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-4 font-display text-5xl md:text-7xl text-(--color-text)">All Projects</h1>
        </Reveal>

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
              No projects yet. Add one from the admin dashboard.
            </p>
          )}
          {!loading &&
            projects?.map((project, i) => <ProjectCard key={project.id} project={project} index={i} />)}
        </div>
      </section>
    </div>
  )
}
