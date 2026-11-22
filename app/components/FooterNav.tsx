"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, QUOTE_HREF } from "../lib/site";

export default function FooterNav() {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col space-y-space-sm" aria-label="Footer">
      {NAV_LINKS.map((link) => {
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={`font-body-sm text-body-sm transition-colors ${
              active ? "text-slate-900 font-bold" : "text-slate-600 hover:text-emerald-600"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
      <Link href={QUOTE_HREF} className="font-body-sm text-body-sm text-emerald-600 hover:underline font-semibold">
        Request a Quote / Estimate
      </Link>
    </nav>
  );
}
