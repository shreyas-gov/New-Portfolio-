export function TextField({ label, hint, ...props }) {
  return (
    <label className="block">
      <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-(--color-text-faint) mb-2">
        {label}
      </span>
      <input
        {...props}
        className="w-full bg-(--color-bg-raised) border border-(--color-line) px-3.5 py-2.5 text-sm text-(--color-text) placeholder:text-(--color-text-faint) focus:border-(--color-accent) outline-none transition-colors"
      />
      {hint && <span className="block mt-1.5 text-xs text-(--color-text-faint)">{hint}</span>}
    </label>
  )
}

export function TextArea({ label, hint, rows = 4, ...props }) {
  return (
    <label className="block">
      <span className="block font-mono text-[10px] tracking-[0.14em] uppercase text-(--color-text-faint) mb-2">
        {label}
      </span>
      <textarea
        rows={rows}
        {...props}
        className="w-full bg-(--color-bg-raised) border border-(--color-line) px-3.5 py-2.5 text-sm text-(--color-text) placeholder:text-(--color-text-faint) focus:border-(--color-accent) outline-none transition-colors resize-y"
      />
      {hint && <span className="block mt-1.5 text-xs text-(--color-text-faint)">{hint}</span>}
    </label>
  )
}

export function Toggle({ label, checked, onChange }) {
  return (
    <label className="flex items-center justify-between gap-4 cursor-pointer py-1">
      <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-(--color-text-faint)">
        {label}
      </span>
      <button
        type="button"
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-full transition-colors shrink-0 ${
          checked ? 'bg-(--color-accent)' : 'bg-(--color-line)'
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-(--color-bg) transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0.5'
          }`}
        />
      </button>
    </label>
  )
}

export function Button({ variant = 'primary', className = '', ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none'
  const variants = {
    primary: 'bg-(--color-accent) text-(--color-bg) hover:opacity-90',
    ghost: 'border border-(--color-line) text-(--color-text) hover:border-(--color-accent)',
    danger: 'border border-red-900/60 text-red-400 hover:border-red-500 hover:text-red-300',
  }
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />
}
