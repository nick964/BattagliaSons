import Image from "next/image";
import Link from "next/link";
import Icon from "./components/Icon";
import RfqForm from "./components/forms/RfqForm";
import { EMAIL_PRIMARY, EMAIL_ESTIMATING, PHONE_DISPLAY, PHONE_HREF, mailto } from "./lib/site";

const HERO_IMAGE = "/images/redesign/electricians-on-scissor-lift-installing-overhead-lighting-commercial-buildout.png";

const RECENT_WORK = [
  { img: "/images/redesign/electrician-team-inspecting-industrial-control-panel-warehouse.png", sector: "Industrial Manufacturing", title: "Greater Philadelphia Manufacturing Plant", location: "Camden County, NJ" },
  { img: "/images/redesign/female-electrician-testing-high-voltage-switchgear-multimeter.png", sector: "Healthcare", title: "Regional Medical Clinic", location: "Wilmington, DE" },
  { img: "/images/redesign/electrician-foreman-reviewing-blueprints-commercial-job-site.png", sector: "Retail & Mixed-Use", title: "Multi-Tenant Commercial Center", location: "King of Prussia, PA" },
  { img: "/images/redesign/two-electricians-terminating-cables-generator-transformer-yard.png", sector: "Power & Backup", title: "Generator & Transformer Tie-In", location: "Philadelphia, PA" },
];

const STATS = [
  { value: "25+", label: "Years Regional Legacy", accent: true },
  { value: "500+", label: "Commercial Deliveries", accent: false },
  { value: "100%", label: "Safety & Code Compliance", accent: true },
  { value: "3", label: "States Licensed", accent: false },
];

const CAPABILITIES = [
  {
    img: "/images/redesign/electrician-bending-conduit-with-pipe-bender-construction-site.png",
    alt: "Electrician bending conduit on a commercial construction site",
    badge: "High Voltage • 480V/277V",
    kicker: "Distribution Infrastructure",
    title: "Power Distribution & Utility Service",
    body: "Service upgrades, transformers, busway, and conduit feeds.",
    footer: "Commercial • Industrial",
  },
  {
    img: "/images/redesign/gloved-hands-testing-control-panel-contactors-multimeter-probes.jpg",
    alt: "Gloved hands testing control panel contactors with meter probes",
    badge: "Control • Automation",
    kicker: "Switchgear Engineering",
    title: "MCC, Panel Upgrades & Switchgear",
    body: "Switchboard retrofits, MCCs, breaker testing, and surge protection.",
    footer: "Industrial • Manufacturing",
  },
  {
    img: "/images/redesign/vintage-edison-bulb-pendant-lights-dark-interior.jpg",
    alt: "Pendant lighting installed in a commercial interior",
    badge: "Lighting • Architectural",
    kicker: "Efficiency Upgrades",
    title: "Commercial Lighting & Controls",
    body: "High-bay LED, site lighting, dimming controls, and egress lighting.",
    footer: "Corporate • Logistics",
  },
];

const SECONDARY_CAPABILITIES = [
  {
    icon: "troubleshoot",
    img: "/images/redesign/safety-inspection.jpg",
    title: "Safety Audits & Code Checks",
    body: "Infrared scans, arc flash studies, and code sign-offs.",
  },
  {
    icon: "power",
    img: "/images/redesign/two-electricians-terminating-cables-generator-transformer-yard.png",
    title: "Backup Power & Generators",
    body: "Generators, transfer switches, and UPS systems.",
  },
];

const WHY = [
  {
    icon: "workspace_premium",
    title: "Accredited & Certified",
    body: "NEC, NFPA 70E, and local code, every job.",
  },
  {
    icon: "precision_manufacturing",
    title: "Industrial-Grade Spec",
    body: "Heavy-gauge conduit, copper, and Tier-1 gear.",
  },
  {
    icon: "event_available",
    title: "Schedule Discipline",
    body: "Firm schedules from bid through closeout.",
  },
  {
    icon: "verified",
    title: "Trained & OSHA-Compliant",
    body: "Crews trained for complex switchgear work.",
  },
];

// Verbatim client reviews (carried over from the original site).
const TESTIMONIALS = [
  {
    name: "Jennifer",
    location: "Philadelphia",
    text: "Battaglia & Sons provided exceptional service when we needed a full electrical upgrade for our home. Nick was professional, punctual, and made sure everything was up to code. We couldn't be happier with the results!",
  },
  {
    name: "Pamela",
    location: "Philadelphia",
    text: "After experiencing frequent power issues, we called Battaglia & Sons for an inspection and repair. Nick quickly identified the problem and resolved it efficiently. Their expertise and customer service were outstanding.",
  },
  {
    name: "Steve",
    location: "Philadelphia",
    text: "The team at Battaglia & Sons did a fantastic job installing new outlets and lighting in our office. Nick's work was clean, fast, and the new setup has greatly improved our workspace. Highly recommend their services!",
  },
];

