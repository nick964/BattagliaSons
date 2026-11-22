import type { Metadata } from "next";
import Image from "next/image";
import Icon from "../components/Icon";
import { EMAIL_COMPLIANCE, EMAIL_ESTIMATING, EMAIL_SAFETY, LICENSES, METRICS, OWNER, PHONE_DISPLAY, PHONE_HREF, mailto } from "../lib/site";

export const metadata: Metadata = {
  title: "Safety & Accreditations",
  description:
    "250,000+ field hours without a lost-time incident, 0.72 EMR, WBE certification, OSHA 30/10, NFPA 70E arc flash compliance and $5M bonding & liability coverage.",
};

/*
 * When a real prequalification PDF exists, drop it in /public/docs and set its
 * path here — the button switches from an email request to a direct download.
 */
const PREQUAL_PACKET_URL: string | null = null;

type Credential = {
  icon: string;
  kicker: string;
  title: string;
  body: string;
  rows: { label: string; value: string; accent?: boolean }[];
};

const CREDENTIALS: Credential[] = [
  {
    icon: "diversity_3",
    kicker: "Diversity & Inclusion",
    title: "Certified WBE Enterprise",
    body: "Nationally and state-recognized Woman-Owned Business Enterprise. Helping general contractors and public entities meet and surpass diverse subcontracting compliance goals.",
    rows: [
      { label: "Certification", value: "WBENC Certified" },
      { label: "Public Utilization", value: "Prime / Sub Eligible", accent: true },
    ],
  },
  {
    icon: "health_and_safety",
    kicker: "Field Qualifications",
    title: "OSHA 30 / OSHA 10 Certified",
    body: "100% of field supervisors carry current OSHA 30-hour cards. All journeymen and apprentice crews complete mandatory OSHA 10 hazard recognition training prior to job deployment.",
    rows: [
      { label: "Supervisors", value: "100% OSHA 30 Trained", accent: true },
      { label: "Field Technicians", value: "OSHA 10 Standard" },
    ],
  },
  {
    icon: "bolt",
    kicker: "Electrical Safety Standard",
    title: "NFPA 70E Arc Flash Compliance",
    body: "Rigorous energized-work procedures, cal/cm² incident energy analysis, approach boundary protection, and strict adherence to electrical workplace safety codes.",
    rows: [
      { label: "Live Panel Work", value: "Permitted & De-Energized First", accent: true },
      { label: "Rated Equipment", value: "Arc-Rated PPE, Calibrated" },
    ],
  },
  {
    icon: "shield",
    kicker: "Financial Underwriting",
    title: `${METRICS.bonding} Bonding & Liability Insurance`,
    body: "Broad-form comprehensive general liability, excess umbrella, completed operations, and surety bond lines for commercial and industrial procurement.",
    rows: [
      { label: "Liability Umbrella", value: "$5,000,000 Aggregate", accent: true },
      { label: "Surety Bonding", value: "A+ Rated Carriers" },
    ],
  },
  {
    icon: "workspace_premium",
    kicker: "State Licenses",
    title: "Certified Master Electricians",
    body: "Full jurisdictional qualification to pull municipal and high-capacity industrial permits across the entire Delaware Valley and Mid-Atlantic corridor.",
    rows: LICENSES.map((l) => ({ label: `${l.state}`, value: l.number, accent: true })),
  },
  {
    icon: "handshake",
    kicker: "Craftsmanship Standards",
    title: "NECA & IBEW Affiliated",
    body: "Active partnership with the National Electrical Contractors Association and organized labor, ensuring precision training, continuous safety upskilling, and peak craft productivity.",
    rows: [
      { label: "Contractor Body", value: "NECA Member Firm" },
      { label: "Labor Standards", value: "Master Apprenticeship", accent: true },
    ],
  },
];

