"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AnimatedSection } from "./animated-section";
import { SectionTitle } from "./planets";

interface StarSkill {
  id: string;
  name: string;
  x: number;
  y: number;
  detail: string;
  projects: string[];
  labelOffset?: "top" | "bottom";
}

interface Constellation {
  id: string;
  name: string;
  code: string;
  color: string;
  stars: StarSkill[];
  edges: [number, number][];
}

const CONSTELLATIONS: Constellation[] = [
  {
    id: "frontend",
    name: "Frontend",
    code: "CYG // UI",
    color: "#7aa2f7",
    stars: [
      {
        id: "react",
        name: "React",
        x: 92,
        y: 122,
        detail: "Component architecture, custom hooks & responsive interactive UIs.",
        projects: ["Elaia", "Alqurm", "IAssets", "Intrazero", "SVOIMDB"],
      },
      {
        id: "nextjs",
        name: "Next.js",
        x: 204,
        y: 74,
        detail: "App Router, Server-Side Rendering (SSR) & high-performance routing.",
        projects: ["Art Meat & Grill", "Intrazero", "MySpace"],
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        x: 312,
        y: 126,
        detail: "Utility-first design systems crafted for speed and responsive precision.",
        projects: ["Art Meat & Grill", "IAssets", "SVOIMDB", "MySpace"],
      },
      {
        id: "angular",
        name: "Angular",
        x: 130,
        y: 222,
        detail: "Structured single-page applications with reactive state and routing.",
        projects: ["Noxe"],
        labelOffset: "bottom",
      },
      {
        id: "vue",
        name: "Vue / Nuxt",
        x: 245,
        y: 238,
        detail: "Reactive component systems and server-rendered web applications.",
        projects: ["Client Web Applications"],
        labelOffset: "bottom",
      },
      {
        id: "bootstrap",
        name: "Bootstrap & SCSS",
        x: 342,
        y: 204,
        detail: "Modular stylesheets and responsive corporate UI layouts.",
        projects: ["Intrazero", "3Brothers", "StarWarsGeek", "Noxe"],
        labelOffset: "bottom",
      },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [0, 3],
      [3, 4],
      [4, 5],
      [2, 5],
      [1, 4],
    ],
  },
  {
    id: "shopify",
    name: "Shopify Headless",
    code: "LYR // COM",
    color: "#e2b46b",
    stars: [
      {
        id: "shopify",
        name: "Shopify",
        x: 454,
        y: 112,
        detail: "Custom e-commerce storefronts, standard Shopify builds & storefront flows.",
        projects: ["Elaia", "Alqurm"],
      },
      {
        id: "hydrogen",
        name: "Hydrogen",
        x: 542,
        y: 62,
        detail: "React-based headless Shopify storefronts built for speed and flexibility.",
        projects: ["Elaia", "Alqurm"],
      },
      {
        id: "oxygen",
        name: "Oxygen",
        x: 622,
        y: 128,
        detail: "Global edge deployment platform for Shopify Hydrogen storefronts.",
        projects: ["Elaia", "Alqurm"],
      },
      {
        id: "storefront",
        name: "Storefront API",
        x: 526,
        y: 184,
        detail: "Real-time product listings, collections, cart state & checkout integration.",
        projects: ["Elaia", "Alqurm"],
        labelOffset: "bottom",
      },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [1, 3],
    ],
  },
  {
    id: "backend",
    name: "Backend & Data",
    code: "ORI // API",
    color: "#88c090",
    stars: [
      {
        id: "node",
        name: "Node.js",
        x: 734,
        y: 102,
        detail: "Full-stack JavaScript backend runtime for scalable client applications.",
        projects: ["Art Meat & Grill", "Innovex Agency"],
      },
      {
        id: "express",
        name: "Express.js",
        x: 842,
        y: 78,
        detail: "RESTful API routing, authentication/authorization & custom CRMs.",
        projects: ["Art Meat & Grill", "Innovex Agency"],
      },
      {
        id: "mongodb",
        name: "MongoDB",
        x: 904,
        y: 174,
        detail: "Flexible data modeling, analytics tracking & admin operations storage.",
        projects: ["Art Meat & Grill", "Innovex Agency"],
      },
      {
        id: "laravel",
        name: "PHP & Laravel",
        x: 814,
        y: 256,
        detail: "Secure backend modules, Blade templates & enterprise APIs.",
        projects: ["IAssets", "3Brothers", "Intrazero"],
        labelOffset: "bottom",
      },
      {
        id: "rest",
        name: "REST APIs",
        x: 710,
        y: 212,
        detail: "Seamless third-party and full-stack API architecture & integration.",
        projects: ["IAssets", "Art Meat & Grill", "Intrazero", "SVOIMDB"],
        labelOffset: "bottom",
      },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 0],
    ],
  },
  {
    id: "core",
    name: "Engineering Core",
    code: "CAS // SYS",
    color: "#f0eee9",
    stars: [
      {
        id: "ts",
        name: "TypeScript",
        x: 168,
        y: 348,
        detail: "Strict end-to-end typing across frontend components and backend services.",
        projects: ["Art Meat & Grill", "IAssets", "Intrazero", "MySpace"],
        labelOffset: "bottom",
      },
      {
        id: "js",
        name: "JavaScript",
        x: 298,
        y: 322,
        detail: "Deep mastery across the modern JavaScript ecosystem.",
        projects: ["All Web Projects"],
      },
      {
        id: "state",
        name: "State Management",
        x: 432,
        y: 368,
        detail: "Predictable client state, cart persistence & complex data tables.",
        projects: ["Elaia", "Alqurm", "IAssets"],
        labelOffset: "bottom",
      },
      {
        id: "clean",
        name: "Clean Arch & SOLID",
        x: 576,
        y: 318,
        detail: "Maintainable abstractions, OOP design patterns & clean module boundaries.",
        projects: ["Innovex Agency", "Intrazero"],
      },
      {
        id: "dsa",
        name: "DSA & Patterns",
        x: 712,
        y: 368,
        detail: "Data structures, algorithms & scalable engineering foundations.",
        projects: ["CS B.Sc. · Production Systems"],
        labelOffset: "bottom",
      },
      {
        id: "seo",
        name: "SSR, SEO & Git",
        x: 846,
        y: 332,
        detail: "Optimized load times, search visibility & disciplined version control.",
        projects: ["Intrazero", "Art Meat & Grill", "Elaia", "Alqurm"],
      },
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
    ],
  },
];

