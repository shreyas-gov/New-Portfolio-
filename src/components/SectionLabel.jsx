export default function SectionLabel({ index, title }) {
  return (
    <div className="flex items-center gap-4 mb-6">
      {index && <span className="font-mono text-xs text-(--color-accent)">{index}</span>}
      <span className="font-mono text-xs tracking-[0.24em] text-(--color-text-dim) uppercase">{title}</span>
      <span className="h-px flex-1 bg-(--color-line-soft)" />
    </div>
  )
}
