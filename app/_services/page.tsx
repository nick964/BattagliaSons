import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Icon from "../components/Icon";
import BidInquiryForm from "../components/forms/BidInquiryForm";
import { EMAIL_ESTIMATING, METRICS, PHONE_DISPLAY, PHONE_HREF, mailto } from "../lib/site";

export const metadata: Metadata = {
  title: "Commercial & Industrial Services",
  description:
    "480V/277V power distribution, switchgear & motor control centers, commercial lighting, critical backup power, and safety audits across PA, NJ and DE.",
};

const KPIS = [
  { label: "Operational Voltage", value: "480V / 13.8kV", note: "Medium to Low Distribution", icon: "bolt", accent: false },
  { label: "Safety Rating (EMR)", value: `${METRICS.emr} EMR`, note: "Zero Recordables 2023–2024", icon: null, accent: true },
  { label: "Licensed States", value: "PA • NJ • DE", note: "Master Electrician Licensed", icon: "verified", accent: false },
  { label: "Bonding & Liability", value: `${METRICS.bonding} Coverage`, note: "Fully Licensed & Insured", icon: null, accent: false },
];

const HEAVY_SERVICES = [
  {
    num: "01",
    icon: "account_tree",
    img: "/images/redesign/two-electricians-terminating-cables-generator-transformer-yard.webp",
    alt: "Electricians terminating feeder cables beside a pad-mount transformer",
    tag: "480V/277V • Up to 13,800V",
    title: "Power Distribution & Utility Interconnection",
    body: "Complete engineering design-build and installation for 480V/277V commercial services, substations, heavy busway runs, dry-type and oil-filled step-down transformers, and high-capacity multi-tenant switchboards.",
    specs: [
      "480Y/277V 3-phase service entrances & unit substations",
      "Busway power feeds up to 4000A with expansion drops",
      "PECO, PSE&G & Delmarva utility coordination & approvals",
    ],
  },
  {
    num: "02",
    icon: "tune",
    img: "/images/redesign/gloved-hands-testing-control-panel-contactors-multimeter-probes.webp",
    alt: "Testing motor control contactors with meter probes",
    tag: "NFPA 70E Arc Mitigation",
    title: "Switchgear & Motor Control Centers (MCC)",
    body: "Industrial motor automation, VFD cabinets, legacy switchgear retrofits, and vacuum circuit breaker recertification. Engineered for critical continuous uptime in severe industrial environments.",
    specs: [
      "Smart MCC buckets & PLC integration with telemetry",
      "Arc flash hazard mitigation & digital protective relays",
      "Custom copper bus bar fabrication & breaker refurbishment",
    ],
  },
];

const PILLARS = [
  {
    num: "03",
    icon: "lightbulb",
    img: "/images/redesign/vintage-edison-bulb-pendant-lights-dark-interior.webp",
    title: "Architectural & Commercial Lighting",
    body: "Industrial high-bay LED overhauls, DALI & 0-10V dimming loops, daylight harvesting sensors, and centralized automated controls for energy rebate optimization.",
    deliverables: "Photometric studies, ASHRAE 90.1, DLC Certified fixtures",
  },
  {
    num: "04",
    icon: "electrical_services",
    img: "/images/redesign/electrician-wiring-outdoor-electrical-panel-screwdriver.webp",
    title: "Critical Power & Backup Systems",
    body: "Complete emergency power plants: Automatic Transfer Switches (ATS), synchronized multi-megawatt diesel/gas generators, and double-conversion UPS battery rooms.",
    deliverables: "NEC 700/701 compliance, ATS maintenance, load-bank testing",
  },
  {
    num: "05",
    icon: "thermostat",
    img: "/images/redesign/female-electrician-testing-high-voltage-switchgear-multimeter.webp",
    title: "Safety Audits & Thermography",
    body: "Predictive infrared thermographic scans to pinpoint high-resistance loose connections, harmonic distortion tracking, and arc-flash incident energy studies.",
    deliverables: "Insurance-grade FLIR reports, arc hazard warning labeling",
  },
];