// Faint decorative background field stars inside the chart
const DUST_STARS = [
  [54, 48], [148, 42], [280, 44], [392, 66], [492, 26], [670, 52],
  [788, 34], [946, 56], [42, 274], [94, 386], [232, 396], [374, 276],
  [486, 262], [634, 254], [768, 294], [932, 278], [520, 404], [890, 402],
];

export function SkillsSection() {
  const [activeGroupId, setActiveGroupId] = useState<string | null>(null);
  const [selected, setSelected] = useState<{
    constellation: Constellation;
    star: StarSkill;
  }>({
    constellation: CONSTELLATIONS[1],
    star: CONSTELLATIONS[1].stars[1], // Hydrogen default
  });

  const focusStar = (constellation: Constellation, star: StarSkill) => {
    setSelected({ constellation, star });
    setActiveGroupId(constellation.id);
    window.dispatchEvent(
      new CustomEvent("space-hover", { detail: { planet: "saturn" } })
    );
  };

  return (
    <AnimatedSection id="skills" className="py-10 sm:py-16">
      <div className="max-w-6xl 2xl:max-w-7xl 4k:max-w-[1520px] mx-auto">
        <SectionTitle
          planet="saturn"
          number="02"
          title="Star Constellations"
          subtitle="Explore connected constellations across frontend, headless Shopify, backend, and engineering core."
        />

        {/* Minimal Constellation Legend */}
        <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 mb-6 text-[11px] sm:text-xs font-mono">
          <button
            onClick={() => setActiveGroupId(null)}
            className={`pb-1 border-b transition-colors cursor-pointer uppercase tracking-[0.16em] ${
              activeGroupId === null
                ? "text-foreground border-primary"
                : "text-muted-foreground border-transparent hover:text-foreground"
            }`}
          >
            All Sky
          </button>
          {CONSTELLATIONS.map((c) => {
            const isActive = activeGroupId === c.id;
            return (
              <button
                key={c.id}
                onClick={() => {
                  setActiveGroupId(isActive ? null : c.id);
                  setSelected({ constellation: c, star: c.stars[0] });
                }}
                className={`inline-flex items-center gap-2 pb-1 border-b transition-colors cursor-pointer uppercase tracking-[0.14em] ${
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground border-transparent hover:text-foreground"
                }`}
                style={{ borderColor: isActive ? c.color : undefined }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: c.color,
                    boxShadow: isActive ? `0 0 10px ${c.color}` : "none",
                  }}
                />
                {c.name}
              </button>
            );
          })}
        </div>

        {/* Mobile & Small Tablet (< 768px): Zero-horizontal-scroll vertical Star Constellations */}
        <div className="md:hidden space-y-6">
          {CONSTELLATIONS.filter(
            (c) => activeGroupId === null || activeGroupId === c.id
          ).map((constellation) => (
            <div key={constellation.id} className="space-y-2.5">
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] uppercase">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{
                    backgroundColor: constellation.color,
                    boxShadow: `0 0 8px ${constellation.color}`,
                  }}
                />
                <span style={{ color: constellation.color }}>{constellation.name}</span>
                <span className="h-px flex-1 bg-white/[0.08]" />
              </div>

              <div className="relative pl-4 space-y-1">
                <span
                  aria-hidden="true"
                  className="absolute left-[5px] top-3 bottom-3 w-px"
                  style={{ backgroundColor: `${constellation.color}45` }}
                />
                <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
                  {constellation.stars.map((star) => {
                    const isSelected = selected.star.id === star.id;
                    return (
                      <button
                        key={star.id}
                        onClick={() => focusStar(constellation, star)}
                        className={`relative flex items-center gap-2 py-2 px-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-white/[0.06] text-foreground"
                            : "text-foreground/75 hover:text-foreground hover:bg-white/[0.03]"
                        }`}
                      >
                        <span
                          className="w-2 h-2 rounded-full shrink-0 transition-transform"
                          style={{
                            backgroundColor: isSelected ? constellation.color : "#f0eee9",
                            boxShadow: isSelected ? `0 0 10px ${constellation.color}` : "none",
                            transform: isSelected ? "scale(1.25)" : "scale(1)",
                          }}
                        />
                        <span
                          className="text-xs font-medium leading-tight truncate"
                          style={{ color: isSelected ? constellation.color : undefined }}
                        >
                          {star.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet Large, Desktop & 4K (>= 768px): Full Open-Space Interactive Constellation Chart */}
        <div className="hidden md:block relative w-full">
          <svg
            viewBox="0 0 980 430"
            className="w-full h-auto select-none"
            role="img"
            aria-label="Interactive Star Constellations of Technical Skills"
          >
            <defs>
              <filter id="constellation-glow" x="-80%" y="-80%" width="260%" height="260%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Subtle celestial meridian arcs */}
            <g opacity="0.06" stroke="#f0eee9" fill="none">
              <circle cx="490" cy="215" r="170" strokeWidth="0.75" />
              <circle cx="490" cy="215" r="320" strokeWidth="0.7" strokeDasharray="3 9" />
              <line x1="20" y1="215" x2="960" y2="215" strokeWidth="0.5" />
              <line x1="490" y1="15" x2="490" y2="415" strokeWidth="0.5" />
            </g>

            {/* Ambient field dust stars */}
            {DUST_STARS.map(([dx, dy], idx) => (
              <circle
                key={idx}
                cx={dx}
                cy={dy}
                r={idx % 3 === 0 ? 1.3 : 0.85}
                fill="#f0eee9"
                opacity={idx % 2 === 0 ? 0.28 : 0.16}
              />
            ))}

            {/* 4 Interactive Constellations */}
            {CONSTELLATIONS.map((constellation) => {
              const isHighlighted =
                activeGroupId === null || activeGroupId === constellation.id;
              const isExactFocus = activeGroupId === constellation.id;

              return (
                <g
                  key={constellation.id}
                  style={{
                    opacity: isHighlighted ? 1 : 0.24,
                    transition: "opacity 280ms ease",
                  }}
                >
                  {/* Constellation edges */}
                  {constellation.edges.map(([aIdx, bIdx], eIdx) => {
                    const a = constellation.stars[aIdx];
                    const b = constellation.stars[bIdx];
                    return (
                      <line
                        key={eIdx}
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke={constellation.color}
                        strokeOpacity={isExactFocus ? 0.78 : 0.3}
                        strokeWidth={isExactFocus ? 1.6 : 1.1}
                        style={{ transition: "stroke-opacity 280ms ease, stroke-width 280ms ease" }}
                      />
                    );
                  })}

                  {/* Stars */}
                  {constellation.stars.map((star) => {
                    const isSelected = selected.star.id === star.id;
                    const labelY = star.labelOffset === "bottom" ? star.y + 22 : star.y - 14;

                    return (
                      <g
                        key={star.id}
                        className="cursor-pointer"
                        data-cursor={star.name.toUpperCase()}
                        onMouseEnter={() => focusStar(constellation, star)}
                        onClick={() => focusStar(constellation, star)}
                      >
                        {/* Generous invisible hit area */}
                        <circle cx={star.x} cy={star.y} r="22" fill="transparent" />

                        {/* Outer pulsing ring on selected star */}
                        {isSelected && (
                          <circle
                            cx={star.x}
                            cy={star.y}
                            r="13"
                            fill="none"
                            stroke={constellation.color}
                            strokeOpacity="0.6"
                            strokeWidth="1.2"
                          />
                        )}

                        {/* Soft star halo */}
                        <circle
                          cx={star.x}
                          cy={star.y}
                          r={isSelected ? 9 : 6}
                          fill={constellation.color}
                          opacity={isSelected ? 0.28 : 0.14}
                        />

                        {/* Star core */}
                        <circle
                          cx={star.x}
                          cy={star.y}
                          r={isSelected ? 5 : 3.6}
                          fill={isSelected ? constellation.color : "#f0eee9"}
                          filter="url(#constellation-glow)"
                        />

                        {/* Crisp star label */}
                        <text
                          x={star.x}
                          y={labelY}
                          textAnchor="middle"
                          fill={isSelected ? constellation.color : "#f0eee9"}
                          fillOpacity={isSelected ? 1 : 0.85}
                          fontSize={isSelected ? "13" : "12"}
                          fontWeight={isSelected ? "600" : "500"}
                          style={{
                            fontFamily: "var(--font-space-grotesk), system-ui, sans-serif",
                            transition: "fill 200ms ease",
                          }}
                        >
                          {star.name}
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Clean Borderless Celestial Detail Readout */}
        <motion.div
          key={selected.star.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="mt-6 pt-6 border-t border-white/[0.09] grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
        >
          <div className="md:col-span-4">
            <p
              className="font-mono text-[11px] uppercase tracking-[0.18em] mb-1"
              style={{ color: selected.constellation.color }}
            >
              {selected.constellation.code} · {selected.constellation.name}
            </p>
            <h3 className="text-2xl font-bold tracking-tight text-foreground">
              {selected.star.name}
            </h3>
          </div>

          <p className="md:col-span-5 text-sm text-foreground/78 leading-relaxed">
            {selected.star.detail}
          </p>

          <div className="md:col-span-3 md:text-right">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-1">
              Shipped In
            </p>
            <p className="text-sm font-medium text-foreground/90">
              {selected.star.projects.join(" · ")}
            </p>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
