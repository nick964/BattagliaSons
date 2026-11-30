"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Icon from "../components/Icon";
import type { Project } from "../lib/projects";

/**
 * Project detail pop-up: photo viewer (arrows, keyboard, swipe, thumbnails) plus
 * the project's description and specs. Built on <dialog> so Esc, focus trapping
 * and the backdrop come from the browser.
 */
export default function ProjectModal({
  project,
  startIndex,
  onClose,
}: {
  project: Project;
  startIndex: number;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const thumbsRef = useRef<HTMLUListElement>(null);
  const touchX = useRef<number | null>(null);
  const [index, setIndex] = useState(startIndex);

  const photos = [project.cover, ...(project.gallery ?? [])];
  const count = photos.length;
  const photo = photos[index];
  const go = (delta: number) => setIndex((i) => (i + delta + count) % count);

  // Open as a modal and lock page scroll while it's up.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    // Don't call dialog.close() here: its "close" event would fire onClose and
    // unmount the pop-up (React re-runs effects in dev). Unmounting removes it anyway.
    return () => {
      root.style.overflow = prev;
    };
  }, []);

  // Keep the active thumbnail visible.
  useEffect(() => {
    const el = thumbsRef.current?.children[index] as HTMLElement | undefined;
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [index]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-modal-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose(); // backdrop click
      }}
      onKeyDown={(e) => {
        if (count < 2) return;
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      className="m-auto w-[min(1200px,calc(100vw-1.5rem))] max-h-[calc(100dvh-1.5rem)] rounded-xl bg-surface-container-lowest text-on-surface p-0 shadow-2xl backdrop:bg-black/80 backdrop:backdrop-blur-sm overflow-y-auto lg:overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:h-[min(780px,calc(100dvh-1.5rem))]">
        {/* Photos */}
        <div className="lg:col-span-8 bg-slate-950 flex flex-col min-h-0">
          <div
            className="relative flex-1 min-h-[52vh] lg:min-h-0"
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null || count < 2) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <Image
              key={photo.src}
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 1024px) 800px, 100vw"
              className="object-contain"
            />
            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors"
                >
                  <Icon name="chevron_left" className="text-[28px]" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/50 hover:bg-black/70 text-white flex items-center justify-center transition-colors"
                >
                  <Icon name="chevron_right" className="text-[28px]" />
                </button>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/60 text-white font-label-sm text-label-sm px-space-sm py-1 rounded-full" aria-live="polite">
                  {index + 1} / {count}
                </div>
              </>
            )}
          </div>

          {count > 1 && (
            <ul ref={thumbsRef} className="flex gap-space-xs overflow-x-auto p-space-sm bg-slate-900" aria-label="Project photos">
              {photos.map((img, i) => (
                <li key={img.src} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Show photo ${i + 1} of ${count}`}
                    aria-current={i === index}
                    className={`relative block w-16 h-16 rounded-md overflow-hidden border-2 transition-all ${
                      i === index ? "border-primary opacity-100" : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image src={img.src} alt="" fill sizes="64px" className="object-cover" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Details */}
        <div className="lg:col-span-4 flex flex-col min-h-0">
          <div className="flex items-start justify-between gap-space-sm p-space-lg pb-0">
            <span className="bg-primary/90 text-on-primary px-space-sm py-space-xs rounded font-label-sm text-label-sm uppercase font-semibold">
              {project.sector}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              autoFocus
              className="w-10 h-10 -mt-1 -mr-2 rounded-full hover:bg-surface-container flex items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors"
            >
              <Icon name="close" className="text-[24px]" />
            </button>
          </div>
          <div className="p-space-lg lg:overflow-y-auto">
            {project.location && (
              <div className="flex items-center gap-space-xs text-on-surface-variant font-label-sm text-label-sm mb-space-xs">
                <Icon name="location_on" className="text-[15px] text-primary" />
                <span>{project.location}</span>
              </div>
            )}
            <h2 id="project-modal-title" className="font-headline-sm text-headline-sm text-on-surface font-bold tracking-tight mb-space-xs">
              {project.title}
            </h2>
            <p className="font-label-sm text-label-sm text-primary uppercase tracking-wider font-semibold mb-space-md">Client: {project.client}</p>
            <p className="font-body-md text-body-md text-on-surface-variant mb-space-lg">{project.body}</p>
            {project.video && (
              <div className="mb-space-lg">
                <div className="flex items-center gap-space-xs font-label-md text-label-md uppercase text-on-surface font-bold tracking-wider mb-space-xs">
                  <Icon name="play_circle" className="text-[18px] text-primary" />
                  Walkthrough Video
                </div>
                {/* Instagram's embed is a 4:5 video plus ~210px of header/footer chrome, so size it from the width. */}
                <div className="@container rounded-lg overflow-hidden border border-surface-container-high bg-surface-container-low">
                  <iframe
                    src={`${project.video.instagram}embed/`}
                    title={`${project.client} walkthrough video on Instagram`}
                    loading="lazy"
                    allow="autoplay; encrypted-media; picture-in-picture; web-share"
                    allowFullScreen
                    className="block w-full h-[calc(125cqw+212px)] border-0"
                  />
                </div>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
                  Video by{" "}
                  <a href={project.video.instagram} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">
                    @{project.video.credit}
                  </a>
                </p>
              </div>
            )}
            <dl className="space-y-space-xs text-body-sm font-body-sm text-on-surface mb-space-lg">
              {project.specs.map((s) => (
                <div key={s.label} className="flex items-center justify-between gap-space-sm py-1.5 bg-surface-container-low px-space-sm rounded">
                  <dt className="text-on-surface-variant">{s.label}</dt>
                  <dd className={`font-semibold text-right ${s.accent ? "text-primary" : ""}`}>{s.value}</dd>
                </div>
              ))}
            </dl>
            <span className="font-label-sm text-label-sm text-primary font-bold flex items-center gap-1">
              <Icon name={project.footerIcon} className="text-[16px]" />
              {project.footer}
            </span>
          </div>
        </div>
      </div>
    </dialog>
  );
}
