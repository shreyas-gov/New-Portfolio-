import { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// Gentle magnetic pull for primary CTAs. Keeps the effect subtle (max ~10px).
export default function MagneticLink({ children, className = '', as: Tag = 'a', ...props }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 18, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 200, damping: 18, mass: 0.4 })
  const MotionTag = motion[Tag] || motion.a

  function onMouseMove(e) {
    const rect = ref.current.getBoundingClientRect()
    const relX = e.clientX - rect.left - rect.width / 2
    const relY = e.clientY - rect.top - rect.height / 2
    x.set(relX * 0.28)
    y.set(relY * 0.28)
  }

  function onMouseLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <MotionTag
      ref={ref}
      className={className}
      style={{ x: sx, y: sy }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      data-cursor="cta"
      {...props}
    >
      {children}
    </MotionTag>
  )
}
