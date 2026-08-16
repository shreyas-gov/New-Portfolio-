import { useEffect } from 'react'
import { getSettings } from './store'

// Applies the admin-configured theme (background/text/accent/animation
// intensity) as CSS custom properties on :root, so changes made in
// /admin/theme take effect across the whole public site without a rebuild.
export function useAppliedTheme() {
  useEffect(() => {
    let cancelled = false
    getSettings()
      .then((settings) => {
        if (cancelled || !settings?.theme) return
        const root = document.documentElement
        const { background, text, accent, animation_intensity } = settings.theme
        if (background) root.style.setProperty('--color-bg', background)
        if (text) root.style.setProperty('--color-text', text)
        if (accent) root.style.setProperty('--color-accent', accent)
        if (animation_intensity) {
          const scale = animation_intensity === 'minimal' ? '0.4' : animation_intensity === 'high' ? '1.4' : '1'
          root.style.setProperty('--motion-scale', scale)
        }
      })
      .catch(() => {
        /* fall back to CSS defaults defined in styles/index.css */
      })
    return () => {
      cancelled = true
    }
  }, [])
}
