import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Icon from "../components/Icon";
import ProjectGallery from "./ProjectGallery";
import { EMAIL_ESTIMATING, METRICS, PHONE_DISPLAY, PHONE_HREF, mailto } from "../lib/site";

export const metadata: Metadata = {
  title: "Projects & Portfolio",
  description:
    "Commercial, industrial, healthcare and mixed-use electrical case studies across PA, NJ and DE — switchgear, transformers, lighting controls and life-safety systems.",
};

const METRIC_RIBBON = [
  { label: "Total Capacity", icon: "bolt", value: "185k+", sub: "kVA energized across 140+ sites", accent: false },
  { label: "On-Time Completion", icon: "schedule", value: "99.8%", sub: "Substantial completion on deadline", accent: true },
  { label: "Safety Record", icon: "health_and_safety", value: "0.00", sub: "OSHA recordables (2024–2025)", accent: false },
  { label: "Tri-State Range", icon: "distance", value: "3 States", sub: "Full PA, NJ, & DE operational coverage", accent: false },
];

const STANDARDS = [
  {
    icon: "verified_user",
    title: "OSHA 30 Jobsite Supervisors",
    body: "Every Battaglia field project manager carries mandatory 30-hour OSHA credentials and arc-flash training.",
  },
  {
    icon: "account_tree",
    title: "Integrated BIM & CAD Coordination",
    body: "Precision 3D clash-detection before conduit runs or cable trays are anchored in the field.",
  },
  {
    icon: "assignment_turned_in",
    title: "Thermal Imaging & Arc Flash Audits",
    body: "Documented NFPA 70E compliance studies with full electrical single-line diagram generation.",
  },
];

const DELIVERABLES = [
  ["480V / 208V Distribution Panels", "On-Spec Fast Track", "Master Electrician Stamp"],
  ["Life Safety & Emergency Backups", "NFPA Tested", "Tri-State Code Compliant"],
  ["Architectural & Commercial LED", "Precision Fitment", "ASHRAE 90.1 / IECC"],
  ["Heavy Machinery Switchgear / Motors", "Phase-Balanced", "IEEE Standard 142"],
];

