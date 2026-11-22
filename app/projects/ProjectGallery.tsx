"use client";

import Image from "next/image";
import { useState } from "react";
import Icon from "../components/Icon";

type Category = "industrial" | "commercial" | "healthcare" | "retail";

const FILTERS: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "industrial", label: "Industrial & Manufacturing" },
  { id: "commercial", label: "Commercial & Office" },
  { id: "healthcare", label: "Healthcare & Institutional" },
  { id: "retail", label: "Retail & Mixed-Use" },
];

type Project = {
  categories: Category[];
  featured: boolean;
  span: string;
  img: string;
  alt: string;
  sector: string;
  overlay?: { icon: string; text: string };
  location: string;
  completed?: string;
  title: string;
  body: string;
  specs: { label: string; value: string; accent?: boolean }[];
  footerIcon: string;
  footer: string;
};

const PROJECTS: Project[] = [
  {
    categories: ["industrial"],
    featured: true,
    span: "lg:col-span-7",
    img: "/images/redesign/electrician-team-inspecting-industrial-control-panel-warehouse.png",
    alt: "Crew inspecting an industrial control panel inside a logistics warehouse",
    sector: "Industrial & Logistics",
    overlay: { icon: "domain", text: "350,000 SQ FT" },
    location: "Upper Merion Corridor, PA",
    completed: "Completed Q4 2024",
    title: "Tri-State Logistics Center",
    body: "Full-scale electrification of a 350,000 sq ft regional distribution hub. Scope encompassed twin 4000A 480V utility services, medium-voltage primary transformer interconnection, emergency back-up load shed arrays, and daylight-harvesting high-bay LED automation controls throughout 48 loading docks.",
    specs: [
      { label: "Service", value: "4000A Switchgear" },
      { label: "Fixtures", value: "1,120 High-Bay" },
      { label: "Compliance", value: "Zero Punchlist", accent: true },
    ],
    footerIcon: "electric_bolt",
    footer: "Redundant Feeder Conduits",
  },
  {
    categories: ["commercial"],
    featured: true,
    span: "lg:col-span-5",
    img: "/images/redesign/electricians-on-scissor-lift-installing-overhead-lighting-commercial-buildout.png",
    alt: "Electricians on a scissor lift installing overhead lighting during an office buildout",
    sector: "Commercial & Executive",
    overlay: { icon: "tune", text: "DMX & 0-10V Controls" },
    location: "Center City, Philadelphia, PA",
    completed: "Completed 2024",
    title: "Corporate Campus Executive Headquarters",
    body: "Architectural luminaire engineering, custom suspended geometric fixtures, and smart multi-zone dimming controls across executive lounges, multi-floor boardrooms, and under-cabinet illumination.",
    specs: [
      { label: "Lighting System", value: "Architectural Spec" },
      { label: "Smart Control", value: "32 Smart Zones" },
    ],
    footerIcon: "lightbulb",
    footer: "Low-Voltage Ambient Arrays",
  },
  {
    categories: ["industrial"],
    featured: false,
    span: "lg:col-span-4",
    img: "/images/redesign/electrician-bending-conduit-with-pipe-bender-construction-site.png",
    alt: "Electrician bending conduit inside a manufacturing facility",
    sector: "Industrial Manufacturing",
    location: "Camden County Industrial Park, NJ",
    title: "Greater Philadelphia Manufacturing Plant",
    body: "Heavy industrial step-down transformer integration (4160V to 480V/277V) and dedicated 800A bus duct distribution for high-torque robotic assembly machinery.",
    specs: [
      { label: "Step-down Unit", value: "2,500 kVA Dry-Type" },
      { label: "Machine Feeds", value: "36 Dedicated CNC Drops" },
    ],
    footerIcon: "precision_manufacturing",
    footer: "Redundant Feeders",
  },
  {
    categories: ["healthcare"],
    featured: false,
    span: "lg:col-span-4",
    img: "/images/redesign/female-electrician-testing-high-voltage-switchgear-multimeter.png",
    alt: "Electrician testing switchgear in a clinic electrical room",
    sector: "Healthcare & Institutional",
    location: "Wilmington Corridor, DE",
    title: "Regional Medical Clinic & Diagnostic Wing",
    body: "Tier-1 emergency generator transfer backup installation, isolated ground circuits for MRI and CT imaging, and stringent NFPA 99 healthcare code compliance.",
    specs: [
      { label: "Emergency Standby", value: "750 kW Diesel + ATS" },
      { label: "Isolated Grounding", value: "Hospital Grade Spec" },
    ],
    footerIcon: "local_hospital",
    footer: "NFPA 99 Compliance Certified",
  },
  {
    categories: ["retail", "commercial"],
    featured: false,
    span: "lg:col-span-4",
    img: "/images/redesign/project-multi-tenant-center.jpg",
    alt: "Multi-tenant retail development at twilight with EV charging posts",
    sector: "Retail & Mixed-Use",
    location: "King of Prussia Metro, PA",
    title: "Metro Multi-Tenant Commercial Center",
    body: "Meter bank consolidation, 24 individual sub-tenant distribution panels, rooftop solar PV interconnects, and 16 dual-port Level-2 EV charging pedestals.",
    specs: [
      { label: "Metering Array", value: "32 Modular Meters" },
      { label: "EV Fleet Ports", value: "32 Active Ports" },
    ],
    footerIcon: "ev_station",
    footer: "Turnkey Utility Coordination",
  },
];

