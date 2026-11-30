import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Icon from "../components/Icon";
import { EMAIL_PRIMARY, PHONE_DISPLAY, PHONE_HREF, QUOTE_HREF, mailto } from "../lib/site";

export const metadata: Metadata = {
  title: "Safety",
  description:
    "How Battaglia & Sons Electric keeps job sites safe: careful planning, de-energized work, the right protection, and code-compliant installations. 100% woman-owned, serving Philadelphia and the Tri-State area.",
};

const CREDENTIALS = [
  {
    icon: "diversity_3",
    kicker: "Ownership",
    title: "100% Woman Owned",
    body: "Battaglia & Sons is a family business owned by Marissa Battaglia.",
  },
  {
    icon: "local_hospital",
    kicker: "Experience",
    title: "Healthcare & Active Facilities",
    body: "We've done careful, coordinated work inside Children's Hospital of Philadelphia, where clean, quiet, and safe isn't optional.",
  },
  {
    icon: "engineering",
    kicker: "Our Crew",
    title: "Trained, Experienced Electricians",
    body: "A small crew that knows how to work safely alongside other trades and around the people who use the building every day.",
  },
];

const PILLARS = [
  {
    icon: "assignment_turned_in",
    title: "Plan Before We Start",
    body: "We walk the site, review the drawings, and talk through hazards with the general contractor before work begins, so everyone knows the plan and what's live.",
  },
  {
    icon: "power_off",
    title: "Verify It's De-Energized",
    body: "Circuits are locked out, tagged, and tested before anyone works on them. When in doubt, we stop and check again.",
  },
  {
    icon: "security",
    title: "The Right Protection for the Job",
    body: "Proper PPE and well-maintained tools on every task, matched to the work being done.",
  },
  {
    icon: "fact_check",
    title: "Code-Compliant, Inspection-Ready Work",
    body: "Every installation is built to the National Electrical Code and local requirements, with neat, organized work that's ready for inspection and easy to service later.",
  },
];


