"use client"

import { AnimatedSection } from "./animated-section"
import { motion } from "framer-motion"
import { GraduationCap, MapPin } from "lucide-react"
import { SectionTitle } from "./planets"

export function AboutSection() {
  return (
    <AnimatedSection id="about">
      <div className="max-w-4xl 2xl:max-w-5xl 3xl:max-w-6xl mx-auto">
        <SectionTitle planet="mars" number="01" title="About Me" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="space-y-4 leading-relaxed text-sm sm:text-base 2xl:text-lg text-foreground/90"
        >
          <p>
            Full-Stack Web Developer with a strong background in frontend development and hands-on experience building
            complete web applications from planning to deployment.
          </p>
          <p>
            I work across the JavaScript ecosystem including Node.js, Express.js, MongoDB, React, Next.js, Angular, and
            Vue, as well as custom headless Shopify storefronts using Hydrogen and Oxygen. Focused on writing clean,
            maintainable code and building fast, responsive interfaces.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.5 }}
          className="mt-6 sm:mt-8 bg-card p-4 sm:p-5 rounded-xl border border-border hover:border-primary/50 transition-colors flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
        >
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0 mt-0.5">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-semibold text-foreground">
                Bachelor&apos;s Degree in Computer Science
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Future Academy, Cairo • GPA: 2.99
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs sm:text-sm text-muted-foreground font-mono sm:text-right pl-11 sm:pl-0">
            <span>2018 – 2022</span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-primary" />
              Cairo, Egypt
            </span>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  )
}
