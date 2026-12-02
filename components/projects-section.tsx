"use client";

import type React from "react";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useTransform,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import {
  ArrowUpRight,
  Github,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { SectionTitle } from "./planets";

interface Project {
  title: string;
  year: string;
  category: string;
  subtitle?: string;
  description: string;
  technologies: string[];
  features?: string[];
  github?: string;
  live: string;
  image: string;
}

const projects: Project[] = [
  {
    title: "Elaia",
    year: "2026",
    category: "Headless Commerce",
    subtitle: "Headless Shopify E-Commerce Storefront",
    description:
      "Built a custom headless e-commerce storefront for Tasteelaia using React, Shopify Hydrogen, and Oxygen. Connected the frontend to the Shopify Storefront API for product listings, cart functionality, and responsive shopping pages.",
    technologies: ["React", "Shopify", "Hydrogen", "Oxygen", "Storefront API"],
    features: [
      "Headless Commerce Architecture: Built a custom storefront with React and Shopify Hydrogen, deployed on Shopify Oxygen.",
      "Storefront API Integration: Connected live product listings, collections, and variant data directly via the Shopify Storefront API.",
      "Responsive Shopping Experience: Engineered smooth cart functionality and mobile-first product browsing pages.",
    ],
    github: "#",
    live: "https://beta.tasteelaia.com/",
    image: "/elaia.webp",
  },
  {
    title: "Alqurm",
    year: "2026",
    category: "Headless Commerce",
    subtitle: "Custom Headless Shopify Storefront",
    description:
      "Developed and deployed a headless Shopify storefront for Alqurm with React, Hydrogen, and Oxygen. Built responsive storefront components, product browsing views, and cart/checkout flows connected to the Shopify Storefront API.",
    technologies: ["React", "Shopify", "Hydrogen", "Oxygen", "Storefront API"],
    features: [
      "Hydrogen & Oxygen Deployment: Developed and deployed a fast headless Shopify storefront powered by React, Hydrogen, and Oxygen.",
      "Modular Storefront UI: Built responsive storefront components and clean product browsing views tailored for modern e-commerce.",
      "Cart & Checkout Flows: Connected cart management and checkout workflows directly to the Shopify Storefront API.",
    ],
    github: "#",
    live: "https://beta.alqurm.com/",
    image: "/alqurm.webp",
  },
  {
    title: "Art Meat & Grill (AMG)",
    year: "2026",
    category: "Full-Stack Platform",
    subtitle: "Full-Stack Restaurant Platform & Custom CRM",
    description:
      "Developed the complete digital platform for 'Art Meat and Grill (AMG)' from scratch, transforming a static Figma design into a highly dynamic, production-ready web application with custom operations management.",
    technologies: [
      "Next.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "TypeScript",
      "Tailwind CSS",
      "i18n",
    ],
    features: [
      "Modern Tech Stack: Built from the ground up utilizing Next.js, Node.js, Express.js, and MongoDB.",
      "Advanced Custom CRM: Developed a secure backend dashboard featuring strict authentication and robust data validation to manage operations.",
      "Built-in Analytics: Integrated a custom tracker system within the CRM dashboard to monitor visitor traffic and user interactions.",
      "Full Localization: Implemented seamless English & Arabic multi-language support.",
    ],
    github: "#",
    live: "https://artmeat.ae/",
    image: "/artmeat.webp",
  },
  {
    title: "IAssets",
    year: "2026",
    category: "Enterprise SaaS",
    subtitle: "Healthcare & Medical Asset Management System",
    description:
      "At Intrazero, contributed to a comprehensive assets management system tailored for medical facilities and organizations with dynamic data tables, React UI modules, and PHP Laravel backend API integration.",
    technologies: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "PHP",
      "Laravel",
      "API Integration",
    ],
    features: [
      "Dynamic Data Tables: Built administrative dashboards with advanced filtering, sorting, and pagination for heavy inventory datasets.",
      "Asset Lifecycle Tracking: Comprehensive tracking system for medical equipment, allocations, and maintenance.",
      "React & Laravel Architecture: Engineered responsive React UI modules alongside secure PHP Laravel backend APIs.",
    ],
    github: "#",
    live: "https://iassets.intrazero.org/",
    image: "/iassets.webp",
  },
  {
    title: "3Brothers",
    year: "2025",
    category: "Corporate Web",
    subtitle: "Corporate Showcase & Interactive Product Catalog",
    description:
      "At Intrazero, executed the full frontend build for a corporate data show site with an interactive, filterable product catalog, AJAX lead generation forms, and a secure sign-in system.",
    technologies: ["HTML", "CSS", "Bootstrap", "JavaScript", "AJAX", "PHP", "Laravel"],
    features: [
      "Interactive Product Filtering: Dynamic catalog with multi-category search based on technical specifications.",
      "AJAX & Laravel Integration: Asynchronous form submissions for distributor and client lead generation.",
      "Responsive Showcase: Corporate-grade presentation optimized across desktop, tablet, and mobile.",
    ],
    github: "#",
    live: "https://3-brothers.com/",
    image: "/3brothers.webp",
  },
  {
    title: "Intrazero",
    year: "2024",
    category: "Corporate SSR",
    subtitle: "Corporate Portal & High-Performance SSR Website",
    description:
      "At Intrazero, developed and maintained the company's core website ensuring optimal performance, responsiveness, and strong SEO using Next.js SSR, modular SCSS components, and seamless API integration.",
    technologies: ["React", "Next.js", "TypeScript", "SCSS", "Bootstrap"],
    features: [
      "Next.js & SSR Architecture: Server-Side Rendering for fast load times and optimized enterprise SEO.",
      "Complex UI/UX Implementation: Pixel-perfect, responsive layouts built with HTML and SCSS.",
      "Third-Party & Backend APIs: Smooth data flow between frontend and API endpoints.",
    ],
    github: "#",
    live: "https://www.intrazero.com/en",
    image: "/intrazero.webp",
  },
  {
    title: "SVOIMDB",
    year: "2025",
    category: "Media App",
    subtitle: "TMDB Movie & Series Browser (SPA)",
    description:
      "A dynamic online movie and series library, integrating with the TMDB API to display trending content and ratings. Built as a performant Single-Page Application.",
    technologies: ["React.js", "Tailwind CSS", "JavaScript", "Vite"],
    features: [
      "TMDB API Powered: Dynamically pulls and categorizes top-rated, trending, and genre-specific titles.",
      "High Performance SPA: Built with React.js and Vite for instant page transitions.",
    ],
    github: "https://github.com/ahmedfahmy36/SVOIMDB",
    live: "https://ahmedfahmy36.github.io/SVOIMDB/",
    image: "/svoimdb.webp",
  },
  {
    title: "Starwarsgeek",
    year: "2024",
    category: "Interactive Explorer",
    subtitle: "Interactive Star Wars Universe Explorer",
    description:
      "A StarWars movies website that uses SWAPI to display star wars information as characters, films, planets, vehicles, species and spaceships for fans of the Star Wars universe.",
    technologies: ["React.js", "CSS", "Bootstrap", "JavaScript"],
    features: [
      "SWAPI Integration: Connects to the Star Wars API for characters, films, starships, vehicles, and planets.",
      "Interactive Exploration: Dedicated views with search and filtering.",
    ],
    github: "https://github.com/ahmedfahmy36/Starwarsgeek",
    live: "https://ahmedfahmy36.github.io/Starwarsgeek/",
    image: "/starwars.webp",
  },
  {
    title: "Noxe",
    year: "2024",
    category: "Angular SPA",
    subtitle: "Trending Movies & TV Shows Discovery Platform",
    description:
      "A comprehensive online library of trending movies, series, and actors. Integrates with a live API to fetch updated content and display features like ratings, similar to IMDB.",
    technologies: ["HTML", "CSS", "Bootstrap", "JavaScript", "Angular"],
    features: [
      "Real-Time API Integration: Live data for trending movies, series, ratings, and cast members.",
      "Angular SPA Architecture: Component-based frontend with reactive state and routing.",
    ],
    github: "https://github.com/ahmedfahmy36/Noxe",
    live: "https://ahmedfahmy36.github.io/Noxe/home",
    image: "/noxe.webp",
  },
];

