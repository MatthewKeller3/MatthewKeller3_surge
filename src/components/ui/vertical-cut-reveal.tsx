// src/components/ui/vertical-cut-reveal.tsx
import { motion, useInView } from "framer-motion"
import { ReactNode, useRef } from "react"

interface VerticalCutRevealProps {
  children: ReactNode
  className?: string
}

export function VerticalCutReveal({
  children,
  className = "",
}: VerticalCutRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: isInView ? "0%" : "100%" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
      <motion.div
        className="absolute top-0 left-0 w-full h-full bg-white"
        initial={{ y: "100%" }}
        animate={{ y: isInView ? "-100%" : "0%" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
      />
    </div>
  )
}