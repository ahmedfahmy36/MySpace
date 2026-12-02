"use client"

import type React from "react"
import { useRef } from "react"
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion"
import { Github, Linkedin, Mail, Phone, Download, ArrowDown } from "lucide-react"
import { Magnetic } from "./magnetic"

export function HeroSection() {
  const containerRef = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  })

  // Goonies-inspired cinematic scroll-zoom portal dive (GPU transform + opacity only)
  const ringOuterScale = useTransform(scrollYProgress, [0, 1], [1, 2.35])
  const ringMidScale = useTransform(scrollYProgress, [0, 1], [1, 1.75])
  const ringOpacity = useTransform(scrollYProgress, [0, 0.72, 1], [1, 0.55, 0])

  const horizonScale = useTransform(scrollYProgress, [0, 1], [1, 1.45])
  const horizonY = useTransform(scrollYProgress, [0, 1], [0, 140])
  const horizonOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 0.55, 0])

  const contentScale = useTransform(scrollYProgress, [0, 1], [1, 1.14])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -70])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65, 0.92], [1, 0.85, 0])

  // Subtle interactive 3D pointer parallax
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const px = useSpring(mx, { stiffness: 110, damping: 24 })
  const py = useSpring(my, { stiffness: 110, damping: 24 })

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - rect.left) / rect.width - 0.5) * 26)
    my.set(((e.clientY - rect.top) / rect.height - 0.5) * 20)
  }

  const handleMouseLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-[165dvh] z-10"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex flex-col justify-between px-3.5 xs:px-4 sm:px-6 pt-20 sm:pt-24 pb-6 sm:pb-8">
        {/* Layer 1: Concentric Orbital Rings that zoom past the camera on scroll */}
        <motion.div
          style={{ x: px, y: py, opacity: ringOpacity }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden="true"
        >
          <motion.div
            style={{ scale: ringOuterScale }}
            className="absolute w-[min(92vw,760px)] aspect-square rounded-full border border-white/[0.06] will-change-transform"
          >
            <span className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-primary/80 shadow-[0_0_16px_rgba(226,180,107,0.8)]" />
            <span className="absolute top-[14%] right-[14%] w-1.5 h-1.5 rounded-full bg-[#7aa2f7]" />
          </motion.div>

          <motion.div
            style={{ scale: ringMidScale }}
            className="absolute w-[min(68vw,520px)] aspect-square rounded-full border border-dashed border-primary/20 will-change-transform"
          >
            <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#f0eee9]/80" />
          </motion.div>
        </motion.div>

        {/* Layer 2: Sunlit Planetary Horizon Arc curving along the lower viewport */}
        <motion.div
          style={{ scale: horizonScale, y: horizonY, opacity: horizonOpacity }}
          className="pointer-events-none absolute left-1/2 -bottom-[52vw] sm:-bottom-[56vw] lg:-bottom-[62vw] -translate-x-1/2 w-[140vw] sm:w-[130vw] aspect-square rounded-full will-change-transform"
          aria-hidden="true"
        >
          <div
            className="w-full h-full rounded-full"
            style={{
              background:
                "radial-gradient(circle at 50% 8%, rgba(226, 180, 107, 0.24) 0%, rgba(122, 162, 247, 0.1) 14%, rgba(10, 14, 26, 0.96) 36%, #06080f 65%)",
              boxShadow:
                "0 -2px 60px rgba(226, 180, 107, 0.2), inset 0 2px 35px rgba(240, 238, 233, 0.28)",
              borderTop: "1px solid rgba(240, 238, 233, 0.25)",
            }}
          />
        </motion.div>

        {/* Top subtle mission coordinates */}
        <motion.div
          style={{ opacity: contentOpacity }}
          className="max-w-6xl w-full mx-auto relative z-10 flex items-center justify-between font-mono text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-muted-foreground"
        >
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Cairo · 30.04°N 31.24°E
          </span>
          <span className="text-foreground/75">Innovex Agency · Full-Stack</span>
        </motion.div>

        {/* Center Sculptural Hero Content */}
        <motion.div
          style={{ scale: contentScale, y: contentY, opacity: contentOpacity }}
          className="max-w-5xl w-full mx-auto text-center relative z-10 my-auto will-change-transform"
        >
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/[0.1] bg-[#0c101b]/70 backdrop-blur-md font-mono text-[11px] tracking-[0.18em] uppercase text-primary mb-6"
          >
            Full-Stack Web Developer
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl xs:text-5xl sm:text-7xl md:text-8xl lg:text-[6.2rem] 3xl:text-[7.2rem] 4k:text-[8.5rem] font-bold tracking-[-0.04em] leading-[0.94] text-foreground mb-5 sm:mb-6"
          >
            Ahmed Fahmy
            <span className="text-primary">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38 }}
            className="text-sm sm:text-base md:text-lg text-foreground/75 max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-10 px-2"
          >
            Crafting fast, complete web applications across{" "}
            <span className="text-foreground font-medium">Next.js, React, Node.js &amp; MongoDB</span>{" "}
            and custom headless e-commerce storefronts with{" "}
            <span className="text-primary font-medium">Shopify Hydrogen &amp; Oxygen</span>.
          </motion.p>

          {/* Interactive Magnetic CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.48 }}
            className="flex flex-wrap items-center justify-center gap-3.5 mb-8"
          >
            <Magnetic>
              <a
                href="#projects"
                data-cursor="EXPLORE ↓"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-95 transition-opacity shadow-[0_10px_30px_rgba(226,180,107,0.25)]"
              >
                Explore Projects
                <ArrowDown className="w-4 h-4" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="/Ahmed Mohamed Fahmy.pdf"
                download
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="CV PDF ↓"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-white/15 bg-[#0c101b]/75 backdrop-blur-md text-foreground text-sm font-medium hover:border-primary/60 hover:text-primary transition-colors"
              >
                <Download className="w-4 h-4" />
                Download CV
              </a>
            </Magnetic>
          </motion.div>

          {/* Clean social row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center justify-center gap-5 text-muted-foreground"
          >
            <a
              href="https://github.com/ahmedfahmy36"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="GITHUB ↗"
              className="p-2 rounded-full border border-white/[0.08] bg-[#0c101b]/60 hover:border-primary/60 hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/ahmed-mohamed-6956b9195/"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="LINKEDIN ↗"
              className="p-2 rounded-full border border-white/[0.08] bg-[#0c101b]/60 hover:border-primary/60 hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:ahmedfahmy900122@gmail.com"
              data-cursor="EMAIL ↗"
              className="p-2 rounded-full border border-white/[0.08] bg-[#0c101b]/60 hover:border-primary/60 hover:text-primary transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="tel:01122764488"
              data-cursor="CALL ↗"
              className="p-2 rounded-full border border-white/[0.08] bg-[#0c101b]/60 hover:border-primary/60 hover:text-primary transition-colors"
              aria-label="Phone"
            >
              <Phone className="w-4 h-4" />
            </a>
          </motion.div>
        </motion.div>

        {/* Bottom subtle scroll dive cue */}
        <motion.div
          style={{ opacity: contentOpacity }}
          className="relative z-10 flex flex-col items-center gap-2 text-muted-foreground"
        >
          <span className="font-mono text-[10px] tracking-[0.24em] uppercase">
            Scroll to Dive In
          </span>
          <span className="relative w-px h-8 bg-white/15 overflow-hidden">
            <span className="absolute inset-x-0 top-0 h-3 bg-primary animate-pulse-line" />
          </span>
        </motion.div>
      </div>
    </section>
  )
}
