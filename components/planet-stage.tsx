"use client";

import type React from "react";
import { useEffect } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import {
  JOURNEY_ORDER,
  getPlanetById,
  type PlanetId,
} from "@/lib/solar-config";
import { Mars, Saturn, Jupiter, Neptune, Earth } from "./planets";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

const AboutSection = dynamic(() => import("./about-section").then((m) => m.AboutSection));
const SkillsSection = dynamic(() => import("./skills-section").then((m) => m.SkillsSection));
const ExperienceSection = dynamic(() =>
  import("./experience-section").then((m) => m.ExperienceSection)
);
const ProjectsSection = dynamic(() =>
  import("./projects-section").then((m) => m.ProjectsSection)
);
const ContactSection = dynamic(() =>
  import("./contact-section").then((m) => m.ContactSection)
);

const PlanetIconMap: Record<
  PlanetId,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  mars: Mars,
  saturn: Saturn,
  jupiter: Jupiter,
  neptune: Neptune,
  earth: Earth,
};

interface PlanetStageProps {
  planetId: PlanetId;
  onReturnToSolar: () => void;
  onJumpToPlanet: (next: PlanetId) => void;
}

export function PlanetStage({
  planetId,
  onReturnToSolar,
  onJumpToPlanet,
}: PlanetStageProps) {
  const planet = getPlanetById(planetId);
  const PlanetGraphic = PlanetIconMap[planetId];

  const currentOrderIndex = JOURNEY_ORDER.indexOf(planetId);
  const prevPlanetId =
    JOURNEY_ORDER[(currentOrderIndex - 1 + JOURNEY_ORDER.length) % JOURNEY_ORDER.length];
  const nextPlanetId = JOURNEY_ORDER[(currentOrderIndex + 1) % JOURNEY_ORDER.length];
  const nextPlanet = getPlanetById(nextPlanetId);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });

    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)
      ) {
        return;
      }

      const modalOpen = document.querySelector("[data-modal-open='true']");
      if (modalOpen) return;

      if (e.key === "Escape") {
        onReturnToSolar();
      } else if (e.key === "ArrowRight") {
        onJumpToPlanet(nextPlanetId);
      } else if (e.key === "ArrowLeft") {
        onJumpToPlanet(prevPlanetId);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [planetId, onReturnToSolar, onJumpToPlanet, prevPlanetId, nextPlanetId]);

  return (
    <motion.div
      key={planetId}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="relative min-h-[100dvh] z-20 pb-24 sm:pb-28"
    >
      {/* Clean Top Return Bar */}
      <header className="sticky top-0 z-40 bg-[#06080f]/85 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-6xl 2xl:max-w-7xl 4k:max-w-[1520px] mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2">
          <button
            onClick={onReturnToSolar}
            data-cursor="SOLAR SYSTEM"
            className="inline-flex items-center gap-1.5 sm:gap-2 font-mono text-[10px] xs:text-xs tracking-[0.12em] uppercase text-foreground hover:text-primary transition-colors cursor-pointer group shrink-0"
          >
            <span className="p-1.5 rounded-full border border-white/15 group-hover:border-primary transition-colors">
              <ArrowLeft className="w-3.5 h-3.5" />
            </span>
            <span className="hidden xs:inline">Solar System</span>
            <span className="xs:hidden">Back</span>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <PlanetGraphic size={17} className="shrink-0" />
            <span className="font-mono text-[10px] xs:text-[11px] tracking-[0.14em] uppercase text-foreground/90 truncate">
              {planet.sectionLabel}
            </span>
          </div>

          <a
            href="/Ahmed Mohamed Fahmy.pdf"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="CV PDF ↗"
            className="inline-flex items-center gap-1 font-mono text-[10px] xs:text-[11px] tracking-[0.14em] uppercase px-2.5 sm:px-3.5 py-1.5 rounded-full border border-white/15 text-foreground/90 hover:border-primary hover:text-primary transition-colors shrink-0"
          >
            CV
            <ArrowUpRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          </a>
        </div>
      </header>

      {/* Section Content */}
      <div className="relative z-10">
        {planetId === "mars" && <AboutSection />}
        {planetId === "saturn" && <SkillsSection />}
        {planetId === "jupiter" && <ExperienceSection />}
        {planetId === "neptune" && <ProjectsSection />}
        {planetId === "earth" && <ContactSection />}
      </div>

      {/* Bottom Planet Navigation Bar — offset on mobile so it NEVER collides with the bottom-right audio button */}
      <div className="fixed bottom-4 left-3 right-16 sm:bottom-5 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-40">
        <div className="flex items-center justify-between sm:justify-center gap-0.5 xs:gap-1 sm:gap-1.5 p-1 sm:p-1.5 rounded-full border border-white/[0.12] bg-[#0a0e19]/92 backdrop-blur-xl shadow-[0_18px_45px_rgba(0,0,0,0.75)]">
          {JOURNEY_ORDER.map((id) => {
            const p = getPlanetById(id);
            const Icon = PlanetIconMap[id];
            const isActive = id === planetId;
            return (
              <button
                key={id}
                onClick={() => onJumpToPlanet(id)}
                className={`inline-flex items-center justify-center gap-1.5 px-2 xs:px-2.5 sm:px-3 py-1.5 rounded-full font-mono text-[10px] sm:text-[11px] transition-colors cursor-pointer ${
                  isActive
                    ? "bg-primary text-primary-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/[0.06]"
                }`}
                title={`${p.name} — ${p.sectionLabel}`}
                aria-label={`${p.name} — ${p.sectionLabel}`}
              >
                <Icon size={14} className="shrink-0" />
                <span className="hidden md:inline">{p.sectionLabel}</span>
              </button>
            );
          })}

          <span className="w-px h-4 sm:h-5 bg-white/10 mx-0.5 sm:mx-1 shrink-0" />

          <button
            onClick={() => onJumpToPlanet(nextPlanetId)}
            className="inline-flex items-center gap-1 px-2 xs:px-2.5 sm:px-3 py-1.5 rounded-full font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-primary hover:bg-primary/15 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            aria-label={`Next: ${nextPlanet.sectionLabel}`}
          >
            <span className="hidden sm:inline">{nextPlanet.sectionLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
