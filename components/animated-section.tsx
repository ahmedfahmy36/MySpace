"use client"

import { motion } from "framer-motion"
import type { ReactNode } from "react"

interface AnimatedSectionProps {
  children: ReactNode
  id: string
  className?: string
}

export function AnimatedSection({ children, id, className = "" }: AnimatedSectionProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`relative z-10 py-14 xs:py-16 sm:py-24 2xl:py-28 4k:py-36 px-3.5 xs:px-4 sm:px-6 lg:px-8 overflow-x-clip ${className}`}
    >
      {children}
    </motion.section>
  )
}
