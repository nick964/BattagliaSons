/*
 * Single source for project content, used by the /projects gallery and the
 * homepage "Recent Work" preview. Copy is from the client; don't add specifics
 * (square footage, dollar values, dates, equipment brands) that weren't supplied.
 *
 * Photos are produced by `npm run photos` (see scripts/convert-photos.mjs).
 */

export type ProjectCategory = "commercial" | "healthcare";

export const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  commercial: "Commercial & Office",
  healthcare: "Healthcare & Institutional",
};

export type ProjectImage = {
  src: string;
  alt: string;
  /** Tailwind object-position class for tight crops, e.g. "object-[50%_70%]". */
  position?: string;
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  sector: string;
  /** Omitted when unknown; cards hide the location line. */
  location?: string;
  status?: string;
  featured?: boolean;
  /** Full description, shown on /projects. */
  body: string;
  /** One-line version for the homepage preview. Paraphrased from `body`, no new facts. */
  summary: string;
  cover: ProjectImage;
  /** Extra photos for the /projects gallery (featured project only). */
  gallery?: ProjectImage[];
  specs: { label: string; value: string; accent?: boolean }[];
  footerIcon: string;
  footer: string;
};

const TOWER = "/images/projects/new_patient_tower";

export const PROJECTS: Project[] = [
  {
    slug: "chop-new-patient-tower",
    title: "CHOP New Patient Tower",
    client: "Children's Hospital of Philadelphia",
    category: "healthcare",
    sector: "Healthcare",
    location: "Philadelphia, PA",
    status: "Current Project",
    featured: true,
    body: "Battaglia & Sons is currently on site at Children's Hospital of Philadelphia's new patient tower, delivering critical electrical and low-voltage infrastructure for one of the region's most significant healthcare builds. Our scope includes cable tray installation to carry the tower's power and data backbone, low-voltage security and access control systems, and nurse call systems that connect patients directly with their care teams. It's work where precision, code compliance, and coordination with other trades are non-negotiable.",
    summary: "Cable tray, low-voltage security and access control, and nurse call systems for CHOP's new patient tower.",
    cover: {
      src: `${TOWER}/new-patient-tower-cable-tray-03.webp`,
      alt: "Wire-mesh cable tray mounted along a corridor wall inside the CHOP New Patient Tower during construction",
    },
    gallery: [
      {
        src: `${TOWER}/new-patient-tower-conduit-corridor-01.webp`,
        alt: "Parallel conduit runs sweeping overhead through an unfinished corridor at the CHOP New Patient Tower",
      },
      {
        src: `${TOWER}/new-patient-tower-cable-tray-01.webp`,
        alt: "Wire-mesh cable tray hung beneath ductwork and copper piping at the CHOP New Patient Tower",
      },
      {
        src: `${TOWER}/new-patient-tower-cable-tray-02.webp`,
        alt: "Cable tray carrying color-coded cabling above a doorway at the CHOP New Patient Tower",
      },
      {
        src: `${TOWER}/new-patient-tower-conduit-bends-01.webp`,
        alt: "Bank of large conduits bending down alongside a fire-rated wall at the CHOP New Patient Tower",
      },
    ],
    specs: [
      { label: "Power & Data", value: "Cable Tray" },
      { label: "Low-Voltage", value: "Security & Access" },
      { label: "Patient Care", value: "Nurse Call", accent: true },
    ],
    footerIcon: "local_hospital",
    footer: "Coordinated With Every Trade On Site",
  },
  {
    slug: "chop-morgan-center-vrf",
    title: "CHOP Morgan Center — VRF Installation",
    client: "Children's Hospital of Philadelphia",
    category: "healthcare",
    sector: "Healthcare",
    location: "Philadelphia, PA",
    body: "For Children's Hospital of Philadelphia's Morgan Center, our team handled the electrical installation supporting a new Variable Refrigerant Flow (VRF) HVAC system. VRF systems demand careful power distribution and controls wiring to deliver efficient, zone-by-zone climate control. We worked within an active healthcare environment, keeping disruption to a minimum while meeting the strict standards a pediatric facility requires.",
    summary: "Power distribution and controls wiring for a new VRF HVAC system in an active pediatric facility.",
    cover: {
      src: "/images/projects/morgan_center/morgan-center-lab-conduit-01.webp",
      alt: "Conduit run down a white wall to a wall-mounted device in a lab space at CHOP's Morgan Center",
      position: "object-[50%_72%]",
    },
    specs: [
      { label: "System", value: "VRF HVAC" },
      { label: "Scope", value: "Power & Controls Wiring" },
    ],
    footerIcon: "local_hospital",
    footer: "Active Healthcare Environment",
  },
  {
    slug: "delaware-river-waterfront-corporation",
    title: "Delaware River Waterfront Corporation — Office Electrical",
    client: "Delaware River Waterfront Corporation",
    category: "commercial",
    sector: "Commercial",
    location: "Philadelphia, PA",
    body: "We completed electrical work at the Delaware River Waterfront Corporation's offices, including the outdoor area behind the building. The scope covered power and lighting for the exterior space, with weather-rated equipment and code-compliant installation built to hold up on the waterfront.",
    summary: "Office electrical work plus weather-rated power and lighting for the outdoor space on the waterfront.",
    cover: {
      src: "/images/projects/delawareriver/delaware-river-waterfront-conference-room-01.webp",
      alt: "Conference room with recessed ceiling lighting at the Delaware River Waterfront Corporation offices",
    },
    specs: [
      { label: "Scope", value: "Exterior Power & Lighting" },
      { label: "Equipment", value: "Weather-Rated" },
    ],
    footerIcon: "lightbulb",
    footer: "Built for the Waterfront",
  },
  {
    slug: "union-roofing-office",
    title: "Union Roofing — Office Electrical Installation",
    client: "Union Roofing",
    category: "commercial",
    sector: "Commercial",
    // TODO: add Union Roofing's location (e.g. "City, ST") — not supplied yet.
    location: undefined,
    body: "Battaglia & Sons delivered a complete electrical installation for Union Roofing's office, covering power distribution, lighting, and the circuits needed to support a modern working office. We delivered a clean, code-compliant installation on schedule, so their team could move in and get to work.",
    summary: "A complete office electrical installation, from power distribution to lighting, delivered on schedule.",
    // TODO: replace with a real Union Roofing project photo (add it to photo-originals/ and run `npm run photos`).
    cover: {
      src: "/images/redesign/electrician-on-ladder-installing-pendant-light-fixture.jpg",
      alt: "Electrician on a ladder installing a pendant light fixture (representative photo)",
    },
    specs: [
      { label: "Scope", value: "Power & Lighting" },
      { label: "Delivery", value: "On Schedule" },
    ],
    footerIcon: "domain",
    footer: "Move-In Ready Office",
  },
];
