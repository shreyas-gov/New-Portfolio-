import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (isTouch || reduced) return
    setEnabled(true)

    let ringX = 0, ringY = 0, targetX = 0, targetY = 0
    let raf

    function onMove(e) {
      targetX = e.clientX
      targetY = e.clientY
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${targetX}px, ${targetY}px) translate(-50%,-50%)`
      }
    }

    function loop() {
      ringX += (targetX - ringX) * 0.18
      ringY += (targetY - ringY) * 0.18
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%,-50%)`
      }
      raf = requestAnimationFrame(loop)
    }

    function onOver(e) {
      const el = e.target.closest('[data-cursor]')
      if (!ringRef.current) return
      if (el) {
        const type = el.getAttribute('data-cursor')
        ringRef.current.style.width = type === 'project' ? '84px' : '52px'
        ringRef.current.style.height = type === 'project' ? '84px' : '52px'
        ringRef.current.style.borderColor = 'var(--color-accent)'
        ringRef.current.style.background = type === 'project' ? 'rgba(201,168,118,0.08)' : 'transparent'
      } else {
        ringRef.current.style.width = '34px'
        ringRef.current.style.height = '34px'
        ringRef.current.style.borderColor = 'var(--color-text-dim)'
        ringRef.current.style.background = 'transparent'
      }
    }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(raf)
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <div ref={ringRef} className="cursor-ring hidden md:block" />
      <div ref={dotRef} className="cursor-dot hidden md:block" />
    </>
  )
}
