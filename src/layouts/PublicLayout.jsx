import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Nav from '../components/Nav'
import Footer from '../components/Footer'
import CustomCursor from '../components/CustomCursor'
import { useAppliedTheme } from '../lib/applyTheme'

export default function PublicLayout() {
  const location = useLocation()
  useAppliedTheme()

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash)
      if (el) {
        requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }))
        return
      }
    }
    window.scrollTo({ top: 0 })
  }, [location.pathname, location.hash])

  return (
    <div className="relative bg-(--color-bg) text-(--color-text) min-h-screen">
      <div className="grain" aria-hidden="true" />
      <CustomCursor />
      <Nav />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
