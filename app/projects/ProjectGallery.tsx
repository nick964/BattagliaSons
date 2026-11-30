"use client";

import Image from "next/image";
import { useState } from "react";
import Icon from "../components/Icon";
import { CATEGORY_LABELS, PROJECTS, type Project, type ProjectCategory } from "../lib/projects";
import ProjectModal from "./ProjectModal";

/** Opens the project pop-up at a photo index (0 = cover, 1+ = gallery). */
type OnOpen = (index: number) => void;

type Filter = "all" | ProjectCategory;

// Only offer filters for sectors that actually have projects.
const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All Projects" },
  ...(Object.keys(CATEGORY_LABELS) as ProjectCategory[])
    .filter((c) => PROJECTS.some((p) => p.category === c))
    .map((c) => ({ id: c, label: CATEGORY_LABELS[c] })),
];

function Badges({ p }: { p: Project }) {
  return (
    <>
      <div
        className={`pointer-events-none absolute top-4 left-4 backdrop-blur-md px-space-md py-space-xs rounded font-label-sm text-label-sm uppercase font-semibold ${
          p.featured ? "bg-primary/90 text-on-primary" : "bg-surface-container-lowest/90 text-on-surface"
        }`}
      >
        {p.sector}
      </div>
      {p.status && (
        <div className="pointer-events-none absolute top-4 right-4 bg-inverse-surface/85 backdrop-blur-md px-space-sm py-space-xs rounded font-label-sm text-label-sm uppercase font-semibold text-inverse-on-surface flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-primary-fixed animate-pulse" />
          {p.status}
        </div>
      )}
    </>
  );
}

function Details({ p }: { p: Project }) {
  return (
    <>
      {p.location && (
        <div className="flex flex-wrap items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm mb-space-xs">
          <Icon name="location_on" className="text-[15px] text-primary" />
          <span>{p.location}</span>
        </div>
      )}
      <h3
        className={`text-on-surface font-bold tracking-tight ${
          p.featured ? "font-headline-md text-headline-md mb-space-xs" : "font-headline-sm text-headline-sm mb-space-xs"
        }`}
      >
        {p.title}
      </h3>
      <p className="font-label-sm text-label-sm text-primary uppercase tracking-wider font-semibold mb-space-sm">Client: {p.client}</p>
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
    </>
  );
}

function Footer({ p, onOpen }: { p: Project; onOpen: OnOpen }) {
  const photos = 1 + (p.gallery?.length ?? 0);
  return (
    <div className="flex flex-wrap items-center justify-between gap-space-sm">
      <span className="font-label-sm text-label-sm text-primary font-bold flex items-center gap-1">
        <Icon name={p.footerIcon} className="text-[16px]" />
        {p.footer}
      </span>
      <button
        type="button"
        onClick={() => onOpen(0)}
        className="inline-flex items-center gap-1 font-label-sm text-label-sm uppercase tracking-wider font-bold text-on-surface hover:text-primary transition-colors"
      >
        View Project{photos > 1 ? ` · ${photos} Photos` : ""}
        {p.video ? " + Video" : ""}
        <Icon name="arrow_forward" className="text-[16px]" />
      </button>
    </div>
  );
}

function CoverButton({ p, onOpen, sizes, priority }: { p: Project; onOpen: OnOpen; sizes: string; priority?: boolean }) {
  return (
    <button type="button" onClick={() => onOpen(0)} aria-label={`View ${p.title} project and photos`} className="group absolute inset-0 cursor-zoom-in">
      <Image src={p.cover.src} alt={p.cover.alt} fill priority={priority} sizes={sizes} className={`object-cover transition-transform duration-500 group-hover:scale-105 ${p.cover.position ?? ""}`} />
    </button>
  );
}

const cardClass =
  "bg-surface-container-lowest border border-surface-container-high rounded-xl overflow-hidden shadow-sm hover:border-primary transition-colors";

