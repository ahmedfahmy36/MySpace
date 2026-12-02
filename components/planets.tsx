"use client"

import { motion } from "framer-motion"
import { useId } from "react"

export function Mars({ size = 24, className = "" }: { size?: number; className?: string }) {
  const id = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-base`} cx="32%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#e29d7e" />
          <stop offset="45%" stopColor="#a84934" />
          <stop offset="85%" stopColor="#4c1d15" />
          <stop offset="100%" stopColor="#1b0a08" />
        </radialGradient>
        <radialGradient id={`${id}-shadow`} cx="75%" cy="72%" r="65%">
          <stop offset="0%" stopColor="#040508" stopOpacity="0.72" />
          <stop offset="55%" stopColor="#040508" stopOpacity="0.18" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="44" fill={`url(#${id}-base)`} />
      <ellipse cx="38" cy="46" rx="14" ry="8" fill="#5e2419" opacity="0.45" transform="rotate(-12 38 46)" />
      <ellipse cx="62" cy="58" rx="11" ry="6" fill="#421811" opacity="0.4" />
      <ellipse cx="48" cy="14" rx="15" ry="4.5" fill="#f3ebe4" opacity="0.45" />
      <circle cx="50" cy="50" r="44" fill={`url(#${id}-shadow)`} />
      <circle cx="50" cy="50" r="44" fill="none" stroke="#f0b79d" strokeOpacity="0.22" strokeWidth="1.2" />
    </svg>
  )
}

