"use client"

import { useState, useEffect, useCallback } from "react"
import { AnimatePresence } from "framer-motion"
import { StarBackground } from "@/components/star-background"
import { CosmicCursor } from "@/components/cosmic-cursor"
import { SpaceAudio } from "@/components/space-audio"
import { SmoothScroll } from "@/components/smooth-scroll"
import { SolarSystemHub } from "@/components/solar-system-hub"
import { PlanetStage } from "@/components/planet-stage"
import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { SkillsSection } from "@/components/skills-section"
import { ExperienceSection } from "@/components/experience-section"
import { ProjectsSection } from "@/components/projects-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"
import { ScrollRocket } from "@/components/scroll-rocket"
import {
  JOURNEY_ORDER,
  getPlanetByHash,
  getPlanetById,
  type PlanetId,
} from "@/lib/solar-config"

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

  return (
    <>
      <SmoothScroll />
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