export default function ProjectGallery() {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const visible = PROJECTS.filter((p) => filter === "all" || p.categories.includes(filter));

  return (
    <>
      <section className="w-full bg-surface-bright pt-space-xl pb-space-md">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
            <div>
              <h2 className="font-headline-md text-headline-md text-on-surface font-bold tracking-tight">Featured Case Studies</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Filter by specialty sector or infrastructure scope</p>
            </div>
            <div className="flex flex-wrap items-center gap-space-xs" role="group" aria-label="Filter projects by sector">
              {FILTERS.map((f) => {
                const active = filter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(f.id)}
                    className={`px-space-md py-space-xs rounded-lg font-label-md text-label-md uppercase tracking-wider transition-all border ${
                      active
                        ? "bg-primary text-on-primary border-primary font-bold"
                        : "bg-surface-container-low text-on-surface-variant border-surface-container-high hover:text-on-surface hover:border-primary"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-surface-bright pb-space-xl">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-space-lg">
            {visible.map((p) => (
              <article
                key={p.title}
                className={`${p.span} bg-surface-container-lowest border border-surface-container-high rounded-xl overflow-hidden shadow-sm flex flex-col justify-between hover:border-primary transition-colors`}
              >
                <div>
                  <div className={`relative w-full overflow-hidden bg-surface-container ${p.featured ? "h-72" : "h-56"}`}>
                    <Image src={p.img} alt={p.alt} fill sizes="(min-width: 1024px) 50vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                    <div
                      className={`absolute top-4 left-4 backdrop-blur-md px-space-md py-space-xs rounded font-label-sm text-label-sm uppercase font-semibold ${
                        p.featured ? "bg-primary/90 text-on-primary" : "bg-surface-container-lowest/90 text-on-surface"
                      }`}
                    >
                      {p.sector}
                    </div>
                    {p.overlay && (
                      <div className="absolute bottom-4 right-4 bg-inverse-surface/85 backdrop-blur-md px-space-sm py-space-xs rounded font-label-sm text-label-sm text-inverse-on-surface flex items-center gap-1">
                        <Icon name={p.overlay.icon} className="text-[14px] text-primary-fixed" />
                        {p.overlay.text}
                      </div>
                    )}
                  </div>
                  <div className="p-space-lg">
                    <div className="flex flex-wrap items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm mb-space-xs">
                      <Icon name="location_on" className="text-[15px] text-primary" />
                      <span>{p.location}</span>
                      {p.completed && (
                        <>
                          <span>•</span>
                          <span className="text-primary font-semibold">{p.completed}</span>
                        </>
                      )}
                    </div>
                    <h3
                      className={`text-on-surface font-bold tracking-tight ${
                        p.featured ? "font-headline-md text-headline-md mb-space-sm" : "font-headline-sm text-headline-sm mb-space-xs"
                      }`}
                    >
                      {p.title}
                    </h3>
                    <p className={`text-on-surface-variant mb-space-md ${p.featured ? "font-body-md text-body-md" : "font-body-sm text-body-sm"}`}>{p.body}</p>

                    {p.featured ? (
                      <dl className={`bg-surface-container-low rounded-lg p-space-md grid gap-space-sm text-center ${p.specs.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
                        {p.specs.map((s) => (
                          <div key={s.label} className="flex flex-col-reverse">
                            <dd className={`font-label-lg text-label-lg font-bold ${s.accent ? "text-primary" : "text-on-surface"}`}>{s.value}</dd>
                            <dt className="font-label-sm text-label-sm text-on-surface-variant uppercase">{s.label}</dt>
                          </div>
                        ))}
                      </dl>
                    ) : (
                      <dl className="space-y-space-xs text-body-sm font-body-sm text-on-surface">
                        {p.specs.map((s) => (
                          <div key={s.label} className="flex items-center justify-between gap-space-sm py-1 bg-surface-container-low px-2 rounded">
                            <dt className="text-on-surface-variant">{s.label}:</dt>
                            <dd className="font-semibold text-right">{s.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </div>
                </div>
                <div className="px-space-lg pb-space-lg pt-space-xs">
                  <span className="font-label-sm text-label-sm text-primary font-bold flex items-center gap-1">
                    <Icon name={p.footerIcon} className="text-[16px]" />
                    {p.footer}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