export default function SafetyPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero */}
      <section className="relative w-full bg-surface-container-low overflow-hidden py-space-xl">
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
        <div className="absolute left-1/3 -bottom-20 w-80 h-80 rounded-full bg-secondary-container/30 blur-2xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-margin relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="inline-flex items-center gap-space-xs bg-surface-container-lowest shadow-sm rounded-full px-space-md py-space-xs mb-space-md">
                <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                <span className="font-label-md text-label-md text-primary tracking-wider uppercase font-semibold">Safety on Every Job</span>
              </div>
              <h1 className="font-display-lg text-display-lg text-on-surface mb-space-md">Careful Work, Safe Job Sites</h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-space-lg">
                We&apos;re a small, family-run electrical contractor. Safety isn&apos;t a separate department here. It&apos;s
                how our crew works every day, whether we&apos;re inside a hospital or wiring a new office.
              </p>
              <div className="flex flex-wrap items-center gap-space-md">
                <Link
                  className="bg-primary hover:bg-primary-container text-on-primary font-label-lg text-label-lg uppercase px-space-lg py-space-md rounded-lg shadow-sm transition-all flex items-center gap-space-xs"
                  href={QUOTE_HREF}
                >
                  <Icon name="request_quote" className="text-[18px]" />
                  <span>Request a Quote</span>
                </Link>
                <a
                  className="bg-surface-container-lowest hover:bg-surface-container text-on-surface border border-surface-container-high font-label-lg text-label-lg uppercase px-space-lg py-space-md rounded-lg shadow-sm transition-all flex items-center gap-space-xs"
                  href={PHONE_HREF}
                >
                  <Icon name="call" className="text-[18px] text-primary" />
                  <span>{PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="bg-surface-container-lowest rounded-xl p-space-lg shadow-md relative overflow-hidden">
                <div className="absolute top-0 left-0 w-2 h-full bg-primary" />
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant font-semibold">What You Can Expect</span>
                <ul className="mt-space-md space-y-space-md">
                  {[
                    ["cleaning_services", "A clean, organized job site", "We keep our work areas tidy and clean up at the end of every day."],
                    ["forum", "Clear communication", "You and your general contractor always know where the electrical work stands."],
                    ["verified", "Work done right the first time", "Installed to code and ready for inspection."],
                  ].map(([icon, title, body]) => (
                    <li key={title} className="flex gap-space-sm items-start">
                      <Icon name={icon} className="text-primary text-[22px] shrink-0 mt-0.5" />
                      <div>
                        <p className="font-headline-sm text-headline-sm text-on-surface font-bold">{title}</p>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">{body}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="w-full py-space-xl bg-surface-bright">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-space-lg">
            <div>
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-bold">Who You&apos;re Working With</span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface mt-1">A Small Team That Takes Safety Seriously</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg">
            {CREDENTIALS.map((c) => (
              <div
                key={c.title}
                className="bg-surface-container-lowest border border-surface-container-high rounded-xl p-space-lg shadow-sm hover:shadow-md hover:border-primary transition-all group"
              >
                <div className="w-12 h-12 rounded-lg bg-surface-container-low text-primary flex items-center justify-center mb-space-md group-hover:bg-primary group-hover:text-on-primary transition-colors">
                  <Icon name={c.icon} className="text-[28px]" />
                </div>
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-bold">{c.kicker}</span>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold mt-1 mb-space-sm">{c.title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">{c.body}</p>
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
                    src="/images/projects/new_patient_tower/new-patient-tower-conduit-bends-01.webp"
                    alt="Bank of large conduits bending down alongside a fire-rated wall at the Children's Hospital of Philadelphia New Patient Tower"
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <div className="bg-surface-container-lowest rounded-xl p-space-md shadow-sm">
                  <div className="flex items-center gap-space-sm text-primary mb-1">
                    <Icon name="local_hospital" className="text-[20px]" />
                    <span className="font-label-md text-label-md uppercase font-bold">Active Facilities</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">Experienced working in occupied hospitals and offices with minimal disruption.</p>
                </div>
              </div>
              <div className="space-y-space-md mt-6">
                <div className="bg-primary text-on-primary rounded-xl p-space-md shadow-sm">
                  <span className="font-label-sm text-label-sm uppercase tracking-wider font-semibold opacity-90">Every Job</span>
                  <p className="font-headline-sm text-headline-sm font-bold mt-1">Safety Comes First</p>
                  <p className="font-body-sm text-body-sm text-on-primary-container mt-1">If something doesn&apos;t look right, we stop and make it right before moving on.</p>
                </div>
                <div className="relative h-64 rounded-xl overflow-hidden shadow-sm">
                  <Image
                    src="/images/projects/morgan_center/morgan-center-gas-monitor-03.webp"
                    alt="Conduit and flexible cable feeding a wall-mounted O2 gas monitor and junction box at Children's Hospital of Philadelphia's Morgan Center"
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center">
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary font-bold">How We Work</span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface mt-1 mb-space-md">Four Standards on Every Job</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-space-lg">
                Whether it&apos;s a hospital tower or an office fit-out, we hold every job to the same four standards.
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


      {/* CTA */}
      <section className="w-full py-space-xl bg-surface-bright">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="bg-primary text-on-primary rounded-xl p-space-lg lg:p-space-xl flex flex-col md:flex-row items-center justify-between gap-space-lg shadow-md">
            <div className="max-w-2xl">
              <h2 className="font-headline-lg text-headline-lg font-bold text-white">Have a Project Coming Up?</h2>
              <p className="font-body-md text-body-md text-on-primary-container mt-2">
                Give us a call or send over the details, and we&apos;ll get back to you.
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
                href={mailto(EMAIL_PRIMARY, "Upcoming Project")}
              >
                <Icon name="mail" className="text-[18px]" />
                <span>Email Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