const PILLARS = [
  {
    icon: "assignment_turned_in",
    title: "Daily Job Safety Analyses (JSA)",
    body: "Every shift begins with an on-site hazard audit, identifying unexpected live circuits, pinch points, atmospheric conditions, and specialized lockout requirements before tools touch conductors.",
  },
  {
    icon: "security",
    title: "Strict PPE Enforcement & Calibration",
    body: "Daily visual inspections and certified lab testing of insulated hand tools, dielectric footwear, flash-rated arc hoods, and voltage-rated gloves (Class 00 through Class 4).",
  },
  {
    icon: "camera",
    title: "Infrared Thermography Pre-Commissioning",
    body: "Thermal imaging detects high-resistance connections and thermal anomalies under load prior to facility turnover, preventing catastrophic arc faults and equipment failure.",
  },
  {
    icon: "school",
    title: "Master Craftsman Continuing Education",
    body: "Mandatory ongoing technical credits covering updated National Electrical Code requirements, smart industrial automation, solar photovoltaic interconnection, and battery storage safety.",
  },
];

const PACKET_ITEMS = [
  "Current Year OSHA 300 / 300A Logs",
  "W-9 & Certificate of Insurance (COI)",
  "WBE State / WBENC Certificates",
  "PA, NJ, DE Master Licenses",
];

const DOC_MATRIX = [
  ["Experience Mod Rate (EMR)", `${METRICS.emr} Verified`],
  ["General Liability Coverage", "$2M / $4M Agg."],
  ["Excess Umbrella Coverage", "$5,000,000"],
  ["Bonding & Liability Capacity", METRICS.bonding],
  ["Enterprise Diversity Type", "WBE Certified"],
];

