"use client"

import { useState, useEffect, useCallback } from "react"
import dynamic from "next/dynamic"
import { AnimatePresence } from "framer-motion"
import { StarBackground } from "@/components/star-background"
import { SolarSystemHub } from "@/components/solar-system-hub"
import {
  JOURNEY_ORDER,
  getPlanetByHash,
  getPlanetById,
  type PlanetId,
} from "@/lib/solar-config"

// Code-split non-critical & secondary view modules so initial landing JS stays minimal
const CosmicCursor = dynamic(
  () => import("@/components/cosmic-cursor").then((m) => m.CosmicCursor),
  { ssr: false }
)
const SpaceAudio = dynamic(
  () => import("@/components/space-audio").then((m) => m.SpaceAudio),
  { ssr: false }
)
const SmoothScroll = dynamic(
  () => import("@/components/smooth-scroll").then((m) => m.SmoothScroll),
  { ssr: false }
)
const PlanetStage = dynamic(() =>
  import("@/components/planet-stage").then((m) => m.PlanetStage)
)
const Navigation = dynamic(() =>
  import("@/components/navigation").then((m) => m.Navigation)
)
const HeroSection = dynamic(() =>
  import("@/components/hero-section").then((m) => m.HeroSection)
)
const AboutSection = dynamic(() =>
  import("@/components/about-section").then((m) => m.AboutSection)
)
const SkillsSection = dynamic(() =>
  import("@/components/skills-section").then((m) => m.SkillsSection)
)
const ExperienceSection = dynamic(() =>
  import("@/components/experience-section").then((m) => m.ExperienceSection)
)
const ProjectsSection = dynamic(() =>
  import("@/components/projects-section").then((m) => m.ProjectsSection)
)
const ContactSection = dynamic(() =>
  import("@/components/contact-section").then((m) => m.ContactSection)
)
const Footer = dynamic(() => import("@/components/footer").then((m) => m.Footer))
const ScrollRocket = dynamic(
  () => import("@/components/scroll-rocket").then((m) => m.ScrollRocket),
  { ssr: false }
)

export default function HomePage() {
  const [viewMode, setViewMode] = useState<"solar" | "linear">("solar")
  const [activePlanet, setActivePlanet] = useState<PlanetId | null>(null)

  useEffect(() => {
    const syncFromHash = () => {
      setActivePlanet(getPlanetByHash(window.location.hash))
    }
    syncFromHash()
    window.addEventListener("hashchange", syncFromHash)
    return () => window.removeEventListener("hashchange", syncFromHash)
  }, [])

  const openPlanet = useCallback((id: PlanetId) => {
    const planet = getPlanetById(id)
    setActivePlanet(id)
    if (window.location.hash !== `#${planet.hash}`) {
      window.history.pushState(null, "", `#${planet.hash}`)
    }
  }, [])

  const jumpToPlanet = useCallback((id: PlanetId) => {
    window.dispatchEvent(new CustomEvent("space-warp", { detail: { direction: "in" } }))
    const planet = getPlanetById(id)
    setViewMode("solar")
    setActivePlanet(id)
    if (window.location.hash !== `#${planet.hash}`) {
      window.history.pushState(null, "", `#${planet.hash}`)
    }
  }, [])

  const returnToSolar = useCallback(() => {
    window.dispatchEvent(new CustomEvent("space-warp", { detail: { direction: "out" } }))
    setActivePlanet(null)
    if (window.location.hash) {
      window.history.pushState(null, "", window.location.pathname)
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      if (
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)
      ) {
        return
      }
      if (viewMode !== "solar") return
      const num = Number(e.key)
      if (num >= 1 && num <= 5) {
        jumpToPlanet(JOURNEY_ORDER[num - 1])
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [viewMode, jumpToPlanet])

  const needsSmoothScroll = viewMode === "linear" || activePlanet !== null

  return (
    <>
      {needsSmoothScroll && <SmoothScroll />}
      <main className="relative min-h-[100dvh] w-full overflow-x-clip">
        <StarBackground />
        <CosmicCursor />
        <SpaceAudio />

        {viewMode === "solar" ? (
          <AnimatePresence mode="wait">
            {activePlanet === null ? (
              <SolarSystemHub
                key="solar-hub"
                onSelectPlanet={openPlanet}
                onSwitchToLinear={() => {
                  setViewMode("linear")
                  window.scrollTo({ top: 0 })
                }}
              />
            ) : (
              <PlanetStage
                key={`planet-${activePlanet}`}
                planetId={activePlanet}
                onReturnToSolar={returnToSolar}
                onJumpToPlanet={jumpToPlanet}
              />
            )}
          </AnimatePresence>
        ) : (
          <>
            <Navigation
              onReturnToSolar={() => {
                setViewMode("solar")
                setActivePlanet(null)
                window.history.pushState(null, "", window.location.pathname)
              }}
            />
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ExperienceSection />
            <ProjectsSection />
            <ContactSection />
            <Footer />
            <ScrollRocket />
          </>
        )}
      </main>
    </>
  )
}
