export const PHONE_DISPLAY = "267-693-3125";
export const PHONE_HREF = "tel:2676933125";

/*
 * The redesign mockups referenced several role inboxes on a different domain
 * (estimating@/field@/safety@battagliaandsons.com). Until those aliases exist on
 * battagliasonselectric.com, every role routes to the inbox that works today.
 */
export const EMAIL_PRIMARY = "marissa@battagliasonselectric.com";
export const EMAIL_ESTIMATING = EMAIL_PRIMARY;
export const EMAIL_SAFETY = EMAIL_PRIMARY;
export const EMAIL_COMPLIANCE = EMAIL_PRIMARY;

export const mailto = (address: string, subject?: string) =>
  `mailto:${address}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

export const QUOTE_HREF = "/#rfq-section";

export const LICENSES = [
  { state: "Pennsylvania", abbr: "PA", number: "PA Lic #849120" },
  { state: "New Jersey", abbr: "NJ", number: "NJ Lic #13VH049182" },
  { state: "Delaware", abbr: "DE", number: "DE Lic #T1-0008432" },
] as const;

// The services page is hidden for now (moved to app/_services, which Next.js doesn't route; /services redirects home).
export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About & Legacy" },
  { href: "/projects", label: "Projects / Portfolio" },
  { href: "/safety", label: "Safety & Accreditations" },
] as const;

/*
 * Marissa Battaglia owns the business; she is not in the field day to day.
 * The field principal is intentionally unnamed.
 */
export const OWNER = {
  name: "Marissa Battaglia",
  title: "Owner",
  photo: "/images/redesign/owner-placeholder.jpg", // placeholder until the final portrait is supplied
} as const;

export const FIELD_PRINCIPAL = {
  title: "Field Principal & Technical Director",
} as const;

/** Single source for figures that the mockups stated inconsistently across pages. */
export const METRICS = {
  emr: "0.72",
  bonding: "$5M",
} as const;
