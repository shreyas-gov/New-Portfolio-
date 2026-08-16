// lucide-react removed brand/logo glyphs (Github, Linkedin, Instagram, etc.)
// in recent versions. These small outline replacements keep the same
// call signature (size, className, strokeWidth) so they drop in anywhere
// a lucide icon was used.

function Base({ size = 16, className = '', children, viewBox = '0 0 24 24' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox={viewBox}
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {children}
    </svg>
  )
}

export function Github({ size, className, strokeWidth = 1.5 }) {
  return (
    <Base size={size} className={className}>
      <path
        d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.4 9.4 0 0 1 5 0c1.9-1.29 2.74-1.02 2.74-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.85-2.34 4.7-4.57 4.94.36.32.68.94.68 1.9v2.82c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Base>
  )
}

export function Linkedin({ size, className, strokeWidth = 1.5 }) {
  return (
    <Base size={size} className={className}>
      <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M7.5 10v6.5M7.5 7.5v.01M12 16.5V13c0-1.1.9-2 2-2s2 .9 2 2v3.5M12 12v4.5" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </Base>
  )
}

export function Instagram({ size, className, strokeWidth = 1.5 }) {
  return (
    <Base size={size} className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth={strokeWidth} />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </Base>
  )
}

export function Youtube({ size, className, strokeWidth = 1.5 }) {
  return (
    <Base size={size} className={className}>
      <rect x="2.5" y="6" width="19" height="12" rx="3.5" stroke="currentColor" strokeWidth={strokeWidth} />
      <path d="M10.5 9.5v5l4.5-2.5-4.5-2.5Z" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />
    </Base>
  )
}

export function Twitter({ size, className, strokeWidth = 1.5 }) {
  return (
    <Base size={size} className={className}>
      <path
        d="M4 4l7.2 9.6L4.4 20H6.7l5.8-5.9L17 20h3l-7.5-10L19.6 4h-2.3l-5.3 5.5L7 4H4Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    </Base>
  )
}

export function Discord({ size, className, strokeWidth = 1.5 }) {
  return (
    <Base size={size} className={className}>
      <path
        d="M8 5.5c-2.5.7-4 2.1-4 2.1s-1.5 3.4-1.5 8.8c0 0 1.3 1.7 4.5 1.9l.8-1.3c-1.4-.4-2.1-1-2.1-1s.2.1.5.3c0 0 1.9 1 5.3 1s5.3-1 5.3-1l.5-.3s-.7.6-2.1 1l.8 1.3c3.2-.2 4.5-1.9 4.5-1.9 0-5.4-1.5-8.8-1.5-8.8s-1.5-1.4-4-2.1l-.4.9s1.7.5 3.1 1.5c0 0-2.2-1.4-5.9-1.4s-5.9 1.4-5.9 1.4c1.4-1 3.1-1.5 3.1-1.5L8 5.5Z"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <circle cx="9" cy="13" r="1.2" fill="currentColor" />
      <circle cx="15" cy="13" r="1.2" fill="currentColor" />
    </Base>
  )
}