const MATRIX = [
  ["Primary Substation & Switchgear", "480V to 15kV / up to 5000A", "Hi-Pot, Megger Insulation, Ductor Testing", "IEEE / NETA / ANSI C37", "Turnkey Schedule / Fast-Track"],
  ["Motor Controls & Soft Starters", "208V / 480V / 600V (3-Phase)", "Phase Angle Scans, VFD Harmonic Scrutiny", "NEMA ICS / UL 508A", "48h Engineering Submittal"],
  ["Backup Genset & Transfer Switches", "100kW – 2500kW Dual Fuel", "Full Load Bank 4-Hour Certification", "NFPA 110 Level 1 / NEC 700", "Turnkey Install & Commissioning"],
  ["Thermographic & Power Quality Audits", "All Low & Medium Systems", "FLIR T-Series Infrared Radiometrics", "NFPA 70B / NFPA 70E", "Scheduled Program"],
  ["Commercial Architectural Automation", "120V / 277V Centralized Panels", "Photometric Lux Mapping & Commissioning", "IECC 2021 / ASHRAE 90.1", "Design-Build Staging"],
];

const LIFECYCLE = [
  {
    title: "Load Study & Pre-Bid",
    body: "Full physical panel and utility conduit tracing. Calculation of fault current ratings, demand loads, and Arc Flash hazard zones before breaking ground.",
  },
  {
    title: "BIM Coordination",
    body: "Coordinated 3D conduit routing, collision avoidance alongside HVAC and plumbing trades, plus full submittal creation for AHJ municipal plan reviews.",
  },
  {
    title: "Certified Field Install",
    body: "Master Electrician supervised site execution. Rigid conduit bending, certified cable pulls, torque auditing with calibrated verification logs on every lug.",
  },
  {
    title: "Commissioning & Handover",
    body: "As-built CAD schematics, infrared verification sign-offs, full breaker coordination tripping tests, and on-site facility team walkthrough training.",
  },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Header & KPIs */}
      <section className="w-full bg-surface-container-low px-margin py-space-xl">
        <div className="max-w-7xl mx-auto flex flex-col gap-space-lg">
          <div className="flex flex-wrap items-center gap-space-sm font-label-md text-label-md uppercase tracking-widest text-primary">
            <span className="inline-flex items-center gap-space-xs px-space-md py-space-xs bg-primary/10 rounded-full font-bold">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Division 26 Electrical Master Specs
            </span>
            <span className="text-outline-variant">/</span>
            <span className="text-on-surface-variant font-medium">Engineered Tri-State Solutions</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-end">
            <div className="lg:col-span-8 flex flex-col gap-space-sm">
              <h1 className="font-display-lg text-display-lg text-on-surface font-extrabold tracking-tight">
                Enterprise-Grade Electrical Contracting &amp; Infrastructure Engineering
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl">
                From 480V/277V primary service distribution to cleanroom switchgear and architectural lighting automation.
                Backed by union-grade precision, woman-owned leadership, and uncompromising NFPA 70E compliance.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-space-sm justify-end">
              <a
                className="w-full flex items-center justify-center gap-space-xs bg-primary text-on-primary font-label-lg text-label-lg uppercase px-space-lg py-space-md rounded-lg shadow-sm hover:bg-primary-container transition-all text-center"
                href="#rfp-section"
              >
                <Icon name="assignment" className="text-[20px]" />
                Submit Division 26 Bid Package
              </a>
              <a
                className="w-full flex items-center justify-center gap-space-xs bg-surface-container-lowest text-on-surface border border-surface-container-high font-label-lg text-label-lg uppercase px-space-lg py-space-md rounded-lg shadow-sm hover:text-primary transition-all text-center"
                href={PHONE_HREF}
              >
                <Icon name="call" className="text-primary text-[20px]" />
                Call: {PHONE_DISPLAY}
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-space-md pt-space-md">
            {KPIS.map((k) => (
              <div key={k.label} className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col">
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">{k.label}</span>
                <span className={`font-headline-md text-headline-md font-bold mt-1 ${k.accent ? "text-primary" : "text-on-surface"}`}>{k.value}</span>
                <span className={`font-body-sm text-body-sm flex items-center gap-1 mt-0.5 ${k.icon ? "text-primary font-semibold" : "text-on-surface-variant"}`}>
                  {k.icon && <Icon name={k.icon} className="text-[15px]" />}{k.note}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Heavy distribution & MCC deep dives */}
      <section className="w-full max-w-7xl mx-auto px-margin py-space-xl">
        <div className="flex flex-col gap-space-xs mb-space-lg">
          <span className="font-label-md text-label-md uppercase tracking-wider text-primary font-bold">Industrial Core Competencies</span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold">Heavy Distribution &amp; Motor Control Engineering</h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
            Delivering end-to-end electrical turnkeys for manufacturing plants, pharmaceutical facilities, logistics hubs, and
            commercial campuses.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-stretch">
          {HEAVY_SERVICES.map((s) => (
            <article
              key={s.num}
              className="lg:col-span-6 bg-surface-container-lowest border border-surface-container-high rounded-xl shadow-sm overflow-hidden flex flex-col justify-between group hover:shadow-md hover:border-primary transition-all"
            >
              <div className="relative h-64 w-full overflow-hidden bg-surface-container">
                <Image src={s.img} alt={s.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-4 left-4 bg-surface-container-lowest/90 backdrop-blur-md px-space-md py-space-xs rounded-full shadow-sm flex items-center gap-space-xs">
                  <Icon name={s.icon} className="text-[16px] text-primary" />
                  <span className="font-label-sm text-label-sm font-bold uppercase text-on-surface">Service {s.num}</span>
                </div>
                <div className="absolute bottom-4 right-4 bg-primary text-on-primary px-space-md py-space-xs rounded font-label-sm text-label-sm uppercase font-semibold">
                  {s.tag}
                </div>
              </div>
              <div className="p-space-lg flex flex-col flex-1 justify-between gap-space-md">
                <div className="flex flex-col gap-space-xs">
                  <h3 className="font-headline-md text-headline-md text-on-surface font-bold">{s.title}</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">{s.body}</p>
                </div>
                <ul className="space-y-space-xs bg-surface-container-low p-space-md rounded-lg">
                  {s.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-space-xs font-body-sm text-body-sm text-on-surface">
                      <Icon name="verified" className="text-primary text-[18px] shrink-0" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Specialized pillars */}
      <section className="w-full bg-surface-container-low py-space-xl px-margin">
        <div className="max-w-7xl mx-auto flex flex-col gap-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div>
              <span className="font-label-md text-label-md uppercase tracking-wider text-primary font-bold">Specialized Infrastructure</span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold">Automation, Resilience &amp; Life-Safety</h2>
            </div>
            <p className="font-body-sm text-body-sm text-on-surface-variant max-w-md">
              Deploying integrated systems engineered to minimize electrical degradation, streamline compliance reports, and
              eliminate catastrophic outages.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
            {PILLARS.map((p) => (
              <div
                key={p.num}
                className="bg-surface-container-lowest border border-surface-container-high rounded-xl shadow-sm overflow-hidden flex flex-col hover:shadow-md hover:border-primary transition-all"
              >
                <div className="relative h-44 w-full bg-surface-container">
                  <Image src={p.img} alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="p-space-lg flex flex-col flex-1 justify-between">
                <div className="flex flex-col gap-space-sm">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    <Icon name={p.icon} className="text-[26px]" />
                  </div>
                  <span className="font-label-sm text-label-sm uppercase font-semibold text-primary">Service {p.num}</span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">{p.title}</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">{p.body}</p>
                </div>
                <div className="mt-space-md pt-space-md border-t border-surface-container-high flex flex-col gap-1">
                  <span className="font-label-sm text-label-sm text-on-surface font-semibold">Key Deliverables:</span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant">{p.deliverables}</span>
                </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Division 26 matrix */}
      <section className="w-full max-w-7xl mx-auto px-margin py-space-xl">
        <div className="flex flex-col gap-space-xs mb-space-lg">
          <div className="flex items-center gap-space-xs">
            <span className="font-label-md text-label-md uppercase tracking-wider text-primary font-bold">Technical Matrix</span>
            <span className="bg-primary/10 text-primary px-space-xs py-0.5 rounded text-label-sm font-semibold">Division 26 Compliance</span>
          </div>
          <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold">Division 26 Engineering Specification Matrix</h2>
          <p className="font-body-md text-body-md text-on-surface-variant max-w-3xl">
            Designed for facility directors, project estimators, and prime engineering partners to evaluate scope alignment and
            testing methodologies.
          </p>
        </div>
        <div className="overflow-x-auto bg-surface-container-lowest border border-surface-container-high rounded-xl shadow-sm">
          <table className="w-full min-w-[860px] text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low font-label-md text-label-md text-on-surface-variant uppercase tracking-wider border-b border-surface-container-high">
                <th scope="col" className="py-space-md px-space-lg">Engineering Discipline</th>
                <th scope="col" className="py-space-md px-space-md">Standard Voltage / Rating</th>
                <th scope="col" className="py-space-md px-space-md">Field Diagnostics / QA</th>
                <th scope="col" className="py-space-md px-space-md">Governing Codes</th>
                <th scope="col" className="py-space-md px-space-md text-right">Delivery Model</th>
              </tr>
            </thead>
            <tbody className="font-body-sm text-body-sm divide-y divide-surface-container-high text-on-surface">
              {MATRIX.map(([discipline, voltage, qa, codes, lead]) => (
                <tr key={discipline} className="even:bg-surface-container-low/60 hover:bg-surface-container transition-colors">
                  <th scope="row" className="py-space-md px-space-lg font-semibold">
                    <span className="flex items-center gap-space-xs">
                      <span className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" />
                      {discipline}
                    </span>
                  </th>
                  <td className="py-space-md px-space-md">{voltage}</td>
                  <td className="py-space-md px-space-md">{qa}</td>
                  <td className="py-space-md px-space-md">{codes}</td>
                  <td className={`py-space-md px-space-md text-right font-medium`}>{lead}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Execution lifecycle */}
      <section className="w-full bg-surface-container-low py-space-xl px-margin">
        <div className="max-w-7xl mx-auto flex flex-col gap-space-lg">
          <div className="flex flex-col gap-space-xs text-center items-center">
            <span className="font-label-md text-label-md uppercase tracking-wider text-primary font-bold">Execution Methodology</span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold">How Battaglia &amp; Sons Executes Commercial Contracts</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
              A disciplined, zero-tolerance project lifecycle engineered to prevent cost blowouts and guarantee complete safety verification.
            </p>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md mt-space-md">
            {LIFECYCLE.map((step, i) => (
              <li key={step.title} className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm relative flex flex-col">
                <span aria-hidden="true" className="font-display-lg text-display-lg font-extrabold text-primary/20 leading-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-space-sm mb-space-xs">{step.title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* RFP banner */}
      <section className="w-full max-w-7xl mx-auto px-margin py-space-xl" id="rfp-section">
        <div className="bg-gradient-to-br from-surface-container to-surface-container-lowest border border-surface-container-high rounded-xl shadow-sm p-space-lg md:p-space-xl flex flex-col lg:flex-row items-center justify-between gap-space-xl">
          <div className="flex flex-col gap-space-sm max-w-2xl">
            <div className="flex items-center gap-space-xs">
              <span className="w-3 h-3 rounded-full bg-primary" />
              <span className="font-label-md text-label-md uppercase tracking-wider text-primary font-bold">Fast Estimating &amp; RFP Desk</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold">Ready to Bid on Your Commercial or Industrial Project?</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Submit plan sets, spec books, or schedule a pre-bid field walk with our estimating engineers across Pennsylvania,
              New Jersey, and Delaware.
            </p>
            <div className="flex flex-wrap items-center gap-space-lg pt-space-sm">
              <a className="flex items-center gap-space-xs text-on-surface hover:text-primary transition-colors font-bold font-body-md text-body-md" href={PHONE_HREF}>
                <Icon name="phone_in_talk" className="text-primary text-[22px]" />
                <span>{PHONE_DISPLAY}</span>
              </a>
              <a
                className="flex items-center gap-space-xs text-on-surface hover:text-primary transition-colors font-bold font-body-md text-body-md break-all"
                href={mailto(EMAIL_ESTIMATING, "Division 26 Bid Package")}
              >
                <Icon name="mail" className="text-primary text-[22px]" />
                <span>{EMAIL_ESTIMATING}</span>
              </a>
            </div>
          </div>
          <div className="w-full lg:w-96 bg-surface-container-lowest p-space-lg rounded-xl shadow-sm flex flex-col gap-space-sm">
            <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Direct Bid Inquiry</h3>
            <BidInquiryForm />
            <span className="font-label-sm text-label-sm text-on-surface-variant text-center">
              Need to send drawings? Use the{" "}
              <Link href="/#rfq-section" className="text-primary font-semibold hover:underline">
                full RFP form
              </Link>
              .
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