const btnPrimary =
  "inline-flex items-center justify-center w-full bg-emerald-600 hover:bg-emerald-700 text-white font-label-md text-label-md uppercase py-space-sm px-space-md rounded-lg transition-colors";

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* HERO */}
      <section className="relative w-full bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* Swap HERO_IMAGE for a high-res (2000px+) company photo when available */}
          <Image src={HERO_IMAGE} alt="" fill priority sizes="100vw" className="object-cover object-[70%_center]" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/75 to-slate-900/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-margin lg:px-margin-desktop pt-space-3xl pb-[7rem] flex flex-col justify-center min-h-[600px]">
          <div className="inline-flex items-center gap-space-sm bg-white/10 border border-white/20 backdrop-blur-sm px-space-md py-space-xs rounded-full mb-space-lg w-fit max-w-full">
            <span className="w-2.5 h-2.5 shrink-0 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-label-md text-label-md text-emerald-50 uppercase tracking-wider">
              Commercial &amp; Industrial Electrical • PA • NJ • DE
            </span>
          </div>
          <h1 className="font-display-lg text-display-lg lg:text-[64px] text-white uppercase tracking-tight max-w-3xl lg:leading-[1.05] mb-space-lg">
            Powering <span className="text-emerald-400">Tri-State</span>{" "}Industry
          </h1>
          <p className="font-body-lg text-body-lg text-slate-200 max-w-xl mb-space-xl">
            Power distribution, switchgear, lighting, and backup power for contractors, facility managers, and developers.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-space-md mb-space-xl">
            <a
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-label-md text-label-md uppercase px-space-xl py-space-md rounded-lg text-center transition-colors shadow-md flex items-center justify-center gap-space-xs"
              href="#rfq-section"
            >
              <span>Request An Estimate</span>
              <Icon name="arrow_forward" className="text-[18px]" />
            </a>
            <a
              className="bg-white/10 hover:bg-white/20 text-white border border-white/40 backdrop-blur-sm font-label-md text-label-md uppercase px-space-xl py-space-md rounded-lg text-center transition-colors flex items-center justify-center gap-space-xs"
              href="#services-matrix"
            >
              <span>Our Capabilities</span>
            </a>
          </div>
          <div className="flex flex-wrap items-center gap-x-space-lg gap-y-space-sm font-label-md text-label-md text-slate-200">
            {[
              ["workspace_premium", "Certified WBE"],
              ["verified_user", "Licensed PA • NJ • DE"],
              ["engineering", "Master Electricians"],
            ].map(([icon, text]) => (
              <span key={text} className="flex items-center gap-space-xs">
                <Icon name={icon} className="text-emerald-400 text-[18px]" />
                {text}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CONVERSION TRIPTYCH */}
      <section className="w-full bg-white">
        <div className="max-w-7xl mx-auto px-margin lg:px-margin-desktop -mt-10 relative z-30 mb-space-2xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 shadow-xl rounded-xl overflow-hidden border border-slate-200">
            {/* Referrals / Bids */}
            <div className="relative bg-white p-space-xl flex flex-col justify-between overflow-hidden group min-h-[300px] border-b md:border-b-0 md:border-r border-slate-200">
              <Image src="/images/redesign/electrician-foreman-reviewing-blueprints-commercial-job-site.png" alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover opacity-20 group-hover:opacity-30 transition-opacity" />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/90 to-white/60" />
              <div className="relative z-10">
                <span className="font-label-sm text-label-sm uppercase text-emerald-700 font-semibold tracking-widest block mb-space-xs">
                  General Contractors &amp; Facility Partners
                </span>
                <h3 className="font-headline-md text-headline-md text-slate-900 tracking-tight uppercase leading-snug">
                  Send Your
                  <br />
                  <span className="text-emerald-600">Referrals</span>{" "}&amp; Bids
                </h3>
              </div>
              <div className="relative z-10 pt-space-lg">
                <p className="font-body-sm text-body-sm text-slate-600 mb-space-md">
                  Reliable electrical sub for GCs and developers.
                </p>
                <a className={btnPrimary} href={mailto(EMAIL_ESTIMATING, "Contractor Referral / Bid Invitation")}>
                  Partner With Us
                </a>
              </div>
            </div>
            {/* Onsite Consultation */}
            <div className="relative bg-emerald-600 p-space-xl flex flex-col justify-between overflow-hidden group min-h-[300px]">
              <div className="relative z-10">
                <span className="font-label-sm text-label-sm uppercase text-emerald-100 font-semibold tracking-widest block mb-space-xs">
                  Engineering &amp; Facility Diagnostics
                </span>
                <h3 className="font-headline-md text-headline-md text-white tracking-tight uppercase leading-snug">
                  Set An Onsite
                  <br />
                  <span className="text-emerald-100">Consultation</span>
                </h3>
              </div>
              <div className="relative z-10 pt-space-lg">
                <p className="font-body-sm text-body-sm text-emerald-50 mb-space-md">
                  Walk your site with a master electrician.
                </p>
                <a
                  className="inline-flex items-center justify-center w-full bg-white text-emerald-700 hover:bg-emerald-50 font-label-md text-label-md uppercase py-space-sm px-space-md rounded-lg transition-colors font-bold shadow-sm"
                  href={PHONE_HREF}
                >
                  Call {PHONE_DISPLAY}
                </a>
              </div>
            </div>
            {/* RFP / Quote */}
            <div className="relative bg-white p-space-xl flex flex-col justify-between overflow-hidden group min-h-[300px] border-t md:border-t-0 md:border-l border-slate-200">
              <Image src="/images/redesign/electrician-wiring-outdoor-electrical-panel-screwdriver.jpg" alt="" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover opacity-20 group-hover:opacity-30 transition-opacity" />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-white/90 to-white/60" />
              <div className="relative z-10">
                <span className="font-label-sm text-label-sm uppercase text-emerald-700 font-semibold tracking-widest block mb-space-xs">
                  Fast-Track Estimation Desk
                </span>
                <h3 className="font-headline-md text-headline-md text-slate-900 tracking-tight uppercase leading-snug">
                  Submit RFP &amp;
                  <br />
                  <span className="text-emerald-600">Request Quote</span>
                </h3>
              </div>
              <div className="relative z-10 pt-space-lg">
                <p className="font-body-sm text-body-sm text-slate-600 mb-space-md">
                  Upload drawings for a fast takeoff.
                </p>
                <a className={btnPrimary} href="#rfq-section">
                  Request A Quote
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STAT TICKER */}
      <section className="w-full bg-slate-50 border-y border-slate-200 py-space-xl">
        <div className="max-w-7xl mx-auto px-margin lg:px-margin-desktop">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-space-lg">
            {STATS.map((s) => (
              <div key={s.label} className={`flex flex-col items-start pl-space-md border-l-2 ${s.accent ? "border-emerald-600" : "border-slate-300"}`}>
                <span className={`font-display-lg text-[44px] leading-none font-bold tracking-tight ${s.accent ? "text-emerald-600" : "text-slate-900"}`}>
                  {s.value}
                </span>
                <span className="font-label-md text-label-md uppercase text-slate-900 mt-2">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RECENT WORK */}
      <section className="w-full bg-white pt-space-3xl">
        <div className="max-w-7xl mx-auto px-margin lg:px-margin-desktop">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-space-sm mb-space-lg">
            <div>
              <span className="font-label-md text-label-md uppercase text-emerald-600 tracking-widest block mb-space-xs">Recent Work</span>
              <h2 className="font-headline-lg text-headline-lg text-slate-900 uppercase tracking-tight">On the Job Across the Tri-State</h2>
            </div>
            <Link href="/projects" className="inline-flex items-center gap-space-xs font-label-md text-label-md uppercase text-emerald-700 hover:text-emerald-800 shrink-0">
              View All Projects <Icon name="arrow_forward" className="text-[18px]" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
            {RECENT_WORK.map((w) => (
              <Link key={w.title} href="/projects" className="group relative h-80 rounded-xl overflow-hidden bg-slate-900">
                <Image
                  src={w.img}
                  alt={w.title}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-space-lg">
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-emerald-300 font-semibold">{w.sector}</span>
                  <h3 className="font-headline-sm text-headline-sm text-white leading-snug">{w.title}</h3>
                  <span className="font-body-sm text-body-sm text-slate-300 flex items-center gap-1">
                    <Icon name="location_on" className="text-[15px]" />
                    {w.location}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="w-full bg-white py-space-3xl" id="services-matrix">
        <div className="max-w-7xl mx-auto px-margin lg:px-margin-desktop">
          <div className="text-center max-w-3xl mx-auto mb-space-xl">
            <span className="font-label-md text-label-md uppercase text-emerald-600 tracking-widest block mb-space-xs">How We Meet Enterprise Needs</span>
            <h2 className="font-headline-lg text-headline-lg text-slate-900 uppercase tracking-tight">Commercial &amp; Industrial Capabilities</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
            {CAPABILITIES.map((c) => (
              <Link
                key={c.title}
                href="/services"
                className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden flex flex-col group hover:bg-white hover:shadow-lg hover:border-emerald-600 transition-all"
              >
                <div className="relative w-full h-56 overflow-hidden">
                  <Image src={c.img} alt={c.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute top-space-sm left-space-sm bg-white/95 backdrop-blur-sm border border-slate-200 px-space-sm py-space-xs rounded font-label-sm text-label-sm text-slate-900 uppercase tracking-wider font-semibold">
                    {c.badge}
                  </div>
                </div>
                <div className="p-space-lg flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-space-xs mb-space-xs">
                      <span className="w-2 h-2 rounded-full bg-emerald-600" />
                      <span className="font-label-sm text-label-sm text-slate-500 uppercase font-semibold">{c.kicker}</span>
                    </div>
                    <h3 className="font-headline-sm text-headline-sm text-slate-900 uppercase mb-space-sm">{c.title}</h3>
                    <p className="font-body-sm text-body-sm text-slate-600 leading-relaxed">{c.body}</p>
                  </div>
                  <div className="mt-space-lg pt-space-md border-t border-slate-200 flex items-center justify-between font-label-md text-label-md text-emerald-600">
                    <span className="uppercase">{c.footer}</span>
                    <Icon name="arrow_forward" className="text-[18px] group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-space-lg grid grid-cols-1 md:grid-cols-2 gap-space-lg">
            {SECONDARY_CAPABILITIES.map((c) => (
              <Link key={c.title} href="/services" className="group relative h-56 rounded-xl overflow-hidden bg-slate-900">
                <Image src={c.img} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/50 to-transparent" />
                <div className="absolute inset-0 p-space-lg flex flex-col justify-end max-w-sm">
                  <div className="flex items-center gap-space-sm mb-space-xs text-emerald-400">
                    <Icon name={c.icon} className="text-[24px]" />
                    <h4 className="font-headline-sm text-headline-sm text-white uppercase text-[18px]">{c.title}</h4>
                  </div>
                  <p className="font-body-sm text-body-sm text-slate-200">{c.body}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="w-full bg-slate-50 border-t border-slate-200 py-space-3xl">
        <div className="max-w-7xl mx-auto px-margin lg:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-2xl items-center">
            <div className="lg:col-span-5">
              <span className="font-label-md text-label-md uppercase text-emerald-600 tracking-widest block mb-space-xs">
                Engineering Rigor • Master Electricians
              </span>
              <h2 className="font-headline-lg text-headline-lg text-slate-900 uppercase tracking-tight mb-space-md">Why Enterprise Leaders Partner With Us</h2>
              <p className="font-body-md text-body-md text-slate-600 mb-space-lg leading-relaxed">
                Woman-owned leadership and master electricians, led in the field by Nick Battaglia.
              </p>
              <div className="relative h-72 lg:h-80 rounded-xl overflow-hidden shadow-sm mb-space-lg">
                <Image
                  src="/images/redesign/female-electrician-testing-high-voltage-switchgear-multimeter.png"
                  alt="Electrician testing high-voltage switchgear with a multimeter"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-wrap gap-space-xs font-label-sm text-label-sm text-slate-700 font-semibold">
                {["CERTIFIED WBE", "PA LICENSED", "NJ CONTRACTOR", "DE CERTIFIED", "NECA • IBEW NETWORK"].map((t) => (
                  <span key={t} className="bg-white border border-slate-200 rounded px-space-sm py-space-xs">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-space-md">
              {WHY.map((w) => (
                <div key={w.title} className="bg-white border border-slate-200 rounded-xl p-space-lg shadow-sm">
                  <div className="w-10 h-10 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-space-md">
                    <Icon name={w.icon} className="text-[22px]" />
                  </div>
                  <h4 className="font-headline-sm text-headline-sm text-slate-900 uppercase text-[18px] mb-space-xs">{w.title}</h4>
                  <p className="font-body-sm text-body-sm text-slate-600">{w.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PHOTO STRIP */}
      <section className="w-full grid grid-cols-1 sm:grid-cols-3" aria-label="Field work photos">
        {[
          ["/images/redesign/electrician-on-ladder-installing-pendant-light-fixture.jpg", "Electrician on a ladder installing pendant light fixtures"],
          ["/images/redesign/electrician-wiring-outdoor-electrical-panel-screwdriver.jpg", "Electrician wiring an outdoor electrical panel"],
          ["/images/redesign/electrician-team-inspecting-industrial-control-panel-warehouse.png", "Crew inspecting an industrial control panel"],
        ].map(([src, alt]) => (
          <div key={src} className="relative h-56 sm:h-72 overflow-hidden">
            <Image src={src} alt={alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover object-[center_15%]" />
          </div>
        ))}
      </section>

      {/* TESTIMONIALS */}
      <section className="w-full bg-white border-t border-slate-200 py-space-3xl">
        <div className="max-w-7xl mx-auto px-margin lg:px-margin-desktop">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-2xl">
            <div>
              <span className="font-label-md text-label-md uppercase text-emerald-600 tracking-widest block mb-space-xs">Verified Track Record</span>
              <h2 className="font-headline-lg text-headline-lg text-slate-900 uppercase tracking-tight">Client Testimonials</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="bg-slate-50 border border-slate-200 rounded-xl p-space-xl flex flex-col justify-between shadow-sm">
                <div>
                  <div className="flex items-center gap-1 text-emerald-500 mb-space-md" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Icon key={i} name="star" className="text-[20px] [font-variation-settings:'FILL'_1]" />
                    ))}
                  </div>
                  <blockquote className="font-headline-sm text-headline-sm text-slate-900 mb-space-md leading-relaxed text-[17px] font-medium">
                    “{t.text}”
                  </blockquote>
                </div>
                <figcaption className="pt-space-md border-t border-slate-200">
                  <span className="font-headline-sm text-headline-sm text-slate-900 block text-[16px]">{t.name}</span>
                  <span className="font-label-sm text-label-sm text-emerald-700 uppercase font-semibold">{t.location}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* RFP / QUOTE FORM */}
      <section className="w-full bg-slate-50 border-t border-slate-200 py-space-3xl" id="rfq-section">
        <div className="max-w-7xl mx-auto px-margin lg:px-margin-desktop">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-2xl">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="font-label-md text-label-md uppercase text-emerald-600 tracking-widest block mb-space-xs">Commercial Estimating Desk</span>
                <h2 className="font-headline-lg text-headline-lg text-slate-900 uppercase tracking-tight mb-space-md">Submit an RFP • Request A Quote</h2>
                <p className="font-body-md text-body-md text-slate-600 mb-space-xl leading-relaxed">
                  Send drawings, specs, or a scope. We&apos;ll get back to you fast.
                </p>
                <div className="space-y-space-md mb-space-xl">
                  <div className="flex items-start gap-space-md p-space-md bg-white border border-slate-200 rounded-xl shadow-sm">
                    <Icon name="call" className="text-emerald-600 text-[24px] mt-0.5" />
                    <div>
                      <span className="font-label-sm text-label-sm uppercase text-slate-500 block">Direct Telephone</span>
                      <a className="font-headline-sm text-headline-sm text-slate-900 hover:text-emerald-600 transition-colors" href={PHONE_HREF}>
                        {PHONE_DISPLAY}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-space-md p-space-md bg-white border border-slate-200 rounded-xl shadow-sm">
                    <Icon name="mail" className="text-emerald-600 text-[24px] mt-0.5" />
                    <div className="min-w-0">
                      <span className="font-label-sm text-label-sm uppercase text-slate-500 block">Principal Inquiries • Nick Battaglia</span>
                      <a className="font-headline-sm text-headline-sm text-slate-900 hover:text-emerald-600 transition-colors text-[18px] break-all" href={mailto(EMAIL_PRIMARY)}>
                        {EMAIL_PRIMARY}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-space-md p-space-md bg-white border border-slate-200 rounded-xl shadow-sm">
                    <Icon name="map" className="text-emerald-600 text-[24px] mt-0.5" />
                    <div>
                      <span className="font-label-sm text-label-sm uppercase text-slate-500 block">Regional Headquarters &amp; Coverage</span>
                      <p className="font-body-md text-body-md text-slate-900">
                        Greater Philadelphia Metro • Southern &amp; Central New Jersey • Northern Delaware
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-space-md bg-emerald-50 border border-emerald-200 rounded-xl font-label-sm text-label-sm text-emerald-900 flex items-center gap-space-sm">
                <Icon name="verified" className="text-emerald-600 text-[18px]" />
                <span>All estimates backed by licensed master electrician reviews within 24 business hours.</span>
              </div>
            </div>
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-space-lg sm:p-space-xl shadow-lg">
              <RfqForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
