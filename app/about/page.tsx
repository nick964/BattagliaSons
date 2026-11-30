import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Icon from "../components/Icon";
import ConsultForm from "../components/forms/ConsultForm";
import { PROJECTS } from "../lib/projects";
import { EMAIL_PRIMARY, OWNER, PHONE_DISPLAY, PHONE_HREF, mailto } from "../lib/site";

/*
 * Tone: a family-run, woman-owned electrical contractor on the smaller side with
 * solid commercial and healthcare work behind it. Keep it plain and personal.
 * Don't add figures (years in business, project counts, fleet size, ratings),
 * certifications or affiliations unless the client supplies them.
 */

export const metadata: Metadata = {
  title: "About",
  description:
    "Battaglia & Sons is a family-run, 100% woman-owned electrical contractor based in Philadelphia, serving PA, NJ and DE.",
};

const VALUES = [
  {
    icon: "health_and_safety",
    title: "Safety on Every Job",
    body: "Nobody on our crew is rushed past a safety concern. We plan the work before it starts and keep the site safe for everyone on it, not just our own people.",
  },
  {
    icon: "fact_check",
    title: "Done Right, to Code",
    body: "Clean, code-compliant installations that pass inspection and hold up. We'd rather take the extra hour than come back to fix something.",
  },
  {
    icon: "call",
    title: "You Talk to the Owner",
    body: "We're small enough that you deal with the people who own the business, not a call center. You get straight answers and honest timelines.",
  },
  {
    icon: "handshake",
    title: "Good to Work With",
    body: "We show up when we say we will, coordinate with the other trades, and leave the space clean. GCs and building owners notice that.",
  },
];