export default function SafetyPage() {
  const emrPct = Math.round(Number(METRICS.emr) * 100);
  const packetHref = PREQUAL_PACKET_URL ?? mailto(EMAIL_COMPLIANCE, "Subcontractor Prequalification Packet Request");

  return (
    <div className="flex flex-col w-full">
      {/* Hero + incident metric */}
      <section className="relative w-full bg-surface-container-low overflow-hidden py-space-xl">
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute left-1/3 -bottom-20 w-80 h-80 rounded-full bg-secondary-container/30 blur-2xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-margin relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="inline-flex items-center gap-space-xs bg-surface-container-lowest shadow-sm rounded-full px-space-md py-space-xs mb-space-md">
                <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                <span className="font-label-md text-label-md text-primary tracking-wider uppercase font-semibold">Tri-State Accredited Electrical Infrastructure</span>
              </div>
              <h1 className="font-display-lg text-display-lg text-on-surface mb-space-md">Zero-Compromise Safety Culture &amp; Industry Accreditations</h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-space-lg">
                Certified master electricians, rigorous OSHA compliance, and comprehensive insurance coverage safeguarding every
                commercial job site. Built for high-stakes mission-critical facilities.
              </p>
              <div className="flex flex-wrap items-center gap-space-md">
                <a
                  className="bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg uppercase px-space-lg py-space-md rounded-lg shadow-sm transition-all flex items-center gap-space-xs"
                  href="#compliance-packet"
                >
                  <Icon name="verified_user" className="text-[18px]" />
                  <span>Prequalification Packet</span>
                </a>
                <a
                  className="bg-surface-container-lowest hover:bg-surface-container text-on-surface border border-surface-container-high font-label-lg text-label-lg uppercase px-space-lg py-space-md rounded-lg shadow-sm transition-all flex items-center gap-space-xs"
                  href="#safety-directors"
                >
                  <Icon name="contacts" className="text-[18px] text-primary" />
                  <span>Safety Directorate</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-md relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-primary" />
                <div className="flex items-center justify-between pb-space-sm">
                  <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant font-semibold">Incident Record</span>
                  <span className="inline-flex items-center gap-1 font-label-sm text-label-sm bg-primary/10 text-primary font-bold px-2 py-0.5 rounded">
                    <Icon name="shield_with_heart" className="text-[14px]" /> Zero Lost-Time
                  </span>
                </div>
                <div className="my-space-md">
                  <span className="font-display-lg text-display-lg text-primary leading-none font-bold">250,000+</span>
                  <p className="font-headline-sm text-headline-sm text-on-surface font-bold mt-1">Field Work-Hours Without a Lost-Time Incident</p>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                    Audited Tri-State institutional, high-voltage industrial, and utility infrastructure installations across
                    PA, NJ, and DE.
                  </p>
                </div>
                <div className="bg-surface-container-low rounded-lg p-space-md mt-space-md">
                  <div className="flex flex-wrap items-center justify-between gap-x-space-sm font-label-md text-label-md text-on-surface mb-2 font-semibold">
                    <span>Experience Modification Rate (EMR)</span>
                    <span className="text-primary font-bold">{METRICS.emr} (Industry Benchmark: 1.0)</span>
                  </div>
                  <div
                    className="w-full bg-surface-container-high h-2 rounded-full overflow-hidden"
                    role="meter"
                    aria-label="EMR relative to industry benchmark of 1.0"
                    aria-valuemin={0}
                    aria-valuemax={1}
                    aria-valuenow={Number(METRICS.emr)}
                  >
                    <div className="bg-primary h-full rounded-full" style={{ width: `${emrPct}%` }} />
                  </div>
                  <div className="flex items-center justify-between font-label-sm text-label-sm text-on-surface-variant mt-1.5">
                    <span>Lower is safer</span>
                    <span>{100 - emrPct}% below benchmark</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credential matrix */}
      <section className="w-full py-space-xl bg-surface-bright">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-lg">
            <div>
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-bold">Verified Credentials</span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface mt-1">Master Accreditations &amp; Institutional Standing</h2>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md mt-2 md:mt-0">
              Fully licensed, bonded, and certified for public, healthcare, and enterprise commercial construction.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
            {CREDENTIALS.map((c) => (
              <div
                key={c.title}
                className="bg-surface-container-lowest border border-surface-container-high rounded-xl p-space-lg shadow-sm hover:shadow-md hover:border-primary transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-lg bg-surface-container-low text-primary flex items-center justify-center mb-space-md group-hover:bg-primary group-hover:text-on-primary transition-colors">
                    <Icon name={c.icon} className="text-[28px]" />
                  </div>
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold">{c.kicker}</span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-1 mb-space-sm">{c.title}</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">{c.body}</p>
                </div>
                <dl className="bg-surface-container-low rounded-lg p-space-md space-y-1 font-label-md text-label-md">
                  {c.rows.map((r) => (
                    <div key={r.label} className="flex items-center justify-between gap-space-sm">
                      <dt className="text-on-surface-variant">{r.label}:</dt>
                      <dd className={`font-semibold text-right ${r.accent ? "text-primary" : "text-on-surface"}`}>{r.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Field protocol */}
      <section className="w-full bg-surface-container-low py-space-xl">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
            <div className="lg:col-span-6 grid grid-cols-2 gap-space-md relative">
              <div className="space-y-space-md">
                <div className="relative h-64 rounded-xl overflow-hidden shadow-sm">
                  <Image
                    src="/images/redesign/gloved-hands-testing-control-panel-contactors-multimeter-probes.jpg"
                    alt="Gloved electrician verifying a de-energized control panel with meter probes"
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
                  <div className="flex items-center gap-space-sm text-primary mb-1">
                    <Icon name="sensors" className="text-[20px]" />
                    <span className="font-label-md text-label-md uppercase font-bold">FLIR Thermography</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Infrared baseline scan before energized commissioning.</p>
                </div>
              </div>
              <div className="space-y-space-md mt-6">
                <div className="bg-primary text-on-primary rounded-xl p-space-md shadow-sm">
                  <span className="font-label-sm text-label-sm uppercase tracking-wider font-semibold opacity-90">Field Checkpoint</span>
                  <p className="font-headline-sm text-headline-sm font-bold mt-1">100% Lockout / Tagout</p>
                  <p className="font-body-sm text-body-sm text-on-primary-container mt-1">Zero unauthorized re-energization incidents recorded in company history.</p>
                </div>
                <div className="relative h-64 rounded-xl overflow-hidden shadow-sm">
                  <Image
                    src="/images/redesign/safety-arc-flash.jpg"
                    alt="Master electrician performing arc flash safety checks wearing insulated gloves and face shield"
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-bold">Operational Protocol</span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface mt-1 mb-space-md">Four Core Pillars of Job Site Integrity</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-space-lg">
                Safety at Battaglia &amp; Sons is an engineered operational discipline, not an afterthought. Every phase of
                project execution adheres to four non-negotiable standards.
              </p>
              <div className="space-y-space-md">
                {PILLARS.map((p) => (
                  <div key={p.title} className="bg-surface-container-lowest rounded-xl p-space-md flex gap-space-md items-start shadow-sm">
                    <div className="w-10 h-10 rounded-lg bg-surface-container text-primary flex items-center justify-center shrink-0">
                      <Icon name={p.icon} className="text-[22px]" />
                    </div>
                    <div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">{p.title}</h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">{p.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Prequalification packet */}
      <section className="w-full py-space-xl bg-surface-bright" id="compliance-packet">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="bg-surface-container-low border border-surface-container-high rounded-xl p-space-lg lg:p-space-xl shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
              <div className="lg:col-span-7">
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-bold">Procurement &amp; Estimating Resource</span>
                <h2 className="font-headline-lg text-headline-lg text-on-surface mt-1 mb-space-sm">Subcontractor Prequalification Packet</h2>
                <p className="font-body-md text-body-md text-on-surface-variant mb-space-md">
                  Need to add Battaglia &amp; Sons to your General Contractor approved vendor list? Get our unified
                  qualification packet including W-9, Certificate of Insurance (COI), OSHA 300 logs, and state license
                  certificates.
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm mb-space-lg">
                  {PACKET_ITEMS.map((item) => (
                    <li key={item} className="flex items-center gap-space-xs text-on-surface font-body-sm text-body-sm">
                      <Icon name="check_circle" className="text-primary text-[18px]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={packetHref}
                  {...(PREQUAL_PACKET_URL ? { download: true } : {})}
                  className="inline-flex bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg uppercase px-space-lg py-space-md rounded-lg shadow-sm transition-all items-center gap-space-xs"
                >
                  <Icon name={PREQUAL_PACKET_URL ? "download" : "mail"} className="text-[20px]" />
                  <span>{PREQUAL_PACKET_URL ? "Download Complete Packet (PDF)" : "Request Prequalification Packet"}</span>
                </a>
              </div>
              <div className="lg:col-span-5">
                <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mb-space-md flex items-center gap-space-xs">
                    <Icon name="fact_check" className="text-primary" />
                    <span>Pre-Bid Documentation Matrix</span>
                  </h3>
                  <dl className="divide-y divide-surface-container">
                    {DOC_MATRIX.map(([label, value]) => (
                      <div key={label} className="flex items-center justify-between gap-space-sm py-space-sm">
                        <dt className="font-body-sm text-body-sm text-on-surface">{label}</dt>
                        <dd className="font-label-md text-label-md bg-surface-container text-primary font-bold px-2 py-0.5 rounded text-right">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Safety directorate */}
      <section className="w-full py-space-xl bg-surface-container-low" id="safety-directors">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="text-center max-w-2xl mx-auto mb-space-xl">
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-bold">Direct Personnel</span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mt-1">Safety Directorate &amp; Compliance Officers</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-2">
              Direct lines to our safety department for custom jobsite hazard audits, site-specific safety plans (SSSP), or
              prequalification documents.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
            {[
              {
                img: "/images/redesign/safety-director-1.jpg",
                name: "Marcus Vance, CSP",
                title: "Director of Environmental Health & Safety",
                body: "Oversees regional OSHA compliance, contractor orientations, site audits, and high-voltage arc flash pre-mitigation across all active Tri-State projects.",
                ext: "Ext. 104",
                email: EMAIL_SAFETY,
                subject: "Safety / SSSP Inquiry",
              },
              {
                img: OWNER.photo,
                name: OWNER.name,
                title: `${OWNER.title} • Quality & Risk`,
                body: "Manages WBE compliance reporting, submittal packets, surety underwriting, and client certificate requirements for institutional accounts.",
                ext: "Ext. 101",
                email: EMAIL_COMPLIANCE,
                subject: "WBE / Compliance Documentation Request",
              },
            ].map((p) => (
              <div key={p.name} className="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm flex flex-col sm:flex-row gap-space-md items-start">
                <div className="relative w-20 h-20 rounded-xl overflow-hidden shrink-0 shadow-sm">
                  <Image src={p.img} alt={p.name} fill sizes="80px" className="object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-space-sm">
                    <div>
                      <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">{p.name}</h3>
                      <p className="font-label-md text-label-md text-primary font-semibold">{p.title}</p>
                    </div>
                    <Icon name="verified" className="text-primary text-[24px]" />
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-2 mb-space-md">{p.body}</p>
                  <div className="flex flex-wrap gap-x-space-md gap-y-space-xs font-body-sm text-body-sm">
                    <a className="inline-flex items-center gap-1 text-on-surface hover:text-primary font-medium transition-colors" href={PHONE_HREF}>
                      <Icon name="phone" className="text-[16px] text-primary" />
                      {`${PHONE_DISPLAY} (${p.ext})`}
                    </a>
                    <a className="inline-flex items-center gap-1 text-on-surface hover:text-primary font-medium transition-colors break-all" href={mailto(p.email, p.subject)}>
                      <Icon name="mail" className="text-[16px] text-primary" />
                      {p.email}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SSSP CTA */}
      <section className="w-full py-space-xl bg-surface-bright">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="bg-primary text-on-primary rounded-xl p-space-lg lg:p-space-xl flex flex-col md:flex-row items-center justify-between gap-space-lg shadow-md">
            <div className="max-w-2xl">
              <span className="font-label-md text-label-md uppercase tracking-wider text-secondary-fixed font-bold">Fast Turnaround Compliance Desk</span>
              <h2 className="font-headline-lg text-headline-lg font-bold mt-1 text-white">Need a Site-Specific Safety Plan (SSSP) for a Bid?</h2>
              <p className="font-body-md text-body-md text-on-primary-container mt-2">
                Our estimating and safety engineers deliver customized hazard mitigation submittals for upcoming commercial,
                healthcare, and infrastructure bids within 24 hours.
              </p>
            </div>
            <div className="shrink-0 flex flex-col sm:flex-row gap-space-md w-full md:w-auto">
              <a
                className="bg-surface-container-lowest text-primary hover:bg-surface-container-low font-label-lg text-label-lg uppercase px-space-lg py-space-md rounded-lg shadow-sm transition-all text-center flex items-center justify-center gap-space-xs"
                href={PHONE_HREF}
              >
                <Icon name="call" className="text-[18px]" />
                <span>{PHONE_DISPLAY}</span>
              </a>
              <a
                className="bg-primary-container text-on-primary-container hover:bg-secondary font-label-lg text-label-lg uppercase px-space-lg py-space-md rounded-lg transition-all text-center flex items-center justify-center gap-space-xs"
                href={mailto(EMAIL_ESTIMATING, "SSSP Request for Upcoming Project")}
              >
                <Icon name="send" className="text-[18px]" />
                <span>Request Custom Plan</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
