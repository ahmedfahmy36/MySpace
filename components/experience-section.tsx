"use client"

import { useRef } from "react"
import { AnimatedSection } from "./animated-section"
import { motion, useScroll, useSpring } from "framer-motion"
import { SectionTitle } from "./planets"

const experiences = [
  {
    title: "Full-Stack Developer",
    company: "Innovex Agency",
    location: "",
    period: "Jun 2026 – Present",
    type: "Full-time",
    current: true,
    stack: ["Node.js", "Express.js", "MongoDB", "Next.js", "Shopify Hydrogen", "Oxygen"],
    responsibilities: [
      "Planned and built full-stack web applications using Node.js, Express.js, MongoDB, React, and Next.js, handling both backend APIs and frontend interfaces.",
      "Built custom headless e-commerce storefronts with Shopify Hydrogen and Oxygen, along with standard Shopify projects and Storefront API integrations.",
      "Set up RESTful APIs, MongoDB data models, and authentication/authorization flows to support client features and admin dashboards.",
      "Worked closely with designers and product leads to turn wireframes into responsive, accessible, and SEO-friendly web apps.",
    ],
  },
  {
    title: "Front-End Developer",
    company: "Intrazero",
    location: "Egypt",
    period: "2024 – 2026",
    type: "Full-time",
    current: false,
    stack: ["Next.js", "React", "TypeScript", "PHP", "Laravel", "SSR & SEO"],
    responsibilities: [
      "Developed and maintained the company's core website, leveraging Next.js, React, and TypeScript to ensure optimal performance, responsiveness, and accessibility.",
      "Integrated complex UI/UX designs into robust, production-ready code, focusing on high visual fidelity and user interaction within the Next.js framework.",
      "Contributed to server-side frontend development by utilizing PHP, Laravel, and Blade templates for specific high-traffic application features and internal tools, ensuring effective API integration.",
      "Boosted SEO and load times through efficient server-side rendering (SSR) implementation and optimized routing in the Next.js application.",
      "Improved legacy codebases by conducting bug fixes, refactoring UI components, and aligning UX with modern industry standards.",
    ],
  },
]

export function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.75", "end 0.55"],
  })
  const railScaleY = useSpring(scrollYProgress, { stiffness: 180, damping: 28 })

  return (
    <AnimatedSection id="experience" className="py-10 sm:py-16">
      <div className="max-w-6xl 2xl:max-w-7xl 4k:max-w-[1520px] mx-auto">
        <SectionTitle
          planet="jupiter"
          number="03"
          title="Experience"
          subtitle="Production roles across full-stack agencies and software teams."
        />

        <div ref={containerRef} className="relative space-y-6 sm:space-y-8">
          {/* Orbital timeline rail */}
          <div className="hidden sm:block absolute left-[7px] top-4 bottom-4 w-[1.5px] bg-white/[0.1]">
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ scaleY: railScaleY }}
              className="w-full h-full bg-gradient-to-b from-primary via-primary/60 to-white/10 origin-top"
            />
          </div>

          {experiences.map((exp, index) => (
            <motion.article
              key={exp.company}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.5 }}
              className="relative sm:pl-10"
            >
              <span
                className={`hidden sm:flex items-center justify-center absolute left-0 top-7 w-4 h-4 rounded-full border-2 ${
                  exp.current
                    ? "border-primary bg-[#06080f] shadow-[0_0_16px_rgba(226,180,107,0.5)]"
                    : "border-white/25 bg-[#06080f]"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    exp.current ? "bg-primary" : "bg-white/45"
                  }`}
                />
              </span>

              <div className="rounded-2xl border border-white/[0.08] bg-[#0c101b]/85 p-4 xs:p-5 sm:p-8 hover:border-primary/40 transition-colors">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                  <div className="lg:col-span-4 lg:border-r lg:border-white/[0.07] lg:pr-6 flex flex-col justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/25 font-mono text-[10px] tracking-[0.14em] uppercase text-primary mb-3">
                        {exp.current && (
                          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                        )}
                        {exp.period}
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                        {exp.title}
                      </h3>
                      <p className="text-base text-foreground/85 font-medium mt-1">
                        {exp.company}
                      </p>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mt-2">
                        {exp.type}
                        {exp.location ? ` · ${exp.location}` : ""}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-5">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] text-foreground/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-8">
                    <ul className="space-y-3">
                      {exp.responsibilities.map((resp, i) => (
                        <li
                          key={i}
                          className="text-xs sm:text-sm md:text-[15px] text-foreground/78 leading-relaxed flex gap-3"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary/80 shrink-0 mt-2" />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}
