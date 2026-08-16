import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-5 px-6 text-center">
      <p className="font-mono text-xs tracking-[0.2em] text-(--color-accent)">404</p>
      <h1 className="font-display text-5xl text-(--color-text)">Page not found</h1>
      <p className="text-(--color-text-dim)">The page you're looking for doesn't exist.</p>
      <Link to="/" className="mt-4 text-(--color-accent) border-b border-(--color-accent) pb-1">
        Back to home
      </Link>
    </div>
  )
}