const CREDENTIALS = [
  { icon: "workspace_premium", title: "100% Woman Owned", body: `Owned by ${OWNER.name}` },
  { icon: "family_restroom", title: "Family Run", body: "Owned and operated" },
  { icon: "location_on", title: "Philadelphia Based", body: "Serving PA, NJ & DE" },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full">
      {/* Owner & story */}
      <section className="w-full bg-surface-bright py-space-xl">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="bg-surface-container-lowest rounded-2xl shadow-xl overflow-hidden border border-surface-container-high">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Portrait column */}
              <div className="lg:col-span-5 relative p-space-lg lg:p-space-xl flex flex-col justify-between bg-surface-container">
                <div className="relative z-10 space-y-space-md">
                  <div className="flex flex-wrap items-center gap-space-xs">
                    <span className="bg-primary text-on-primary font-label-md text-label-md uppercase px-space-md py-space-xs rounded-full shadow-sm tracking-wider inline-flex items-center gap-1">
                      <Icon name="person" className="text-[16px]" />
                      Meet the Owner
                    </span>
                    <span className="bg-secondary-container text-on-secondary-container font-label-md text-label-md uppercase px-space-md py-space-xs rounded-full font-bold">
                      100% Woman Owned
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
                  <h3 className="font-headline-sm text-headline-sm leading-tight text-on-surface">{OWNER.name}</h3>
                  <p className="font-label-md text-label-md uppercase tracking-wider text-primary font-semibold">{OWNER.title}</p>
                  <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary mt-2 inline-flex items-center gap-1 break-all" href={mailto(EMAIL_PRIMARY)}>
                    <Icon name="mail" className="text-[16px]" />
                    {EMAIL_PRIMARY}
                  </a>
                </div>
              </div>

              {/* Narrative column */}
              <div className="lg:col-span-7 p-space-lg lg:p-space-xl flex flex-col justify-between bg-surface-container-lowest">
                <div>
                  <div className="flex items-center gap-space-xs text-primary font-label-md text-label-md uppercase tracking-widest mb-space-xs">
                    <Icon name="home" className="text-[18px]" />
                    Our Story
                  </div>
                  <h2 className="font-headline-lg text-headline-lg text-on-surface tracking-tight leading-snug">
                    A Family Business That Takes Every Job Personally
                  </h2>
                  <div className="space-y-space-md font-body-md text-body-md text-on-surface-variant mt-space-md leading-relaxed">
                    <p>
                      Battaglia &amp; Sons started the way a lot of good trade businesses do: as a family. It&apos;s still
                      family-run today, and it&apos;s 100% woman-owned by {OWNER.name}.
                    </p>
                    <p>
                      {OWNER.name.split(" ")[0]}{" "}runs the business side. She&apos;s the first point of contact for customers
                      and general contractors, keeps projects organized, and makes sure every job gets the attention
                      it deserves. Our field crew does the work and takes real pride in it.
                    </p>
                    <p>
                      We&apos;re not a big outfit, and we like it that way. Staying small means we stay hands-on. That
                      approach has earned us work we&apos;re proud of, from a new patient tower at Children&apos;s Hospital of
                      Philadelphia to office build-outs for local businesses.
                    </p>
                  </div>

                  {/* Field crew callout */}
                  <div className="mt-space-lg p-space-md rounded-xl bg-surface-container-low shadow-sm">
                    <div className="flex items-start gap-space-md">
                      <div className="w-12 h-12 rounded-xl bg-primary text-on-primary flex items-center justify-center shrink-0">
                        <Icon name="construction" className="text-[24px]" />
                      </div>
                      <div>
                        <h3 className="font-headline-sm text-headline-sm text-on-surface">In the Field</h3>
                        <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                          The people running your job are on site, not managing from a distance. Our crew coordinates with
                          the other trades, keeps the work clean and up to code, and finishes on schedule.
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

      {/* Intro */}
      <section className="relative w-full bg-surface-container-low px-margin py-space-xl overflow-hidden">
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-secondary-container/30 blur-3xl pointer-events-none" />
        <div className="absolute -left-20 bottom-0 w-80 h-80 rounded-full bg-primary-fixed/30 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto relative z-10">
          <span className="inline-flex items-center gap-space-xs font-label-md text-label-md uppercase tracking-wider text-primary bg-surface-container-lowest px-space-md py-space-xs rounded-full shadow-sm mb-space-sm">
            <span className="w-2 h-2 rounded-full bg-primary" />
            Family Owned • Philadelphia
          </span>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-end">
            <div className="lg:col-span-8">
              <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight leading-tight max-w-4xl">
                Commercial Electrical Work From a Team That Knows Your Name
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant mt-space-md max-w-2xl">
                We handle commercial, office and healthcare electrical projects across the Philadelphia area, PA, NJ and DE.
                We care about every one of them.
              </p>
            </div>
            <div className="lg:col-span-4">
              <div className="bg-surface-container-lowest p-space-md rounded-xl shadow-sm w-full lg:max-w-xs lg:ml-auto">
                <div className="flex items-center justify-between">
                  <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Owner-Run</span>
                  <Icon name="verified_user" className="text-primary text-[20px]" />
                </div>
                <p className="font-body-sm text-body-sm text-on-surface mt-1">
                  Call or email and you&apos;ll reach the people who own the business.
                </p>
                <a className="mt-space-sm inline-flex items-center gap-1 font-label-md text-label-md text-primary font-bold hover:underline" href={PHONE_HREF}>
                  <Icon name="call" className="text-[18px]" />
                  {PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Photo strip */}
      <section className="w-full grid grid-cols-1 sm:grid-cols-3" aria-label="Photos from our projects">
        {[
          {
            src: "/images/projects/new_patient_tower/new-patient-tower-conduit-corridor-01.webp",
            alt: "Parallel conduit runs sweeping overhead through an unfinished corridor at the Children's Hospital of Philadelphia New Patient Tower",
            position: "object-[50%_30%]",
          },
          {
            src: "/images/projects/union_roofing_office/union-roofing-wood-slat-ceiling-linear-lights-01.webp",
            alt: "Linear LED fixtures running along a wood-slat ceiling down the Union Roofing office corridor",
            position: "object-[50%_45%]",
          },
          {
            src: "/images/projects/new_patient_tower/new-patient-tower-cable-tray-02.webp",
            alt: "Cable tray carrying color-coded cabling above a doorway at the Children's Hospital of Philadelphia New Patient Tower",
            position: "object-[50%_40%]",
          },
        ].map(({ src, alt, position }) => (
          <div key={src} className="relative h-56 sm:h-72 overflow-hidden">
            <Image src={src} alt={alt} fill sizes="(min-width: 640px) 33vw, 100vw" className={`object-cover ${position}`} />
          </div>
        ))}
      </section>

      {/* Work we're proud of */}
      <section className="w-full bg-surface-container-low py-space-xl">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="text-center max-w-3xl mx-auto mb-space-xl">
            <span className="font-label-md text-label-md uppercase tracking-wider text-primary bg-surface-container-lowest px-space-md py-space-xs rounded-full shadow-sm">
              Our Work
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mt-space-sm">Projects We&apos;re Proud Of</h2>
            <p className="font-body-md text-body-md text-on-surface-variant mt-space-xs">
              From hospital infrastructure to office build-outs, here&apos;s some of the work our crew has delivered.
            </p>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
            {PROJECTS.map((p) => (
              <li key={p.slug} className="bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col">
                <div className="relative h-40 bg-surface-container">
                  <Image src={p.cover.src} alt={p.cover.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw" className={`object-cover ${p.cover.position ?? ""}`} />
                </div>
                <div className="p-space-md flex-1 flex flex-col">
                  <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-semibold">{p.sector}</span>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface mt-1 leading-snug">{p.title}</h3>
                  {!p.title.startsWith(p.client) && (
                    <p className="font-label-sm text-label-sm text-on-surface-variant mt-0.5">{p.client}</p>
                  )}
                  <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">{p.summary}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-space-lg text-center">
            <Link href="/projects" className="inline-flex items-center gap-1 font-label-md text-label-md uppercase tracking-wider text-primary font-bold hover:underline">
              See project photos
              <Icon name="arrow_forward" className="text-[18px]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="w-full bg-surface-bright py-space-xl">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="mb-space-xl">
            <span className="font-label-md text-label-md uppercase tracking-wider text-primary bg-surface-container-low px-space-md py-space-xs rounded-full">
              How We Work
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mt-space-sm">What You Can Expect From Us</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-space-md">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="bg-surface-container-low border border-surface-container p-space-lg rounded-xl shadow-sm hover:bg-surface-container-lowest hover:border-primary transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-surface-container-lowest shadow-sm flex items-center justify-center text-primary mb-space-md">
                  <Icon name={v.icon} className="text-[28px]" />
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface mb-space-xs">{v.title}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="w-full bg-surface-container-low py-space-xl" id="quote-estimate">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="bg-primary text-on-primary rounded-2xl p-space-lg lg:p-space-xl shadow-xl relative overflow-hidden">
            <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-secondary-container/20 blur-3xl pointer-events-none" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center relative z-10">
              <div className="lg:col-span-7">
                <span className="bg-white/20 backdrop-blur-md text-on-primary font-label-md text-label-md uppercase px-space-md py-space-xs rounded-full inline-block font-semibold">
                  Let&apos;s Talk
                </span>
                <h2 className="font-headline-lg text-headline-lg text-on-primary mt-space-sm tracking-tight leading-tight">
                  Have a Project Coming Up?
                </h2>
                <p className="font-body-lg text-body-lg text-on-primary-container mt-space-sm max-w-xl">
                  Whether you&apos;re a general contractor putting a bid together or a business owner planning a build-out, reach
                  out. {OWNER.name.split(" ")[0]}{" "}will get back to you personally.
                </p>
                <div className="mt-space-lg flex flex-wrap items-center gap-space-md">
                  <a
                    className="bg-surface-container-lowest text-primary hover:bg-surface-container-low font-label-lg text-label-lg uppercase px-space-xl py-space-md rounded-lg transition-colors shadow-md inline-flex items-center gap-space-xs font-bold"
                    href={PHONE_HREF}
                  >
                    <Icon name="call" className="text-[20px]" />
                    Call {PHONE_DISPLAY}
                  </a>
                  <span className="text-on-primary-container font-label-md text-label-md uppercase tracking-wider">Bid Invitations Welcome</span>
                </div>
              </div>
              <div className="lg:col-span-5 bg-surface-container-lowest text-on-surface p-space-lg rounded-xl shadow-lg">
                <h3 className="font-headline-sm text-headline-sm mb-space-xs">Tell Us About Your Project</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant mb-space-md">A few details are all we need to get started.</p>
                <ConsultForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
