import type { Metadata } from "next";
import Image from "next/image";
import Icon from "../components/Icon";
import ConsultForm from "../components/forms/ConsultForm";
import { EMAIL_ESTIMATING, FIELD_PRINCIPAL, METRICS, OWNER, PHONE_DISPLAY, PHONE_HREF, mailto } from "../lib/site";

export const metadata: Metadata = {
  title: "About & Legacy",
  description:
    "Certified WBE leadership and Master Electrician field principal Nick Battaglia — three decades of commercial and industrial electrical contracting across PA, NJ and DE.",
};

const MILESTONES = [
  {
    year: "1992",
    title: "The Foundation",
    body: "Battaglia Electrical founded in the Greater Philadelphia area. Established initial industrial service contracts and local manufacturing plant retrofits under strict union craft standards.",
    proof: "Master Electrician Certified",
  },
  {
    year: "2005",
    title: "Commercial Grid Shift",
    body: "Expanded direct bonding capacity to tackle complete ground-up commercial campuses, university laboratory complexes, and regional hospital emergency generator banks.",
    proof: "Multi-Megawatt Switchgear Projects",
  },
  {
    year: "2018",
    title: "WBE Certification",
    body: `${OWNER.name} assumes executive leadership. Certified officially as a Woman-Owned Enterprise (WBE/WBENC), opening major institutional and public infrastructure prime-bid lanes.`,
    proof: "WBENC & State Level Accreditations",
  },
  {
    year: "Present",
    title: "500+ Landmark Deliveries",
    body: "Surpassing 500 completed large-scale installations across PA, NJ, and DE, including cold-storage distribution power networks, data center backups, and automated fulfillment hubs.",
    proof: `${METRICS.bonding} Bonding & Liability Coverage`,
  },
];

const VALUES = [
  {
    icon: "health_and_safety",
    title: "Safety First",
    body: "Every job begins with comprehensive Job Hazard Analysis (JHA). We empower any team member to call an immediate work-stop to preserve life and asset integrity.",
    tag: "NFPA 70E • OSHA 30 Certified",
  },
  {
    icon: "precision_manufacturing",
    title: "Technical Mastery",
    body: "We engineer solutions for zero-downtime cutovers, thermal diagnostics, and harmonic filtering. Continuous trade re-education keeps our foremen ahead of code updates.",
    tag: "BIM / Revit 3D Coordination",
  },
  {
    icon: "handshake",
    title: "Radical Accountability",
    body: "Our ownership team remains directly accessible to developers and GCs. Open-book estimating, honest delivery forecasts, and personal presence on critical job milestones.",
    tag: "Direct Principal Access",
  },
  {
    icon: "groups",
    title: "Workforce Inclusion",
    body: "Actively sponsoring regional apprenticeship pipelines and supporting women entering the electrical trades across Pennsylvania, New Jersey, and Delaware union locals.",
    tag: "Inclusive Trade Stewardship",
  },
];

