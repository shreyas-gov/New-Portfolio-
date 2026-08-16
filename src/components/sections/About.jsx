import Reveal from '../Reveal'
import SectionLabel from '../SectionLabel'
import { useAsync } from '../../hooks/useAsync'
import { getProfile } from '../../lib/store'

export default function About() {
  const { data: profile } = useAsync(getProfile, [])

  return (
    <section id="about" className="relative py-28 md:py-36 border-t border-(--color-line-soft)">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        <Reveal>
          <SectionLabel index="// 02" title="About Me" />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 mt-10">
          <Reveal className="lg:col-span-8" y={30}>
            <h2 className="font-display text-[10vw] sm:text-6xl lg:text-7xl leading-[1] text-(--color-text) text-balance">
              I code. I build.
              <br />
              <span className="text-(--color-text-faint)">I experiment.</span>
            </h2>
          </Reveal>

          <Reveal className="lg:col-span-4 flex flex-col justify-end" delay={0.15}>
            <p className="text-(--color-text-dim) leading-relaxed">
              {profile?.bio ||
                "I'm a passionate developer who enjoys building modern web experiences, exploring new technologies and turning ideas into real-world products."}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6 font-mono text-[11px] tracking-[0.14em] uppercase text-(--color-text-faint)">
              <div>
                <p className="text-(--color-accent) mb-1">Based in</p>
                <p>{profile?.location || 'India'}</p>
              </div>
              <div>
                <p className="text-(--color-accent) mb-1">Focus</p>
                <p>Web &amp; Product</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
