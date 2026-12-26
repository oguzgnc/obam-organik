import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

type RevealSectionProps = {
  children: ReactNode
  className?: string
  id?: string
  'aria-label'?: string
  'aria-labelledby'?: string
}

export function RevealSection({
  children,
  className,
  id,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
}: RevealSectionProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.section
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      className={className}
      id={id}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      transition={{ duration: 0.42, ease: 'easeOut' }}
      viewport={{ amount: 0.12, once: true }}
      whileInView={
        shouldReduceMotion ? undefined : { opacity: 1, y: 0 }
      }
    >
      {children}
    </motion.section>
  )
}
