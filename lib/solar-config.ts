export type PlanetId = "mars" | "saturn" | "jupiter" | "neptune" | "earth";

export interface PlanetDestination {
  id: PlanetId;
  hash: string;
  name: string;
  sectionLabel: string;
  tagline: string;
  number: string;
  /** Orbit radius as a fraction of half the min stage dimension (0..1) */
  orbitRatio: number;
  /** Visual size in px on desktop */
  size: number;
  /** Angular speed in radians per second */
  speed: number;
  /** Starting angle in radians */
  initialAngle: number;
  /** Signature glow accent */
  glow: string;
  /** Atmospheric destination tint */
  tint: string;
}

export const PLANET_DESTINATIONS: PlanetDestination[] = [
  {
    id: "mars",
    hash: "about",
    name: "Mars",
    sectionLabel: "About Me",
    tagline: "Full-Stack Developer · Cairo · CS B.Sc.",
    number: "01",
    orbitRatio: 0.34,
    size: 36,
    speed: 0.22,
    initialAngle: -0.65,
    glow: "#d97757",
    tint: "rgba(217, 119, 87, 0.14)",
  },
  {
    id: "earth",
    hash: "contact",
    name: "Earth",
    sectionLabel: "Contact",
    tagline: "Direct channels & WhatsApp signal",
    number: "05",
    orbitRatio: 0.5,
    size: 40,
    speed: -0.17,
    initialAngle: 2.3,
    glow: "#7aa2f7",
    tint: "rgba(122, 162, 247, 0.14)",
  },
  {
    id: "jupiter",
    hash: "experience",
    name: "Jupiter",
    sectionLabel: "Experience",
    tagline: "Innovex Agency & Intrazero flight log",
    number: "03",
    orbitRatio: 0.66,
    size: 52,
    speed: 0.13,
    initialAngle: 0.95,
    glow: "#d4a574",
    tint: "rgba(212, 165, 116, 0.14)",
  },
  {
    id: "saturn",
    hash: "skills",
    name: "Saturn",
    sectionLabel: "Skills",
    tagline: "Interactive star constellations map",
    number: "02",
    orbitRatio: 0.82,
    size: 50,
    speed: -0.1,
    initialAngle: -2.25,
    glow: "#e2b46b",
    tint: "rgba(226, 180, 107, 0.14)",
  },
  {
    id: "neptune",
    hash: "projects",
    name: "Neptune",
    sectionLabel: "Projects",
    tagline: "Elaia, Alqurm, AMG, IAssets & 5 more",
    number: "04",
    orbitRatio: 0.98,
    size: 44,
    speed: 0.08,
    initialAngle: -0.18,
    glow: "#6b93d6",
    tint: "rgba(107, 147, 214, 0.16)",
  },
];

/** Ordered journey sequence when clicking "Next Planet" inside destinations */
export const JOURNEY_ORDER: PlanetId[] = [
  "mars",
  "saturn",
  "jupiter",
  "neptune",
  "earth",
];

export function getPlanetById(id: PlanetId): PlanetDestination {
  return PLANET_DESTINATIONS.find((p) => p.id === id) || PLANET_DESTINATIONS[0];
}

export function getPlanetByHash(hash: string): PlanetId | null {
  const clean = hash.replace(/^#/, "").toLowerCase();
  const match = PLANET_DESTINATIONS.find(
    (p) => p.hash === clean || p.id === clean
  );
  return match ? match.id : null;
}