function ShowcaseCard({
  project,
  index,
  onSelect,
}: {
  project: Project;
  index: number;
  onSelect: () => void;
}) {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const spotX = useMotionValue(50);
  const spotY = useMotionValue(50);

  const rotateX = useSpring(useTransform(mouseY, [0, 1], [6, -6]), {
    stiffness: 240,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-7, 7]), {
    stiffness: 240,
    damping: 22,
  });

  const spotlight = useMotionTemplate`radial-gradient(300px circle at ${spotX}% ${spotY}%, rgba(226, 180, 107, 0.14), transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px);
    mouseY.set(py);
    spotX.set(px * 100);
    spotY.set(py * 100);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div style={{ perspective: 1000 }} className="h-full">
      <motion.article
        onClick={onSelect}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        data-cursor="OPEN ↗"
        className="group relative rounded-2xl border border-white/[0.09] bg-[#0c101b]/90 hover:border-primary/50 transition-colors duration-300 overflow-hidden flex flex-col h-full cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
      >
        <motion.div
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        />

        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#06080f] border-b border-white/[0.07]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, (max-width: 2560px) 31vw, 24vw"
            priority={index < 3}
            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c101b]/80 via-transparent to-transparent" />
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-full bg-[#06080f]/80 border border-white/15 font-mono text-[10px] tracking-[0.14em] uppercase text-foreground/90">
              {String(index + 1).padStart(2, "0")} · {project.year}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-[#06080f]/80 border border-white/10 font-mono text-[10px] tracking-wider uppercase text-primary">
              {project.category}
            </span>
          </div>
        </div>

        <div className="p-4 sm:p-6 flex-1 flex flex-col relative z-20">
          <div className="flex items-start justify-between gap-3 mb-2">
            <div>
              <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              {project.subtitle && (
                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                  {project.subtitle}
                </p>
              )}
            </div>
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              data-cursor="LIVE ↗"
              className="p-2 rounded-full border border-white/[0.12] text-muted-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors shrink-0"
              aria-label={`Open ${project.title} live site`}
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <p className="text-foreground/72 text-xs sm:text-sm leading-relaxed flex-1 mb-4 line-clamp-3">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-3.5 border-t border-white/[0.07] mt-auto">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-[10px] font-mono text-foreground/80"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="px-2 py-0.5 rounded bg-primary/10 border border-primary/25 text-[10px] font-mono text-primary">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

function ProjectModal({
  index,
  onClose,
  onNavigate,
}: {
  index: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}) {
  const project = index !== null ? projects[index] : null;

  const handlePrev = useCallback(() => {
    if (index === null) return;
    onNavigate((index - 1 + projects.length) % projects.length);
  }, [index, onNavigate]);

  const handleNext = useCallback(() => {
    if (index === null) return;
    onNavigate((index + 1) % projects.length);
  }, [index, onNavigate]);

  useEffect(() => {
    if (index === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [index, onClose, handlePrev, handleNext]);

  return (
    <AnimatePresence>
      {project && index !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4"
          onClick={onClose}
          data-lenis-prevent
          data-modal-open="true"
        >
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl 3xl:max-w-3xl max-h-[90dvh] overflow-auto rounded-2xl border border-white/[0.12] bg-[#0c101b] shadow-2xl"
          >
            <div className="sticky top-0 z-20 flex items-center justify-between px-4 py-3 bg-[#0c101b]/95 backdrop-blur-md border-b border-white/[0.08]">
              <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-primary">
                {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} ·{" "}
                {project.year}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handlePrev}
                  className="p-1.5 rounded-full border border-white/15 text-foreground/80 hover:border-primary hover:text-primary transition-colors cursor-pointer"
                  aria-label="Previous project"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="p-1.5 rounded-full border border-white/15 text-foreground/80 hover:border-primary hover:text-primary transition-colors cursor-pointer"
                  aria-label="Next project"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={onClose}
                  className="ml-1 p-1.5 rounded-full bg-white/[0.06] border border-white/15 text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="relative w-full aspect-video overflow-hidden bg-[#06080f] border-b border-white/[0.08]">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 94vw, 720px"
                priority
                className="object-cover object-top"
              />
            </div>

            <div className="p-5 sm:p-7">
              {project.subtitle && (
                <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-primary mb-2">
                  {project.subtitle}
                </p>
              )}

              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mb-3">
                {project.title}
              </h3>

              <p className="text-foreground/78 text-sm sm:text-[15px] leading-relaxed mb-6">
                {project.description}
              </p>

              {project.features && project.features.length > 0 && (
                <div className="mb-6 pt-5 border-t border-white/[0.08]">
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-3">
                    Key Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {project.features.map((feature, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/80 leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-1.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mb-6 pt-5 border-t border-white/[0.08]">
                <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-3">
                  Technologies
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/[0.04] border border-white/[0.09] text-foreground/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-primary text-primary-foreground hover:opacity-95 transition-opacity flex-1 xs:flex-initial"
                >
                  Visit Live Site
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                {project.github && project.github !== "#" && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium border border-white/15 bg-white/[0.03] text-foreground hover:border-primary hover:text-primary transition-colors flex-1 xs:flex-initial"
                  >
                    <Github className="w-4 h-4" />
                    Source Code
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ProjectsSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  return (
    <>
      <section id="projects" className="relative z-10 py-10 sm:py-16">
        <div className="max-w-6xl 2xl:max-w-7xl 4k:max-w-[1520px] mx-auto px-3.5 xs:px-4 sm:px-6 lg:px-8">
          <SectionTitle
            planet="neptune"
            number="04"
            title="Selected Work"
            subtitle="Production storefronts, full-stack platforms, and interactive web applications."
          />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 4k:grid-cols-4 gap-4 sm:gap-6 3xl:gap-7"
          >
            {projects.map((project, index) => (
              <ShowcaseCard
                key={project.title}
                project={project}
                index={index}
                onSelect={() => setSelectedIndex(index)}
              />
            ))}
          </motion.div>
        </div>
      </section>

      <ProjectModal
        index={selectedIndex}
        onClose={() => setSelectedIndex(null)}
        onNavigate={(nextIdx) => setSelectedIndex(nextIdx)}
      />
    </>
  );
}
