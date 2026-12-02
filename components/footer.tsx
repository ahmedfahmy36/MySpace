"use client"

import { Github, Linkedin, Mail, Phone, ArrowUp } from "lucide-react"

export function Footer() {
  const scrollToTop = () => {
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }).__lenis
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.3 })
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  return (
    <footer className="relative z-10 border-t border-white/[0.08] py-8 sm:py-10 px-3.5 xs:px-4 sm:px-6 bg-[#06080f]/85">
      <div className="max-w-6xl 2xl:max-w-7xl 4k:max-w-[1520px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-5">
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="text-foreground/90">Ahmed Mohamed Fahmy</span>
          <span className="text-white/20">/</span>
          <span className="text-muted-foreground">© 2026</span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href="https://github.com/ahmedfahmy36"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com/in/ahmed-mohamed-6956b9195/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href="mailto:ahmedfahmy900122@gmail.com"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
          <a
            href="tel:01122764488"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Phone"
          >
            <Phone className="w-4 h-4" />
          </a>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1 font-mono text-[10px] tracking-[0.16em] uppercase px-3 py-1.5 rounded-full border border-white/15 text-muted-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
          >
            Top
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  )
}