const CREDENTIALS = [
  { icon: "workspace_premium", title: "WBENC Certified", body: "Women-Owned Small Business Enterprise" },
  { icon: "electric_meter", title: "Master Licensure", body: "Tri-State Master Electrician Certifications" },
  { icon: "shield", title: "NECA & IBEW", body: "Signatory Quality Labor Agreement" },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="relative w-full bg-surface-container-low px-margin py-space-xl overflow-hidden">
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-secondary-container/30 blur-3xl pointer-events-none" />
        <div className="absolute -left-20 bottom-0 w-80 h-80 rounded-full bg-primary-fixed/30 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-space-sm mb-space-sm">
            <span className="inline-flex items-center gap-space-xs font-label-md text-label-md uppercase tracking-wider text-primary bg-surface-container-lowest px-space-md py-space-xs rounded-full shadow-sm">
              <span className="w-2 h-2 rounded-full bg-primary" />
              Family Heritage • Enterprise Scale
            </span>
            <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest hidden sm:inline">Tri-State Corridor</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-end">
            <div className="lg:col-span-8">
              <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight leading-tight max-w-4xl">
                Leadership &amp; Multi-Decade Craftsmanship in Commercial Electrical Infrastructure
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-md max-w-2xl">
                Philadelphia-rooted since the early 1990s. Family master electricians, certified WBE leadership.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-space-md lg:items-end">
              <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm w-full lg:max-w-xs">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Safety Index (EMR)</span>
                  <Icon name="verified_user" className="text-primary text-[20px]" />
                </div>
                <div className="font-display-lg text-display-lg text-primary mt-1">{METRICS.emr}</div>
                <div className="font-label-sm text-label-sm text-on-surface-variant">Zero lost-time incidents in 24 consecutive months</div>
              </div>
              <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm w-full lg:max-w-xs">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Field Workforce</span>
                  <Icon name="engineering" className="text-primary text-[20px]" />
                </div>
                <div className="font-display-lg text-display-lg text-on-surface mt-1">100%</div>
                <div className="font-label-sm text-label-sm text-on-surface-variant">IBEW Local Affiliated &amp; OSHA 30 Certified</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Photo strip */}
      <section className="w-full grid grid-cols-1 sm:grid-cols-3" aria-label="Our crews at work">
        {[
          ["/images/redesign/electrician-foreman-reviewing-blueprints-commercial-job-site.png", "Foreman reviewing blueprints on a commercial job site"],
          ["/images/redesign/electrician-bending-conduit-with-pipe-bender-construction-site.png", "Electrician bending conduit on site"],
          ["/images/redesign/electricians-on-scissor-lift-installing-overhead-lighting-commercial-buildout.png", "Crew installing overhead lighting from a scissor lift"],
        ].map(([src, alt]) => (
          <div key={src} className="relative h-56 sm:h-72 overflow-hidden">
            <Image src={src} alt={alt} fill sizes="(min-width: 640px) 33vw, 100vw" className="object-cover object-[center_20%]" />
          </div>
        ))}
      </section>

      {/* Executive & ownership spotlight */}
      <section className="w-full bg-surface-bright py-space-xl">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="bg-surface-container-lowest rounded-2xl shadow-xl overflow-hidden border border-surface-container-high">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Portrait column */}
              <div className="lg:col-span-5 relative p-space-lg lg:p-space-xl flex flex-col justify-between bg-surface-container">
                <div className="relative z-10 space-y-space-md">
                  <div className="flex flex-wrap items-center gap-space-xs">
                    <span className="bg-primary text-on-primary font-label-md text-label-md uppercase px-space-md py-space-xs rounded-full shadow-sm tracking-wider inline-flex items-center gap-1">
                      <Icon name="verified" className="text-[16px]" />
                      Owner &amp; Principal Spotlight
                    </span>
                    <span className="bg-secondary-container text-on-secondary-container font-label-md text-label-md uppercase px-space-md py-space-xs rounded-full font-bold">
                      Certified WBE Enterprise
                    </span>
                  </div>
                  <div className="relative overflow-hidden rounded-2xl bg-surface-container-high shadow-md aspect-[4/5]">
                    <Image
                      src={OWNER.photo}
                      alt={`${OWNER.name}, ${OWNER.title}`}
                      fill
                      sizes="(min-width: 1024px) 40vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="mt-space-md bg-surface-container-lowest/80 backdrop-blur-md rounded-xl p-space-md">
                  <div className="flex items-center justify-between text-on-surface">
                    <div>
                      <h3 className="font-headline-sm text-headline-sm leading-tight">{OWNER.name}</h3>
                      <p className="font-label-md text-label-md uppercase tracking-wider text-primary font-semibold">{OWNER.title}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-on-primary-fixed shrink-0">
                      <Icon name="business_center" className="text-[20px]" />
                    </div>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-2">
                    Executive Strategy, Regional Compliance &amp; Capital Project Partnerships (PA • NJ • DE)
                  </p>
                </div>
              </div>

              {/* Narrative column */}
              <div className="lg:col-span-7 p-space-lg lg:p-space-xl flex flex-col justify-between bg-surface-container-lowest">
                <div>
                  <div className="flex items-center gap-space-xs text-primary font-label-md text-label-md uppercase tracking-widest mb-space-xs">
                    <Icon name="history_edu" className="text-[18px]" />
                    Stewardship &amp; Generational Expansion
                  </div>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight leading-snug">
                    Modernizing Heavy Grid &amp; Industrial Systems Without Sacrificing Our Roots
                  </h2>
                  <div className="space-y-space-md font-body-md text-body-md text-on-surface-variant mt-space-md leading-relaxed">
                    <p>
                      {OWNER.name}{" "}assumed executive leadership with a clear mandate: propel the family&apos;s respected
                      electrical trade firm into complex, utility-grade commercial, pharmaceutical, and logistics developments
                      while preserving the personal integrity and exacting code standards established over thirty years ago.
                    </p>
                    <p>
                      Under her stewardship as a certified Women&apos;s Business Enterprise (WBE), Battaglia &amp; Sons has scaled
                      its pre-construction modeling, medium-voltage distribution infrastructure, and emergency redundancy systems.
                      She has integrated modern BIM/VDC coordination and stringent zero-harm safety protocols into every job site,
                      securing tier-one partner status with prominent general contractors across the Tri-State corridor.
                    </p>
                  </div>

                  {/* Field principal callout */}
                  <div className="mt-space-lg p-space-md rounded-xl bg-surface-container-low shadow-sm">
                    <div className="flex items-start gap-space-md">
                      <div className="w-12 h-12 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0">
                        <Icon name="construction" className="text-[24px]" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-space-xs">
                          <h3 className="font-headline-sm text-headline-sm text-on-surface">{FIELD_PRINCIPAL.name}</h3>
                          <span className="font-label-sm text-label-sm text-primary font-semibold bg-surface-container-lowest px-2 py-0.5 rounded">
                            Master Electrician
                          </span>
                        </div>
                        <span className="font-label-md text-label-md uppercase tracking-wider text-on-surface-variant block mb-1">
                          {FIELD_PRINCIPAL.title}
                        </span>
                        <p className="font-body-sm text-body-sm text-on-surface-variant">
                          Directing on-site crew deployment, arc-flash engineering, medium-voltage switchgear commissioning, and
                          field apprentice mentoring. Nick ensures zero compromise between rapid schedule delivery and absolute
                          National Electrical Code (NEC) compliance.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Credentials strip */}
                <div className="mt-space-lg bg-surface-container-low/60 rounded-xl p-space-md flex flex-wrap items-center justify-between gap-space-md">
                  {CREDENTIALS.map((c) => (
                    <div key={c.title} className="flex items-center gap-space-sm">
                      <Icon name={c.icon} className="text-primary text-[28px]" />
                      <div>
                        <span className="font-label-md text-label-md uppercase text-on-surface block">{c.title}</span>
                        <span className="font-body-sm text-body-sm text-on-surface-variant">{c.body}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="w-full bg-surface-container-low py-space-xl">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="text-center max-w-3xl mx-auto mb-space-xl">
            <span className="font-label-md text-label-md uppercase tracking-wider text-primary bg-surface-container-lowest px-space-md py-space-xs rounded-full shadow-sm">
              Chronology of Growth
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mt-space-sm">Three Decades of Engineered Continuity</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">
              From a focused regional wiring outfit to a high-capacity electrical infrastructure contractor handling automated
              distribution hubs and mission-critical networks.
            </p>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
            {MILESTONES.map((m, i) => (
              <li key={m.year} className="bg-surface-container-lowest p-space-lg rounded-xl shadow-sm hover:shadow-md transition-shadow relative">
                <div aria-hidden="true" className="text-primary font-display-lg text-display-lg opacity-20 absolute top-4 right-4">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <span className="font-label-md text-label-md uppercase tracking-widest text-primary bg-primary-fixed/40 px-space-sm py-1 rounded inline-block">
                  {m.year}
                </span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface mt-space-md">{m.title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-sm">{m.body}</p>
                <div className="mt-space-md pt-space-sm flex items-center gap-space-xs text-on-surface font-label-sm text-label-sm">
                  <Icon name="done" className="text-[16px] text-primary" />
                  {m.proof}
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-space-lg bg-surface-container-lowest p-space-md rounded-xl shadow-sm flex flex-col md:flex-row items-center justify-between gap-space-md">
            <div className="flex items-center gap-space-md">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                <Icon name="ssid_chart" className="text-[22px]" />
              </div>
              <div>
                <h4 className="font-headline-sm text-headline-sm text-on-surface">30-Year Performance Trajectory</h4>
                <p className="font-body-sm text-body-sm text-on-surface-variant">Annual commissioned commercial load capacity (MVA)</p>
              </div>
            </div>
            <div className="flex items-center gap-space-md w-full md:w-auto justify-between md:justify-end">
              <svg aria-hidden="true" className="h-10 w-48 text-primary overflow-visible" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 160 30">
                <path d="M0,25 Q30,22 50,18 T90,14 T130,7 T160,2" />
                <circle cx="160" cy="2" fill="currentColor" r="4" />
              </svg>
              <div className="text-right">
                <span className="font-display-lg-mobile text-display-lg-mobile text-primary font-bold">140+</span>
                <span className="font-label-sm text-label-sm text-on-surface-variant uppercase block">Megawatts Powered Annually</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core values */}
      <section className="w-full bg-surface-bright py-space-xl">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-xl gap-space-md">
            <div>
              <span className="font-label-md text-label-md uppercase tracking-wider text-primary bg-surface-container-low px-space-md py-space-xs rounded-full">
                Our Operational Ethos
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface mt-space-sm">Core Values Built Into Every Circuit</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="bg-surface-container-low border border-surface-container p-space-lg rounded-xl shadow-sm hover:bg-surface-container-lowest hover:border-primary transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-surface-container-lowest shadow-sm flex items-center justify-center text-primary mb-space-md">
                    <Icon name={v.icon} className="text-[28px]" />
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mb-space-xs">{v.title}</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">{v.body}</p>
                </div>
                <div className="mt-space-lg pt-space-xs text-primary font-label-sm text-label-sm uppercase font-semibold">{v.tag}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footprint */}
      <section className="w-full bg-surface-container-lowest py-space-xl">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="bg-surface-container rounded-2xl p-space-lg lg:p-space-xl grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
            <div className="lg:col-span-7">
              <span className="font-label-md text-label-md uppercase tracking-wider text-primary font-bold">Operational Scope</span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface mt-space-xs">Equipped for High-Complexity Commercial Infrastructure</h2>
              <div className="relative h-56 rounded-xl overflow-hidden shadow-sm mt-space-md">
                <Image
                  src="/images/redesign/two-electricians-terminating-cables-generator-transformer-yard.png"
                  alt="Two electricians terminating cables in a generator and transformer yard"
                  fill
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-space-md mt-space-lg">
                {[
                  ["500+", "Projects Completed"],
                  ["35+", "Fleet Vehicles"],
                  ["3", "States Fully Licensed"],
                ].map(([n, l]) => (
                  <div key={l} className="bg-surface-container-lowest p-space-sm rounded-lg shadow-sm">
                    <span className="font-display-lg-mobile text-display-lg-mobile text-primary font-bold block">{n}</span>
                    <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">{l}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 bg-surface-container-lowest p-space-lg rounded-xl shadow-md space-y-space-md">
              <div className="flex items-center gap-space-sm">
                <Icon name="hub" className="text-primary text-[28px]" />
                <div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface">Regional Headquarters</h3>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Philadelphia Industrial Corridor</p>
                </div>
              </div>
              <div className="space-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
                <div className="flex flex-wrap items-center justify-between gap-x-space-sm p-space-xs bg-surface-container-low rounded">
                  <span className="font-medium text-on-surface">Commercial Estimating:</span>
                  <a className="text-primary font-semibold hover:underline break-all" href={mailto(EMAIL_ESTIMATING, "Commercial Estimate Request")}>
                    {EMAIL_ESTIMATING}
                  </a>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-space-sm p-space-xs bg-surface-container-low rounded">
                  <span className="font-medium text-on-surface">Phone:</span>
                  <a className="text-primary font-semibold hover:underline" href={PHONE_HREF}>
                    {PHONE_DISPLAY}
                  </a>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-space-sm p-space-xs bg-surface-container-low rounded">
                  <span className="font-medium text-on-surface">Licensure Jurisdictions:</span>
                  <span className="text-on-surface font-semibold">PA, NJ &amp; DE Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Executive consultation CTA */}
      <section className="w-full bg-surface-container-low py-space-xl" id="quote-estimate">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="bg-primary text-on-primary rounded-2xl p-space-lg lg:p-space-xl shadow-xl relative overflow-hidden">
            <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-secondary-container/20 blur-3xl pointer-events-none" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center relative z-10">
              <div className="lg:col-span-7">
                <span className="bg-white/20 backdrop-blur-md text-on-primary font-label-md text-label-md uppercase px-space-md py-space-xs rounded-full inline-block font-semibold">
                  Partner With Leadership
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-primary mt-space-sm tracking-tight leading-tight">
                  Ready to Discuss Your Next Commercial or Industrial Build?
                </h2>
                <p className="font-body-lg text-body-lg text-on-primary-container mt-space-sm max-w-xl">
                  We invite general contractors, owners, and engineering leads to schedule an executive consultation directly
                  with {OWNER.name}{" "}and our chief estimating engineers.
                </p>
                <div className="mt-space-lg flex flex-wrap items-center gap-space-md">
                  <a
                    className="bg-surface-container-lowest text-primary hover:bg-surface-container-low font-label-lg text-label-lg uppercase px-space-xl py-space-md rounded-lg transition-colors shadow-md inline-flex items-center gap-space-xs font-bold"
                    href={PHONE_HREF}
                  >
                    <Icon name="call" className="text-[20px]" />
                    Call Executive Line: {PHONE_DISPLAY}
                  </a>
                  <span className="text-on-primary-container font-label-md text-label-md uppercase tracking-wider">RFPs &amp; Bid Invitations Accepted</span>
                </div>
              </div>
              <div className="lg:col-span-5 bg-surface-container-lowest text-on-surface p-space-lg rounded-xl shadow-lg">
                <h3 className="font-headline-sm text-headline-sm mb-space-xs">Request Executive Consultation</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">Connect within 2 business hours for upcoming bidding cycles.</p>
                <ConsultForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
