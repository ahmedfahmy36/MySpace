"use client";

import type React from "react";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  PLANET_DESTINATIONS,
  type PlanetId,
  type PlanetDestination,
  getPlanetById,
} from "@/lib/solar-config";
import { Mars, Saturn, Jupiter, Neptune, Earth } from "./planets";
import { ArrowUpRight, Download, Github, Linkedin, Mail, Phone, X, Layers } from "lucide-react";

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

interface Asteroid {
  angle: number;
  ratioOffset: number;
  speed: number;
  size: number;
  alpha: number;
}

interface GravityRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  opacity: number;
}

interface SolarSystemHubProps {
  onSelectPlanet: (planet: PlanetId) => void;
  onSwitchToLinear: () => void;
}

export function SolarSystemHub({
  onSelectPlanet,
  onSwitchToLinear,
}: SolarSystemHubProps) {
  const [hoveredId, setHoveredId] = useState<PlanetId | null>(null);
  const [launching, setLaunching] = useState<{
    id: PlanetId;
    originX: number;
    originY: number;
  } | null>(null);
  const [sunOpen, setSunOpen] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const planetRefs = useRef<Record<PlanetId, HTMLButtonElement | null>>({
    mars: null,
    saturn: null,
    jupiter: null,
    neptune: null,
    earth: null,
  });

  const shadowRefs = useRef<Record<PlanetId, HTMLSpanElement | null>>({
    mars: null,
    saturn: null,
    jupiter: null,
    neptune: null,
    earth: null,
  });

  const anglesRef = useRef<Record<PlanetId, number>>({
    mars: getPlanetById("mars").initialAngle,
    saturn: getPlanetById("saturn").initialAngle,
    jupiter: getPlanetById("jupiter").initialAngle,
    neptune: getPlanetById("neptune").initialAngle,
    earth: getPlanetById("earth").initialAngle,
  });

  const hoveredRef = useRef<PlanetId | null>(null);
  const launchingRef = useRef(false);
  const pointerRef = useRef({ x: -999, y: -999, active: false });
  const zoomRef = useRef({ current: 1, target: 1 });
  const ripplesRef = useRef<GravityRipple[]>([]);
  const moonAnglesRef = useRef({ earth: 0.4, jupiter1: 1.9, jupiter2: 4.5 });

  // Pre-seeded asteroid belt between Earth (0.50) and Jupiter (0.66)
  const asteroidsRef = useRef<Asteroid[]>(
    Array.from({ length: 92 }, (_, i) => ({
      angle: (i / 92) * Math.PI * 2 + ((i * 19) % 13) * 0.04,
      ratioOffset: (((i * 37) % 100) / 100 - 0.5) * 0.065,
      speed: 0.045 + ((i * 11) % 7) * 0.005,
      size: 0.8 + ((i * 7) % 3) * 0.45,
      alpha: 0.22 + ((i * 13) % 5) * 0.09,
    }))
  );

  useEffect(() => {
    hoveredRef.current = hoveredId;
  }, [hoveredId]);

  // Subtle 3D perspective tilt following pointer
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const tiltX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), {
    stiffness: 110,
    damping: 22,
  });
  const tiltY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), {
    stiffness: 110,
    damping: 22,
  });

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);

    const stage = stageRef.current;
    if (stage) {
      const sRect = stage.getBoundingClientRect();
      pointerRef.current = {
        x: e.clientX - sRect.left,
        y: e.clientY - sRect.top,
        active: true,
      };
    }
  };

  const handleStageMouseLeave = () => {
    mx.set(0);
    my.set(0);
    pointerRef.current.active = false;
  };

  // Scroll-wheel gentle camera zoom on the Solar System
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (sunOpen || launchingRef.current) return;
    const next = zoomRef.current.target - e.deltaY * 0.00055;
    zoomRef.current.target = Math.max(0.76, Math.min(1.32, next));
  };

  // Empty-space click spawns a concentric gravitational ripple
  const handleStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest("button, a")) return;
    const stage = stageRef.current;
    if (!stage) return;
    const sRect = stage.getBoundingClientRect();
    ripplesRef.current.push({
      x: e.clientX - sRect.left,
      y: e.clientY - sRect.top,
      radius: 4,
      maxRadius: 210,
      opacity: 0.65,
    });
    window.dispatchEvent(new CustomEvent("space-ripple"));
  };

  // Unified 60fps 3D elliptical orbital engine + trails + asteroid belt + moons + tether + ripples
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    let isTabVisible = !document.hidden;

    const handleVisibility = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) lastTime = performance.now();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const syncCanvasSize = () => {
      const stage = stageRef.current;
      const canvas = canvasRef.current;
      if (!stage || !canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
    };

    syncCanvasSize();
    const ro = stageRef.current ? new ResizeObserver(syncCanvasSize) : null;
    if (ro && stageRef.current) ro.observe(stageRef.current);

    const tick = (now: number) => {
      if (!isTabVisible) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const stage = stageRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");

      if (stage && canvas && ctx && !launchingRef.current) {
        const w = stage.clientWidth;
        const h = stage.clientHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // Smooth scroll-wheel zoom interpolation
        zoomRef.current.current += (zoomRef.current.target - zoomRef.current.current) * 0.08;
        const zoom = zoomRef.current.current;

        const cx = w / 2;
        const cy = h / 2;

        // Fluid viewport-adaptive 3D elliptical semi-axes from 320px mobile up to 3840px (4K)
        const isNarrow = w < 640;
        const isVerySmall = w < 400;
        const baseRx =
          Math.min(w * (isVerySmall ? 0.43 : isNarrow ? 0.44 : 0.43), h * 0.78, 1280) * zoom;
        const aspectRatio = isVerySmall ? 0.86 : isNarrow ? 0.76 : 0.55;
        const baseRy = Math.min(h * (isNarrow ? 0.39 : 0.4), baseRx * aspectRatio);

        // Smooth visual scale factor so planets & moons feel proportional on 320px AND 4K screens
        const visualScale = Math.max(0.72, Math.min(1.65, Math.min(w, h) / 760));

        // 1. Draw Elliptical Orbit Paths
        for (const planet of PLANET_DESTINATIONS) {
          const rx = baseRx * planet.orbitRatio;
          const ry = baseRy * planet.orbitRatio;
          const isHighlighted = hoveredRef.current === planet.id;

          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
          ctx.strokeStyle = isHighlighted ? planet.glow : "rgba(255, 255, 255, 1)";
          ctx.globalAlpha = isHighlighted ? 0.55 : 0.085;
          ctx.lineWidth = isHighlighted ? 1.35 : 0.9;
          ctx.stroke();
        }
        ctx.globalAlpha = 1;

        // 2. Draw Drifting Asteroid Belt (between Earth 0.50 and Jupiter 0.66)
        const asteroids = asteroidsRef.current;
        for (let i = 0; i < asteroids.length; i++) {
          const ast = asteroids[i];
          ast.angle += ast.speed * dt;
          const ratio = 0.58 + ast.ratioOffset;
          const ax = cx + Math.cos(ast.angle) * baseRx * ratio;
          const ay = cy + Math.sin(ast.angle) * baseRy * ratio;
          const depthAlpha = 0.45 + (Math.sin(ast.angle) + 1) * 0.28;
          ctx.fillStyle = "#c9c4b8";
          ctx.globalAlpha = ast.alpha * depthAlpha;
          ctx.beginPath();
          ctx.arc(ax, ay, ast.size * zoom, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        // 3. Advance Planets, Draw Luminous Curved Orbital Trails & Update 3D Depth
        const planetPositions: { planet: PlanetDestination; x: number; y: number; depth: number }[] = [];

        for (const planet of PLANET_DESTINATIONS) {
          const speedFactor =
            hoveredRef.current === planet.id ? 0 : hoveredRef.current ? 0.35 : 1;
          anglesRef.current[planet.id] += planet.speed * dt * speedFactor;

          const angle = anglesRef.current[planet.id];
          const rx = baseRx * planet.orbitRatio;
          const ry = baseRy * planet.orbitRatio;
          const px = cx + Math.cos(angle) * rx;
          const py = cy + Math.sin(angle) * ry;
          const depth = Math.sin(angle); // -1 behind Sun, +1 in front of Sun

          planetPositions.push({ planet, x: px, y: py, depth });

          // Curved luminous orbital comet trail behind planet
          const trailDir = planet.speed >= 0 ? -1 : 1;
          const trailArc = 0.62;
          const segments = 24;
          const isHighlighted = hoveredRef.current === planet.id;

          for (let s = 0; s < segments; s++) {
            const t0 = s / segments;
            const t1 = (s + 1) / segments;
            const a0 = angle + trailDir * trailArc * t0;
            const a1 = angle + trailDir * trailArc * t1;

            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a0) * rx, cy + Math.sin(a0) * ry);
            ctx.lineTo(cx + Math.cos(a1) * rx, cy + Math.sin(a1) * ry);
            ctx.strokeStyle = planet.glow;
            ctx.globalAlpha = (1 - t0) * (1 - t0) * (isHighlighted ? 0.85 : 0.42);
            ctx.lineWidth = (1 - t0) * (isHighlighted ? 2.6 : 1.7) + 0.4;
            ctx.lineCap = "round";
            ctx.stroke();
          }
          ctx.globalAlpha = 1;

          // Position planet DOM element with true 3D depth scale & z-index (passes in front/behind Sun!)
          const depthScale = (0.78 + (depth + 1) * 0.22) * zoom * visualScale;
          const el = planetRefs.current[planet.id];
          if (el) {
            el.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%) scale(${depthScale.toFixed(3)})`;
            el.style.zIndex = String(depth > 0 ? 25 + Math.round(depth * 10) : 14 + Math.round(depth * 5));
            el.style.opacity = String((0.76 + (depth + 1) * 0.12).toFixed(3));
          }

          // Dynamic Sun-facing lighting: rotate night-side shadow hemisphere away from the Sun
          const shadowEl = shadowRefs.current[planet.id];
          if (shadowEl) {
            const angleAwayFromSun = Math.atan2(py - cy, px - cx) * (180 / Math.PI);
            shadowEl.style.transform = `rotate(${angleAwayFromSun.toFixed(1)}deg)`;
          }
        }

        // 4. Tiny Orbiting Moons (Earth's Moon + Jupiter's Moons)
        moonAnglesRef.current.earth += 1.25 * dt;
        moonAnglesRef.current.jupiter1 += 0.95 * dt;
        moonAnglesRef.current.jupiter2 -= 0.68 * dt;

        const earthPos = planetPositions.find((p) => p.planet.id === "earth");
        if (earthPos) {
          const mR = 29 * zoom * visualScale;
          const mxPos = earthPos.x + Math.cos(moonAnglesRef.current.earth) * mR;
          const myPos = earthPos.y + Math.sin(moonAnglesRef.current.earth) * (mR * 0.52);
          ctx.beginPath();
          ctx.ellipse(earthPos.x, earthPos.y, mR, mR * 0.52, 0, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(240, 238, 233, 0.12)";
          ctx.lineWidth = 0.7;
          ctx.stroke();

          ctx.beginPath();
          ctx.fillStyle = "#e6e4de";
          ctx.arc(mxPos, myPos, 2.3 * zoom * visualScale, 0, Math.PI * 2);
          ctx.fill();
        }

        const jupPos = planetPositions.find((p) => p.planet.id === "jupiter");
        if (jupPos) {
          const r1 = 37 * zoom * visualScale;
          const r2 = 46 * zoom * visualScale;
          ctx.beginPath();
          ctx.fillStyle = "#f0dfc8";
          ctx.arc(
            jupPos.x + Math.cos(moonAnglesRef.current.jupiter1) * r1,
            jupPos.y + Math.sin(moonAnglesRef.current.jupiter1) * (r1 * 0.45),
            2.1 * zoom * visualScale,
            0,
            Math.PI * 2
          );
          ctx.fill();

          ctx.beginPath();
          ctx.fillStyle = "#d4a574";
          ctx.arc(
            jupPos.x + Math.cos(moonAnglesRef.current.jupiter2) * r2,
            jupPos.y + Math.sin(moonAnglesRef.current.jupiter2) * (r2 * 0.45),
            1.7 * zoom * visualScale,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }

        // 5. Cursor-to-Nearest-Planet Subtle Targeting Tether
        if (pointerRef.current.active && !hoveredRef.current) {
          let nearest: { planet: PlanetDestination; x: number; y: number; dist: number } | null = null;
          for (const pos of planetPositions) {
            const d = Math.hypot(pos.x - pointerRef.current.x, pos.y - pointerRef.current.y);
            if (d < 165 && d > 28 && (!nearest || d < nearest.dist)) {
              nearest = { planet: pos.planet, x: pos.x, y: pos.y, dist: d };
            }
          }
          if (nearest) {
            const strength = 1 - nearest.dist / 165;
            ctx.beginPath();
            ctx.setLineDash([3, 5]);
            ctx.moveTo(pointerRef.current.x, pointerRef.current.y);
            ctx.lineTo(nearest.x, nearest.y);
            ctx.strokeStyle = nearest.planet.glow;
            ctx.globalAlpha = strength * 0.42;
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.globalAlpha = 1;
          }
        }

        // 6. Expanding Gravitational Ripples from Empty-Space Clicks
        const ripples = ripplesRef.current;
        for (let r = ripples.length - 1; r >= 0; r--) {
          const rip = ripples[r];
          rip.radius += (rip.maxRadius - rip.radius) * 0.065 + 1.8;
          rip.opacity *= 0.945;
          if (rip.opacity < 0.015 || rip.radius >= rip.maxRadius) {
            ripples.splice(r, 1);
            continue;
          }
          ctx.beginPath();
          ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(226, 180, 107, ${rip.opacity.toFixed(3)})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();

          // Secondary inner echo wave
          if (rip.radius > 24) {
            ctx.beginPath();
            ctx.arc(rip.x, rip.y, rip.radius * 0.68, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(122, 162, 247, ${(rip.opacity * 0.45).toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", handleVisibility);
      ro?.disconnect();
    };
  }, []);

  const launchToPlanet = (planet: PlanetDestination) => {
    if (launchingRef.current) return;
    launchingRef.current = true;
    setSunOpen(false);

    const el = planetRefs.current[planet.id];
    const stage = stageRef.current;
    let originX = 50;
    let originY = 50;
    if (el && stage) {
      const pRect = el.getBoundingClientRect();
      const sRect = stage.getBoundingClientRect();
      originX = ((pRect.left + pRect.width / 2 - sRect.left) / sRect.width) * 100;
      originY = ((pRect.top + pRect.height / 2 - sRect.top) / sRect.height) * 100;
    }

    setLaunching({ id: planet.id, originX, originY });
    window.dispatchEvent(new CustomEvent("space-warp", { detail: { direction: "in" } }));

    setTimeout(() => {
      onSelectPlanet(planet.id);
    }, 520);
  };

  const activeInfo = hoveredId ? getPlanetById(hoveredId) : null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      onMouseMove={handleStageMouseMove}
      onMouseLeave={handleStageMouseLeave}
      onWheel={handleWheel}
      onClick={handleStageClick}
      className="fixed inset-0 h-[100dvh] z-20 overflow-hidden flex flex-col justify-between select-none"
    >
      {/* Quiet Top Corners Only */}
      <div className="relative z-30 flex items-center justify-between gap-2 px-3 xs:px-4 sm:px-8 3xl:px-12 pt-4 sm:pt-7 pointer-events-none">
        <button
          onClick={() => setSunOpen((prev) => !prev)}
          data-cursor="PROFILE"
          className="pointer-events-auto flex items-center gap-2.5 sm:gap-3 text-left group cursor-pointer min-w-0"
        >
          <span className="w-8 h-8 3xl:w-10 3xl:h-10 rounded-full border border-primary/45 bg-primary/10 text-primary flex items-center justify-center font-mono text-xs 3xl:text-sm font-semibold group-hover:bg-primary group-hover:text-primary-foreground transition-colors shrink-0">
            AF
          </span>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm 3xl:text-base font-semibold tracking-tight text-foreground truncate">
              Ahmed Fahmy
            </p>
            <p className="hidden xs:block font-mono text-[9px] sm:text-[10px] 3xl:text-xs tracking-[0.16em] uppercase text-muted-foreground truncate">
              Full-Stack Developer
            </p>
          </div>
        </button>

        <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            onClick={onSwitchToLinear}
            data-cursor="SCROLL VIEW"
            className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] 3xl:text-xs tracking-[0.14em] uppercase px-2.5 sm:px-3.5 py-1.5 3xl:py-2 rounded-full border border-white/12 bg-[#0c101b]/70 backdrop-blur-md text-muted-foreground hover:text-foreground hover:border-white/25 transition-colors cursor-pointer"
            title="Switch to classic scrolling portfolio"
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Scroll View</span>
          </button>
          <a
            href="/Ahmed Mohamed Fahmy.pdf"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="CV PDF ↗"
            className="inline-flex items-center gap-1 font-mono text-[10px] sm:text-[11px] 3xl:text-xs tracking-[0.14em] uppercase px-3 sm:px-3.5 py-1.5 3xl:py-2 rounded-full border border-primary/40 bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            CV
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Widescreen 3D Tilted Elliptical Solar System Stage */}
      <div
        className="relative flex-1 w-full flex items-center justify-center"
        style={{ perspective: 1300 }}
      >
        <motion.div
          ref={stageRef}
          style={{
            rotateX: launching ? 0 : tiltX,
            rotateY: launching ? 0 : tiltY,
            transformOrigin: launching
              ? `${launching.originX}% ${launching.originY}%`
              : "50% 50%",
          }}
          animate={launching ? { scale: 4.6, opacity: 0 } : { scale: 1, opacity: 1 }}
          transition={
            launching
              ? { duration: 0.56, ease: [0.55, 0, 0.2, 1] }
              : { duration: 0.85, ease: [0.22, 1, 0.36, 1] }
          }
          className="relative w-full h-full will-change-transform"
        >
          {/* Synchronized Canvas: Elliptical Orbits, Trails, Asteroid Belt, Moons, Tether & Ripples */}
          <canvas
            ref={canvasRef}
            className="pointer-events-none absolute inset-0 w-full h-full z-10"
          />

          {/* Center Volumetric Sun (z-20 so foreground planets pass IN FRONT and background planets pass BEHIND!) */}
          <button
            onClick={() => setSunOpen((prev) => !prev)}
            data-cursor="PROFILE"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer focus:outline-none"
            aria-label="Open Ahmed Fahmy profile card"
          >
            <div className="relative flex items-center justify-center">
              {/* Outer atmospheric solar corona */}
              <motion.div
                animate={{ scale: [1, 1.16, 1], opacity: [0.42, 0.68, 0.42] }}
                transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                className="absolute w-36 h-36 sm:w-48 sm:h-48 rounded-full pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(226,180,107,0.42) 0%, rgba(226,180,107,0.12) 45%, transparent 72%)",
                  filter: "blur(14px)",
                }}
              />
              {/* Subtle anamorphic optical lens flare streak */}
              <div
                className="absolute w-52 sm:w-72 h-[2px] pointer-events-none opacity-45"
                style={{
                  background:
                    "linear-gradient(90deg, transparent 0%, rgba(242,205,131,0.35) 35%, rgba(255,248,230,0.8) 50%, rgba(242,205,131,0.35) 65%, transparent 100%)",
                  filter: "blur(1px)",
                }}
              />
              {/* Solar photosphere */}
              <div
                className="relative w-12 h-12 xs:w-14 xs:h-14 sm:w-[74px] sm:h-[74px] 3xl:w-24 3xl:h-24 4k:w-28 4k:h-28 rounded-full transition-transform duration-300 group-hover:scale-110"
                style={{
                  background:
                    "radial-gradient(circle at 38% 36%, #fffaf0 0%, #f5d38d 34%, #d9943b 74%, #8a4914 100%)",
                  boxShadow:
                    "0 0 42px rgba(226,180,107,0.65), 0 0 90px rgba(226,180,107,0.22), inset -6px -6px 14px rgba(102,48,10,0.42)",
                }}
              />
            </div>
          </button>

          {/* 5 Living Orbiting Planets with Dynamic Sun-Facing Lighting & Depth Sorting */}
          {PLANET_DESTINATIONS.map((planet) => {
            const PlanetGraphic = PlanetIconMap[planet.id];
            const isHovered = hoveredId === planet.id;

            return (
              <button
                key={planet.id}
                ref={(el) => {
                  planetRefs.current[planet.id] = el;
                }}
                onMouseEnter={() => {
                  setHoveredId(planet.id);
                  window.dispatchEvent(
                    new CustomEvent("space-hover", { detail: { planet: planet.id } })
                  );
                }}
                onMouseLeave={() => setHoveredId((prev) => (prev === planet.id ? null : prev))}
                onFocus={() => setHoveredId(planet.id)}
                onBlur={() => setHoveredId((prev) => (prev === planet.id ? null : prev))}
                onClick={() => launchToPlanet(planet)}
                data-cursor={`ENTER ${planet.sectionLabel.toUpperCase()}`}
                className="absolute top-0 left-0 min-w-[40px] min-h-[40px] flex items-center justify-center group cursor-pointer focus:outline-none will-change-transform"
                aria-label={`${planet.name} — Explore ${planet.sectionLabel}`}
              >
                <div className="relative flex items-center justify-center">
                  {/* Hover target lock ring */}
                  <span
                    className={`absolute rounded-full border transition-all duration-300 pointer-events-none ${
                      isHovered
                        ? "w-[165%] h-[165%] opacity-90 scale-100"
                        : "w-[130%] h-[130%] opacity-0 scale-75"
                    }`}
                    style={{
                      borderColor: `${planet.glow}95`,
                      boxShadow: isHovered ? `0 0 26px ${planet.glow}45` : "none",
                    }}
                  />

                  {/* Planet body + dynamic Sun-facing shadow hemisphere */}
                  <div
                    className={`relative transition-transform duration-300 ${
                      isHovered ? "scale-120" : "scale-100"
                    }`}
                  >
                    <PlanetGraphic
                      size={planet.size}
                      className="w-7 h-7 xs:w-8 xs:h-8 sm:w-auto sm:h-auto drop-shadow-[0_8px_22px_rgba(0,0,0,0.8)]"
                    />
                    {/* Dynamic directional shadow rotating so the sunlit side always faces the Sun */}
                    {planet.id !== "saturn" && (
                      <span
                        ref={(el) => {
                          shadowRefs.current[planet.id] = el;
                        }}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-[6%] rounded-full"
                        style={{
                          background:
                            "linear-gradient(90deg, rgba(255,248,230,0.14) 0%, transparent 45%, rgba(4,6,14,0.62) 100%)",
                        }}
                      />
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </motion.div>

        {/* Sun Command Profile Popover */}
        <AnimatePresence>
          {sunOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="absolute z-40 w-[92vw] max-w-md max-h-[82dvh] overflow-y-auto rounded-2xl border border-primary/30 bg-[#0b0f1a]/95 backdrop-blur-xl p-5 sm:p-6 shadow-[0_30px_80px_rgba(0,0,0,0.8)]"
            >
              <button
                onClick={() => setSunOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full border border-white/10 text-muted-foreground hover:text-foreground cursor-pointer"
                aria-label="Close profile card"
              >
                <X className="w-4 h-4" />
              </button>

              <p className="font-mono text-[10px] tracking-[0.2em] uppercase text-primary mb-2">
                Solar Core · Cairo, Egypt
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-foreground mb-1">
                Ahmed Mohamed Fahmy
              </h2>
              <p className="text-xs font-mono text-muted-foreground mb-4">
                Full-Stack Web Developer · Innovex Agency
              </p>
              <p className="text-sm text-foreground/78 leading-relaxed mb-5">
                Building complete web applications across Next.js, React, Node.js, and MongoDB —
                plus custom headless Shopify storefronts with Hydrogen &amp; Oxygen.
              </p>

              <div className="flex flex-wrap items-center gap-2 mb-5">
                <a
                  href="/Ahmed Mohamed Fahmy.pdf"
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-semibold hover:opacity-95 transition-opacity"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download CV
                </a>
                <button
                  onClick={() => launchToPlanet(getPlanetById("neptune"))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 text-xs font-medium text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
                >
                  Jump to Projects
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-white/[0.08] text-muted-foreground">
                <a
                  href="https://github.com/ahmedfahmy36"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/ahmed-mohamed-6956b9195/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="mailto:ahmedfahmy900122@gmail.com"
                  className="hover:text-primary transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href="tel:01122764488"
                  className="hover:text-primary transition-colors"
                  aria-label="Phone"
                >
                  <Phone className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Pure empty space at bottom — reveals destination whisper ONLY while hovering a planet */}
      <div className="relative z-30 pb-14 sm:pb-8 px-4 h-14 flex items-center justify-center pointer-events-none">
        <AnimatePresence mode="wait">
          {activeInfo && (
            <motion.p
              key={activeInfo.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="font-mono text-[11px] sm:text-xs tracking-[0.14em] text-foreground/90 text-center"
            >
              <span className="text-primary font-semibold uppercase">{activeInfo.name}</span>
              <span className="mx-2 text-white/25">·</span>
              <span>{activeInfo.sectionLabel}</span>
              <span className="mx-2 text-white/25 hidden sm:inline">—</span>
              <span className="text-muted-foreground hidden sm:inline">{activeInfo.tagline}</span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
