"use client"

import { AnimatedSection } from "./animated-section"
import { motion } from "framer-motion"
import { GraduationCap, MapPin, Briefcase, Rocket } from "lucide-react"
import { SectionTitle } from "./planets"

const highlights = [
  {
    label: "Current Role",
    value: "Innovex Agency",
    sub: "Full-Stack Developer · Full-time",
    icon: Briefcase,
  },
  {
    label: "Production Work",
    value: "9+ Shipped Apps",
    sub: "Storefronts, CRMs & SSR Portals",
    icon: Rocket,
  },
  {
    label: "Education · 2018–2022",
    value: "B.Sc. Computer Science",
    sub: "Future Academy, Cairo · GPA 2.99",
    icon: GraduationCap,
  },
  {
    label: "Location",
    value: "Cairo, Egypt",
    sub: "30.0444° N · 31.2357° E",
    icon: MapPin,
  },
]

export function AboutSection() {
  return (
    <AnimatedSection id="about" className="py-10 sm:py-16">
      <div className="max-w-6xl 2xl:max-w-7xl 4k:max-w-[1520px] mx-auto">
        <SectionTitle
          planet="mars"
          number="01"
          title="About Me"
          subtitle="Engineering approach, background, and academic foundation."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="space-y-5 max-w-4xl mb-12"
        >
          <p className="text-lg xs:text-xl sm:text-2xl md:text-3xl 3xl:text-4xl font-medium leading-[1.35] tracking-[-0.02em] text-foreground">
            <span className="text-primary font-semibold">Full-Stack Web Developer</span> with a strong
            frontend foundation and hands-on experience building complete web applications from
            planning to deployment.
          </p>
          <p className="text-sm sm:text-base md:text-lg text-foreground/75 leading-relaxed">
            I work across the JavaScript ecosystem including{" "}
            <span className="text-foreground font-medium">
              Node.js, Express.js, MongoDB, React, Next.js, Angular, and Vue
            </span>{" "}
            as well as custom headless Shopify storefronts built with{" "}
            <span className="text-primary font-medium">Hydrogen and Oxygen</span>. Focused on writing
            clean, maintainable code and crafting fast, responsive interfaces.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.14 + index * 0.06, duration: 0.45 }}
                whileHover={{ y: -4 }}
                className="group rounded-xl border border-white/[0.08] bg-[#0c101b]/85 p-5 hover:border-primary/45 transition-colors flex flex-col justify-between min-h-[144px]"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-muted-foreground group-hover:text-primary transition-colors">
                    {item.label}
                  </span>
                  <Icon className="w-4 h-4 text-primary/80" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    {item.value}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">{item.sub}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </AnimatedSection>
  )
}
