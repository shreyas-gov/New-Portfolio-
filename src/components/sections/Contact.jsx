import { ArrowRight, Mail, MapPin, CircleDot } from 'lucide-react'
import Reveal from '../Reveal'
import SectionLabel from '../SectionLabel'
import MagneticLink from '../MagneticLink'
import { useAsync } from '../../hooks/useAsync'
import { getSettings } from '../../lib/store'

export default function Contact() {
  const { data: settings } = useAsync(getSettings, [])
  const email = settings?.hiring_email || 'hello@shreyasgovalkar.dev'

  return (
    <section id="contact" className="relative py-28 md:py-40 border-t border-(--color-line-soft)">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        <Reveal>
          <SectionLabel index="// 06" title="Let's Build Something" />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10 items-end">
          <Reveal className="lg:col-span-8" y={30}>
            <h2 className="font-display text-[11vw] sm:text-6xl lg:text-7xl leading-[1] text-(--color-text) text-balance">
              Have a project
              <br />
              <span className="text-(--color-text-faint)">in mind?</span>
            </h2>
            <p className="mt-8 max-w-lg text-(--color-text-dim) leading-relaxed">
              I'm always open to discussing new projects, creative ideas or opportunities to be
              part of something interesting.
            </p>
            <MagneticLink
              href={`mailto:${email}`}
              className="group mt-10 inline-flex items-center gap-3 border-b border-(--color-text) pb-2 text-lg text-(--color-text)"
            >
              Start a Conversation
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1.5" />
            </MagneticLink>
          </Reveal>

          <Reveal className="lg:col-span-4 flex flex-col gap-6" delay={0.15}>
            <ContactRow icon={Mail} label="Email" value={email} />
            <ContactRow icon={MapPin} label="Location" value={settings?.location || 'India'} />
            <ContactRow
              icon={CircleDot}
              label="Availability"
              value={settings?.availability_message || 'Available for work'}
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ContactRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-4 border-t border-(--color-line-soft) pt-5">
      <Icon size={16} strokeWidth={1.5} className="mt-1 text-(--color-accent)" />
      <div>
        <p className="font-mono text-[10px] tracking-[0.16em] uppercase text-(--color-text-faint)">{label}</p>
        <p className="mt-1 text-(--color-text)">{value}</p>
      </div>
    </div>
  )
}
