"use client"

import { useState, useEffect } from "react"
import { motion, useScroll, useSpring } from "framer-motion"
import { Mars, Saturn, Jupiter, Neptune, Earth } from "./planets"
import { ArrowUpRight } from "lucide-react"

const navItems = [
  { name: "About", href: "#about", planet: Mars },
  { name: "Skills", href: "#skills", planet: Saturn },
  { name: "Experience", href: "#experience", planet: Jupiter },
  { name: "Projects", href: "#projects", planet: Neptune },
  { name: "Contact", href: "#contact", planet: Earth },
]

export function Navigation({ onReturnToSolar }: { onReturnToSolar?: () => void }) {
  const [activeSection, setActiveSection] = useState("")
  const [scrolled, setScrolled] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  })

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32)
      const sections = navItems.map((item) => item.href.slice(1))
      let current = ""
      for (const section of sections) {
        const el = document.getElementById(section)
        if (el && el.getBoundingClientRect().top <= 200) {
          current = section
        }
      }
      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#06080f]/80 backdrop-blur-md border-b border-white/[0.08]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl 4k:max-w-[1520px] mx-auto px-3 xs:px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
        <a
          href="#"
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="Ahmed Fahmy — Back to top"
        >
          <span className="w-8 h-8 rounded-full border border-primary/40 bg-primary/10 text-primary flex items-center justify-center font-mono font-semibold text-xs group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
            AF
          </span>
          <span className="hidden md:inline font-mono text-[11px] tracking-[0.16em] uppercase text-muted-foreground group-hover:text-foreground transition-colors">
            Ahmed Fahmy
          </span>
        </a>

        <nav aria-label="Primary navigation" className="min-w-0">
          <ul className="flex items-center gap-0.5 sm:gap-1 bg-white/[0.03] border border-white/[0.08] rounded-full px-1 sm:px-1.5 py-1">
            {navItems.map((item) => {
              const PlanetIcon = item.planet
              const isActive = activeSection === item.href.slice(1)

              return (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className={`relative flex items-center gap-1.5 px-2 xs:px-2.5 sm:px-3.5 py-1.5 rounded-full text-xs transition-colors ${
                      isActive
                        ? "text-primary-foreground font-medium"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-full bg-primary -z-10"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <PlanetIcon size={15} className="shrink-0" />
                    <span className="hidden sm:inline tracking-tight">{item.name}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          {onReturnToSolar && (
            <button
              onClick={onReturnToSolar}
              data-cursor="SOLAR HUB"
              className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] tracking-[0.12em] uppercase px-2.5 sm:px-3 py-1.5 rounded-full border border-primary/40 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer"
            >
              <span className="hidden xs:inline">Solar System</span>
              <span className="xs:hidden">Solar</span>
            </button>
          )}
          <a
            href="/Ahmed Mohamed Fahmy.pdf"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="RESUME ↗"
            className="hidden sm:inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.14em] uppercase px-3.5 py-1.5 rounded-full border border-white/15 text-foreground/90 hover:border-primary hover:text-primary transition-colors"
          >
            CV
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <motion.div style={{ scaleX }} className="h-[1.5px] bg-primary/85 origin-left" />
    </motion.header>
  )
}
