import type { ReactNode, CSSProperties, ElementType } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

// Centralized animation config — tweak here to adjust all animations at once
export const reveal = {
  duration: 0.5,
  y: 24,
  stagger: 0.08,
  easing: [0.22, 1, 0.36, 1] as const,
  threshold: 0.15,
  rootMargin: '0px 0px -60px 0px',
  once: false,
}

interface ScrollRevealProps {
  children: ReactNode
  className?: string
  style?: CSSProperties
  delay?: number
  staggerIndex?: number
  tag?: ElementType
}

export default function ScrollReveal({
  children,
  className = '',
  style,
  delay = 0,
  staggerIndex = 0,
  tag: Tag = 'div',
}: ScrollRevealProps) {
  const { ref, isInView } = useScrollReveal<HTMLDivElement>({
    threshold: reveal.threshold,
    rootMargin: reveal.rootMargin,
    once: reveal.once,
  })

  const staggerDelay = delay || staggerIndex * reveal.stagger

  return (
    <div
      ref={ref}
      className={`scroll-reveal ${isInView ? 'is-visible' : ''} ${className}`}
      style={{
        '--reveal-duration': `${reveal.duration}s`,
        '--reveal-y': `${reveal.y}px`,
        '--reveal-delay': `${staggerDelay}s`,
        transitionDelay: isInView ? `${staggerDelay}s` : '0s',
        ...style,
      } as CSSProperties}
    >
      {children}
    </div>
  )
}
