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
  /** Extra photos for the /projects gallery. */
  gallery?: ProjectImage[];
  /**
   * Instagram reel shown in the project pop-up via Instagram's embed (loads only
   * when the pop-up is open). `credit` is the account that made the video.
   */
  video?: { instagram: string; credit: string };
  specs: { label: string; value: string; accent?: boolean }[];
  footerIcon: string;
  footer: string;
};

const TOWER = "/images/projects/new_patient_tower";
const UNION = "/images/projects/union_roofing_office";

export const PROJECTS: Project[] = [
  {
    slug: "chop-new-patient-tower",
    title: "New Patient Tower",
    client: "Children's Hospital of Philadelphia",
    category: "healthcare",
    sector: "Healthcare",
    location: "Philadelphia, PA",
    status: "Current Project",
    featured: true,
    body: "Battaglia & Sons is currently on site at Children's Hospital of Philadelphia's new patient tower, delivering critical electrical and low-voltage infrastructure for one of the region's most significant healthcare builds. Our scope includes cable tray installation to carry the tower's power and data backbone, low-voltage security and access control systems, and nurse call systems that connect patients directly with their care teams. It's work where precision, code compliance, and coordination with other trades are non-negotiable.",
    summary: "Cable tray, low-voltage security and access control, and nurse call systems for Children's Hospital of Philadelphia's new patient tower.",
    cover: {
      src: `${TOWER}/new-patient-tower-cable-tray-03.webp`,
      alt: "Wire-mesh cable tray mounted along a corridor wall inside the Children's Hospital of Philadelphia New Patient Tower during construction",
    },
    gallery: [
      {
        src: `${TOWER}/new-patient-tower-conduit-corridor-01.webp`,
        alt: "Parallel conduit runs sweeping overhead through an unfinished corridor at the Children's Hospital of Philadelphia New Patient Tower",
      },
      {
        src: `${TOWER}/new-patient-tower-cable-tray-01.webp`,
        alt: "Wire-mesh cable tray hung beneath ductwork and copper piping at the Children's Hospital of Philadelphia New Patient Tower",
      },
      {
        src: `${TOWER}/new-patient-tower-cable-tray-02.webp`,
        alt: "Cable tray carrying color-coded cabling above a doorway at the Children's Hospital of Philadelphia New Patient Tower",
      },
      {
        src: `${TOWER}/new-patient-tower-conduit-bends-01.webp`,
        alt: "Bank of large conduits bending down alongside a fire-rated wall at the Children's Hospital of Philadelphia New Patient Tower",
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
    slug: "chop-morgan-center-o2-sensors",
    title: "Morgan Center — O2 Sensor Installation",
    client: "Children's Hospital of Philadelphia",
    category: "healthcare",
    sector: "Healthcare",
    location: "Philadelphia, PA",
    body: "For Children's Hospital of Philadelphia's Morgan Center, our team handled the O2 sensor installation, running the conduit and wiring for new oxygen sensors and monitors. O2 monitoring is critical safety equipment, so every connection has to be clean, reliable, and code-compliant. We worked within an active healthcare environment, keeping disruption to a minimum while meeting the strict standards a pediatric facility requires.",
    summary: "O2 sensor installation, with conduit and wiring for new oxygen sensors and monitors in an active pediatric facility.",
    cover: {
      src: "/images/projects/morgan_center/morgan-center-lab-conduit-01.webp",
      alt: "Conduit run down a white wall to a wall-mounted O2 sensor in a lab space at Children's Hospital of Philadelphia's Morgan Center",
      position: "object-[50%_72%]",
    },
    gallery: [
      {
        src: "/images/projects/morgan_center/morgan-center-lab-conduit-02.webp",
        alt: "Conduit dropping from the ceiling to a wall-mounted O2 sensor beside lab shelving at Children's Hospital of Philadelphia's Morgan Center",
      },
      {
        src: "/images/projects/morgan_center/morgan-center-gas-monitor-03.webp",
        alt: "Conduit and flexible cable feeding a wall-mounted O2 gas monitor and junction box at Children's Hospital of Philadelphia's Morgan Center",
      },
    ],
    specs: [
      { label: "System", value: "O2 Sensors" },
      { label: "Scope", value: "Conduit & Wiring" },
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
    gallery: [
      {
        src: "/images/projects/delawareriver/delaware-river-waterfront-conference-room-02.webp",
        alt: "Flat-panel ceiling lights and a wall-mounted display in a conference room at the Delaware River Waterfront Corporation offices",
      },
    ],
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
    location: "Philadelphia, PA",
    body: "Battaglia & Sons delivered a complete electrical installation for Union Roofing's office, covering power distribution, lighting, and the circuits needed to support a modern working office. We delivered a clean, code-compliant installation on schedule, so their team could move in and get to work.",
    summary: "A complete office electrical installation, from power distribution to lighting, delivered on schedule.",
    cover: {
      src: `${UNION}/union-roofing-neon-sign-01.webp`,
      alt: "Illuminated Union Roofing neon sign on the wall at the end of a corridor in their Philadelphia office",
    },
    gallery: [
      {
        src: `${UNION}/union-roofing-linear-pendant-wood-slat-ceiling-01.webp`,
        alt: "Linear LED pendant hung beneath a wood-slat ceiling in a Union Roofing conference room",
      },
      {
        src: `${UNION}/union-roofing-wood-slat-ceiling-linear-lights-01.webp`,
        alt: "Linear LED fixtures running along a wood-slat ceiling down the Union Roofing office corridor",
      },
      {
        src: `${UNION}/union-roofing-conference-room-ceiling-pendant-01.webp`,
        alt: "Recessed square downlights and a linear pendant beneath a wood-slat ceiling panel at Union Roofing",
      },
      {
        src: `${UNION}/union-roofing-corridor-linear-lights-01.webp`,
        alt: "Linear LED lights set into the wood-slat corridor ceiling leading to the Union Roofing reception area",
      },
      {
        src: `${UNION}/union-roofing-downlights-exit-sign-02.webp`,
        alt: "Recessed square downlights and an exit sign above linear lights on a wood-slat soffit at Union Roofing",
      },
      {
        src: `${UNION}/union-roofing-downlights-exit-sign-01.webp`,
        alt: "Grid of recessed square downlights with an illuminated exit sign at Union Roofing",
      },
      {
        src: `${UNION}/union-roofing-recessed-square-downlights-01.webp`,
        alt: "Rows of recessed square LED downlights across a high white ceiling at Union Roofing",
      },
      {
        src: `${UNION}/union-roofing-recessed-square-downlights-02.webp`,
        alt: "Recessed square LED downlights laid out across an acoustic tile ceiling at Union Roofing",
      },
      {
        src: `${UNION}/union-roofing-wood-slat-stairwell-ceiling-01.webp`,
        alt: "Linear lights set into the wood-slat ceiling above the Union Roofing stairwell",
      },
      {
        src: `${UNION}/union-roofing-troffer-ceiling-01.webp`,
        alt: "LED flat-panel troffers lighting a drop ceiling in a Union Roofing office",
      },
      {
        src: `${UNION}/union-roofing-bathroom-recessed-lights-01.webp`,
        alt: "Round recessed LED lights over a tiled shower in the Union Roofing office bathroom",
      },
      {
        src: `${UNION}/union-roofing-warehouse-high-bay-lights-01.webp`,
        alt: "LED high-bay fixtures mounted to the steel roof structure of the Union Roofing warehouse",
      },
      {
        src: `${UNION}/union-roofing-warehouse-high-bay-lights-02.webp`,
        alt: "LED high-bay lights and conduit runs across the open steel-joist ceiling of the Union Roofing warehouse",
      },
    ],
    video: { instagram: "https://www.instagram.com/reel/DJaXkVlOnyv/", credit: "cjackson_contractors" },
    specs: [
      { label: "Scope", value: "Power & Lighting" },
      { label: "Delivery", value: "On Schedule" },
    ],
    footerIcon: "domain",
    footer: "Move-In Ready Office",
  },
];
