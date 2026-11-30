"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Icon from "./Icon";
import { NAV_LINKS, PHONE_DISPLAY, PHONE_HREF, QUOTE_HREF } from "../lib/site";

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full z-50 bg-white">
      {/* Utility bar */}
      <div className="w-full bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-margin lg:px-margin-desktop h-10 flex items-center justify-between gap-space-sm font-label-md text-label-sm uppercase text-slate-600">
          <div className="flex items-center gap-space-lg min-w-0">
            <span className="flex items-center gap-space-xs text-slate-700 font-medium truncate">
              <Icon name="location_on" className="text-[15px] text-emerald-600" />
              <span className="hidden sm:inline">Serving Philadelphia &amp; Tri-State Area (PA, NJ, DE)</span>
              <span className="sm:hidden">Tri-State: PA • NJ • DE</span>
            </span>
          </div>
          <div className="flex items-center gap-space-md shrink-0">
            <span className="hidden sm:inline text-slate-500">Call:</span>
            <a className="text-slate-900 font-bold hover:text-emerald-600 transition-colors" href={PHONE_HREF}>
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="h-20 max-w-7xl mx-auto px-margin lg:px-margin-desktop flex items-center justify-between gap-space-md">
          <Link href="/" className="flex items-center gap-space-md shrink-0" aria-label="Battaglia & Sons Electric — Home">
            <Image src="/images/logo.png" alt="" width={222} height={99} priority className="h-9 w-auto object-contain" />
            <div className="flex flex-col">
              <span className="font-headline-sm text-headline-sm text-slate-900 tracking-tight leading-none font-bold">
                Battaglia &amp; Sons
              </span>
              <span className="font-label-sm text-label-sm text-slate-500 tracking-widest uppercase mt-0.5">
                Electrical Contracting
              </span>
            </div>
          </Link>

          <nav className="hidden xl:flex items-center gap-space-lg h-full" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`h-full flex items-center font-label-md text-label-md uppercase transition-colors border-b-2 ${
                    active
                      ? "text-slate-900 border-emerald-600 font-bold"
                      : "text-slate-600 border-transparent hover:text-emerald-700"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-space-sm">
            <Link
              href={QUOTE_HREF}
              className="hidden sm:inline-flex bg-emerald-600 hover:bg-emerald-700 text-white font-label-md text-label-md uppercase px-space-lg py-space-md rounded-lg transition-colors shadow-sm"
            >
              Request a Quote / Estimate
            </Link>
            <button
              type="button"
              className="xl:hidden w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-900 hover:border-emerald-600 transition-colors"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <Icon name={open ? "close" : "menu"} className="text-[22px]" />
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-nav" aria-label="Mobile" className="xl:hidden border-t border-slate-200 bg-white">
            <div className="max-w-7xl mx-auto px-margin py-space-md flex flex-col">
              {NAV_LINKS.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`py-space-sm font-label-lg text-label-lg uppercase border-l-2 pl-space-md ${
                      active ? "text-slate-900 border-emerald-600 font-bold" : "text-slate-600 border-transparent"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href={QUOTE_HREF}
                onClick={() => setOpen(false)}
                className="mt-space-md bg-emerald-600 hover:bg-emerald-700 text-white font-label-md text-label-md uppercase px-space-lg py-space-md rounded-lg text-center transition-colors"
              >
                Request a Quote / Estimate
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