function FeaturedCard({ p, onOpen }: { p: Project; onOpen: OnOpen }) {
  return (
    <article className={`md:col-span-2 lg:col-span-12 ${cardClass}`}>
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="relative w-full overflow-hidden bg-surface-container h-72 sm:h-96 lg:h-auto lg:min-h-[440px] lg:col-span-7">
          <CoverButton p={p} onOpen={onOpen} priority sizes="(min-width: 1280px) 750px, (min-width: 1024px) 58vw, 100vw" />
          <Badges p={p} />
        </div>
        <div className="lg:col-span-5 p-space-lg flex flex-col justify-between">
          <div>
            <Details p={p} />
          </div>
          <div className="pt-space-md">
            <Footer p={p} onOpen={onOpen} />
          </div>
        </div>
      </div>

      {p.gallery && p.gallery.length > 0 && (
        <div className="border-t border-surface-container-high p-space-lg">
          <div className="flex items-center gap-space-xs font-label-md text-label-md uppercase text-on-surface font-bold tracking-wider mb-space-sm">
            <Icon name="photo_library" className="text-[18px] text-primary" />
            On Site
          </div>
          <ul className="grid grid-cols-2 sm:grid-cols-4 gap-space-sm">
            {p.gallery.map((img, i) => (
              <li key={img.src}>
                <button
                  type="button"
                  onClick={() => onOpen(i + 1)}
                  aria-label={`View photo ${i + 2}: ${img.alt}`}
                  className="group block relative w-full aspect-[3/4] rounded-lg overflow-hidden bg-surface-container cursor-zoom-in"
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1280px) 300px, (min-width: 640px) 25vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

function ProjectCard({ p, onOpen }: { p: Project; onOpen: OnOpen }) {
  return (
    <article className={`lg:col-span-4 flex flex-col justify-between ${cardClass}`}>
      <div>
        <div className="relative w-full overflow-hidden bg-surface-container h-56">
          <CoverButton p={p} onOpen={onOpen} sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw" />
          <Badges p={p} />
        </div>
        <div className="p-space-lg">
          <Details p={p} />
        </div>
        {p.gallery && p.gallery.length > 0 && (
          <div className="px-space-lg">
            <div className="flex items-center gap-space-xs font-label-sm text-label-sm uppercase text-on-surface-variant font-bold tracking-wider mb-space-xs">
              <Icon name="photo_library" className="text-[16px] text-primary" />
              {p.gallery.length + 1} Photos
            </div>
            <ul className="flex gap-space-xs overflow-x-auto snap-x pb-space-xs" aria-label={`${p.client} project photos`}>
              {[p.cover, ...p.gallery].map((img, i) => (
                <li key={img.src} className="shrink-0 snap-start">
                  <button
                    type="button"
                    onClick={() => onOpen(i)}
                    aria-label={`View photo ${i + 1}: ${img.alt}`}
                    className="group block relative w-20 h-24 rounded-md overflow-hidden bg-surface-container cursor-zoom-in"
                  >
                    <Image src={img.src} alt="" fill sizes="80px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="px-space-lg pb-space-lg pt-space-xs">
        <Footer p={p} onOpen={onOpen} />
      </div>
    </article>
  );
}

export default function ProjectGallery() {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = PROJECTS.filter((p) => filter === "all" || p.category === filter);
  const [open, setOpen] = useState<{ project: Project; index: number } | null>(null);

  return (
    <>
      <section className="w-full bg-surface-bright pt-space-xl pb-space-md">
        <div className="max-w-7xl mx-auto px-margin">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-md">
            <div>
              <h2 className="font-headline-md text-headline-md text-on-surface font-bold tracking-tight">Featured Projects</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Filter by specialty sector</p>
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
            {visible.map((p) => {
              const onOpen: OnOpen = (index) => setOpen({ project: p, index });
              return p.featured ? <FeaturedCard key={p.slug} p={p} onOpen={onOpen} /> : <ProjectCard key={p.slug} p={p} onOpen={onOpen} />;
            })}
          </div>
        </div>
      </section>

      {open && <ProjectModal key={open.project.slug} project={open.project} startIndex={open.index} onClose={() => setOpen(null)} />}
    </>
  );
}