export function Saturn({ size = 24, className = "" }: { size?: number; className?: string }) {
  const id = useId()
  return (
    <svg
      width={size * 1.35}
      height={size}
      viewBox="0 0 140 100"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${id}-base`} cx="34%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#f0e1c2" />
          <stop offset="50%" stopColor="#c7a46b" />
          <stop offset="90%" stopColor="#5d4828" />
          <stop offset="100%" stopColor="#1c150c" />
        </radialGradient>
        <radialGradient id={`${id}-shadow`} cx="74%" cy="72%" r="65%">
          <stop offset="0%" stopColor="#040508" stopOpacity="0.7" />
          <stop offset="55%" stopColor="#040508" stopOpacity="0.15" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      <g transform="rotate(-16 70 50)">
        {/* Back rings */}
        <ellipse cx="70" cy="50" rx="60" ry="13" fill="none" stroke="#c7a46b" strokeWidth="2.5" opacity="0.28" />
        <ellipse cx="70" cy="50" rx="52" ry="10.5" fill="none" stroke="#e4cda0" strokeWidth="3.5" opacity="0.42" />
        {/* Planet body */}
        <circle cx="70" cy="50" r="28" fill={`url(#${id}-base)`} />
        <ellipse cx="70" cy="40" rx="26" ry="2.6" fill="#a8834b" opacity="0.35" />
        <ellipse cx="70" cy="50" rx="27" ry="3.2" fill="#f3e5c8" opacity="0.22" />
        <ellipse cx="70" cy="60" rx="25" ry="2.6" fill="#7c5f34" opacity="0.35" />
        <circle cx="70" cy="50" r="28" fill={`url(#${id}-shadow)`} />
        {/* Front ring arc */}
        <path
          d="M 10 50 A 60 13 0 0 0 130 50"
          fill="none"
          stroke="#d9bc86"
          strokeWidth="2.8"
          opacity="0.58"
        />
        <path
          d="M 18 50 A 52 10.5 0 0 0 122 50"
          fill="none"
          stroke="#efe0be"
          strokeWidth="2.2"
          opacity="0.45"
        />
      </g>
    </svg>
  )
}

export function Jupiter({ size = 24, className = "" }: { size?: number; className?: string }) {
  const id = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-base`} cx="32%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#efe0c8" />
          <stop offset="50%" stopColor="#c49b72" />
          <stop offset="88%" stopColor="#5e432c" />
          <stop offset="100%" stopColor="#1b130d" />
        </radialGradient>
        <radialGradient id={`${id}-shadow`} cx="74%" cy="72%" r="65%">
          <stop offset="0%" stopColor="#040508" stopOpacity="0.72" />
          <stop offset="55%" stopColor="#040508" stopOpacity="0.16" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <clipPath id={`${id}-clip`}>
          <circle cx="50" cy="50" r="44" />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="44" fill={`url(#${id}-base)`} />
      <g clipPath={`url(#${id}-clip)`}>
        <rect x="0" y="24" width="100" height="7" fill="#a87b56" opacity="0.48" />
        <rect x="0" y="38" width="100" height="5" fill="#f3e5cf" opacity="0.28" />
        <rect x="0" y="48" width="100" height="8" fill="#8f6343" opacity="0.52" />
        <rect x="0" y="64" width="100" height="6" fill="#a87b56" opacity="0.4" />
        <ellipse cx="62" cy="56" rx="9" ry="5.5" fill="#b85b42" opacity="0.65" />
      </g>
      <circle cx="50" cy="50" r="44" fill={`url(#${id}-shadow)`} />
      <circle cx="50" cy="50" r="44" fill="none" stroke="#f0dfc8" strokeOpacity="0.2" strokeWidth="1.2" />
    </svg>
  )
}

export function Neptune({ size = 24, className = "" }: { size?: number; className?: string }) {
  const id = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-base`} cx="32%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#9db8de" />
          <stop offset="48%" stopColor="#4c6fa8" />
          <stop offset="88%" stopColor="#1b2d52" />
          <stop offset="100%" stopColor="#091020" />
        </radialGradient>
        <radialGradient id={`${id}-shadow`} cx="74%" cy="72%" r="65%">
          <stop offset="0%" stopColor="#040508" stopOpacity="0.72" />
          <stop offset="55%" stopColor="#040508" stopOpacity="0.18" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <clipPath id={`${id}-clip`}>
          <circle cx="50" cy="50" r="44" />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="44" fill={`url(#${id}-base)`} />
      <g clipPath={`url(#${id}-clip)`}>
        <ellipse cx="50" cy="36" rx="42" ry="4" fill="#9db8de" opacity="0.28" />
        <ellipse cx="50" cy="54" rx="44" ry="4" fill="#233b6e" opacity="0.45" />
        <ellipse cx="38" cy="48" rx="9" ry="5" fill="#182a4f" opacity="0.55" />
      </g>
      <circle cx="50" cy="50" r="44" fill={`url(#${id}-shadow)`} />
      <circle cx="50" cy="50" r="44" fill="none" stroke="#b3cce8" strokeOpacity="0.24" strokeWidth="1.2" />
    </svg>
  )
}

export function Earth({ size = 24, className = "" }: { size?: number; className?: string }) {
  const id = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-base`} cx="32%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#7fa6c9" />
          <stop offset="50%" stopColor="#355d87" />
          <stop offset="88%" stopColor="#12243b" />
          <stop offset="100%" stopColor="#060c16" />
        </radialGradient>
        <radialGradient id={`${id}-shadow`} cx="74%" cy="72%" r="65%">
          <stop offset="0%" stopColor="#040508" stopOpacity="0.72" />
          <stop offset="55%" stopColor="#040508" stopOpacity="0.18" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <clipPath id={`${id}-clip`}>
          <circle cx="50" cy="50" r="44" />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="44" fill={`url(#${id}-base)`} />
      <g clipPath={`url(#${id}-clip)`}>
        <path d="M24 34 Q38 26 48 38 Q44 52 30 56 Q20 48 24 34" fill="#4f7a65" opacity="0.78" />
        <path d="M54 24 Q68 28 72 44 Q66 52 56 48 Q50 38 54 24" fill="#4f7a65" opacity="0.72" />
        <path d="M56 58 Q68 62 72 74 Q62 78 52 70 Z" fill="#4f7a65" opacity="0.65" />
        <ellipse cx="42" cy="40" rx="14" ry="2.6" fill="#eceae4" opacity="0.34" transform="rotate(-14 42 40)" />
        <ellipse cx="62" cy="58" rx="11" ry="2.2" fill="#eceae4" opacity="0.28" transform="rotate(16 62 58)" />
      </g>
      <circle cx="50" cy="50" r="44" fill={`url(#${id}-shadow)`} />
      <circle cx="50" cy="50" r="44" fill="none" stroke="#a6c8e8" strokeOpacity="0.28" strokeWidth="1.2" />
    </svg>
  )
}

export function SectionTitle({
  planet,
  number,
  title,
  subtitle,
}: {
  planet: "mars" | "saturn" | "neptune" | "earth" | "jupiter"
  number: string
  title: string
  subtitle?: string
}) {
  const PlanetComponent = {
    mars: Mars,
    saturn: Saturn,
    neptune: Neptune,
    earth: Earth,
    jupiter: Jupiter,
  }[planet]

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 sm:mb-14"
    >
      <div className="flex items-center gap-3 mb-3">
        <PlanetComponent size={22} className="shrink-0" />
        <span className="h-px bg-white/[0.09] flex-1" />
      </div>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
        <h2 className="text-3xl xs:text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-foreground leading-[1.02]">
          {title}
        </h2>
        {subtitle && (
          <p className="text-xs sm:text-sm text-muted-foreground max-w-md leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </motion.div>
  )
}
