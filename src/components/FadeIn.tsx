import type { ReactNode, CSSProperties } from 'react'
import { useEffect, useState } from 'react'

interface FadeInProps {
  children: ReactNode
  className?: string
  style?: CSSProperties
  delay?: number
  staggerIndex?: number
}

export default function FadeIn({
  children,
  className = '',
  style,
  delay = 0,
  staggerIndex = 0,
}: FadeInProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Respect reduced motion
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setVisible(true)
      return
    }
    // Small tick to ensure DOM is ready before animating in
    const raf = requestAnimationFrame(() => {
      setVisible(true)
    })
    return () => cancelAnimationFrame(raf)
  }, [])

  const staggerDelay = delay || staggerIndex * 0.08

  return (
    <div
      className={`fade-in ${visible ? 'is-visible' : ''} ${className}`}
      style={{
        '--fade-duration': '0.6s',
        '--fade-y': '24px',
        '--fade-delay': `${staggerDelay}s`,
        transitionDelay: `${staggerDelay}s`,
        ...style,
      } as CSSProperties}
    >
      {children}
    </div>
  )
}