export default function ProjectsPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Intro */}
      <section className="w-full bg-surface-container-lowest py-space-xl relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="flex items-center gap-space-xs font-label-md text-label-md text-primary uppercase tracking-wider mb-space-sm">
            <span className="w-2 h-2 rounded-full bg-primary inline-block" />
            <span>Portfolio of Engineered Reliability</span>
            <span className="text-outline-variant">•</span>
            <span className="text-on-surface-variant font-medium">Tri-State Region</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-end">
            <div className="lg:col-span-8">
              <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight font-extrabold max-w-3xl">
                Proven Execution Across Commercial, Industrial, and Institutional Facilities.
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-md max-w-2xl">
                From high-amperage switchgear distribution and factory automation to bespoke architectural luminaires and
                emergency life-safety arrays, examine how our master electricians deliver faultless spec compliance.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end pb-1">
              <div className="bg-surface-container-low border border-surface-container-high p-space-md rounded-xl flex items-center gap-space-md w-full sm:w-auto">
                <div className="w-10 h-10 rounded-lg bg-primary-container text-on-primary-container flex items-center justify-center shrink-0">
                  <Icon name="verified" className="text-[20px]" />
                </div>
                <div>
                  <p className="font-label-md text-label-md font-bold text-on-surface">100% Woman Owned Contractor</p>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">Class-A Licensed • NECA • IBEW</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Metrics ribbon */}
      <section className="w-full bg-surface-container py-space-lg">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-space-md">
            {METRIC_RIBBON.map((m) => (
              <div key={m.label} className="bg-surface-container-lowest p-space-lg rounded-xl flex flex-col justify-between">
                <div className="flex items-center justify-between text-on-surface-variant mb-space-xs">
                  <span className="font-label-sm text-label-sm uppercase font-semibold">{m.label}</span>
                  <Icon name={m.icon} className="text-primary text-[18px]" />
                </div>
                <span className={`font-headline-lg text-headline-lg font-extrabold tracking-tight ${m.accent ? "text-primary" : "text-on-surface"}`}>{m.value}</span>
                <span className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">{m.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProjectGallery />

      {/* Engineering standard + deliverables */}
      <section className="w-full bg-surface-container-low py-space-xl">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
            <div className="lg:col-span-5">
              <span className="font-label-md text-label-md uppercase text-primary font-bold tracking-wider mb-space-xs block">Engineering Standard</span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface font-bold tracking-tight mb-space-md">
                Built to Rigorous National &amp; Regional Electrical Codes
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-space-lg">
                Our estimating and engineering divisions operate in direct concert with municipal inspectors and utility
                coordinators (PECO, PSE&amp;G, Delmarva Power) to guarantee seamless energization schedules.
              </p>
              <div className="space-y-space-md">
                {STANDARDS.map((s) => (
                  <div key={s.title} className="flex items-start gap-space-md">
                    <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                      <Icon name={s.icon} className="text-[18px]" />
                    </div>
                    <div>
                      <h3 className="font-label-lg text-label-lg font-bold text-on-surface">{s.title}</h3>
                      <p className="font-body-sm text-body-sm text-on-surface-variant">{s.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-7 bg-surface-container-lowest border border-surface-container-high p-space-lg rounded-xl shadow-sm">
              <div className="flex items-center justify-between mb-space-md pb-space-sm">
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Standard Project Deliverables</h3>
                <span className="font-label-sm text-label-sm bg-surface-container px-space-sm py-space-xs rounded text-on-surface-variant font-medium">Bidding Specs</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-left font-body-sm text-body-sm">
                  <thead className="bg-surface-container-low text-on-surface font-label-md text-label-md uppercase tracking-wider">
                    <tr>
                      <th scope="col" className="py-space-sm px-space-md">Scope Item</th>
                      <th scope="col" className="py-space-sm px-space-md">Turnaround</th>
                      <th scope="col" className="py-space-sm px-space-md">Certification Level</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container text-on-surface-variant">
                    {DELIVERABLES.map(([item, turn, cert]) => (
                      <tr key={item} className="even:bg-surface-container-low/60 hover:bg-surface-container-low transition-colors">
                        <th scope="row" className="py-space-md px-space-md font-medium text-on-surface">{item}</th>
                        <td className="py-space-md px-space-md">{turn}</td>
                        <td className="py-space-md px-space-md text-primary font-semibold">{cert}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-space-md bg-surface-container-low p-space-sm rounded-lg flex flex-wrap items-center justify-between gap-space-xs text-on-surface-variant font-label-sm text-label-sm">
                <span>{METRICS.bonding} bonding &amp; liability insurance coverage.</span>
                <a href={mailto(EMAIL_ESTIMATING, "Bonding / COI Request")} className="text-primary font-bold hover:underline">
                  Inquire with Estimating
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RFP / blueprint banner */}
      <section className="w-full bg-surface-container-lowest py-space-xl" id="quote-estimate">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="bg-primary rounded-xl p-space-lg sm:p-space-xl text-on-primary relative overflow-hidden shadow-md">
            <Image
              src="/images/redesign/electrician-foreman-reviewing-blueprints-commercial-job-site.png"
              alt=""
              fill
              sizes="(min-width: 1280px) 1280px, 100vw"
              className="object-cover opacity-25 mix-blend-luminosity pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/40 pointer-events-none" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center relative z-10">
              <div className="lg:col-span-8">
                <span className="font-label-md text-label-md uppercase tracking-widest text-primary-fixed-dim font-bold block mb-space-xs">
                  Commercial Estimating Desk
                </span>
                <h2 className="font-headline-lg text-headline-lg font-bold tracking-tight text-on-primary mb-space-sm">
                  Have a commercial project or RFP ready for bidding? Partner with our estimation desk.
                </h2>
                <p className="font-body-lg text-body-lg text-primary-fixed-dim max-w-2xl">
                  We analyze engineered blueprints, evaluate value-engineering alternatives, and submit complete itemized
                  estimates within 48–72 hours across PA, NJ, and DE.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-space-sm">
                <Link
                  className="bg-surface-container-lowest hover:bg-surface-container-low text-primary font-label-lg text-label-lg uppercase tracking-wider py-space-md px-space-lg rounded-lg text-center font-bold transition-all shadow-sm"
                  href="/#rfq-section"
                >
                  Submit RFP / Blueprints
                </Link>
                <a
                  className="bg-primary-container hover:bg-secondary text-on-primary-container font-label-lg text-label-lg uppercase tracking-wider py-space-md px-space-lg rounded-lg text-center font-semibold transition-all flex items-center justify-center gap-space-xs"
                  href={PHONE_HREF}
                >
                  <Icon name="call" className="text-[18px]" />
                  Direct: {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
