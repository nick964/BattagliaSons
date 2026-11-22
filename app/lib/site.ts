export const PHONE_DISPLAY = "267-693-3125";
export const PHONE_HREF = "tel:2676933125";

/*
 * The redesign mockups referenced several role inboxes on a different domain
 * (estimating@/field@/safety@battagliaandsons.com). Until those aliases exist on
 * battagliasonselectric.com, every role routes to the inbox that works today.
 */
export const EMAIL_PRIMARY = "nick@battagliasonselectric.com";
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

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Commercial & Industrial Services" },
  { href: "/about", label: "About & Legacy" },
  { href: "/projects", label: "Projects / Portfolio" },
  { href: "/safety", label: "Safety & Accreditations" },
] as const;

/*
 * Leadership as named in the redesign mockups. Verify before launch —
 * the owner's name came from the design file, not from the brief.
 */
export const OWNER = {
  name: "Elena Battaglia",
  title: "President & Chief Executive Officer",
  photo: "/images/redesign/owner-placeholder.jpg", // placeholder until the final portrait is supplied
} as const;

export const FIELD_PRINCIPAL = {
  name: "Nick Battaglia",
  title: "Field Principal & Technical Director",
} as const;

/** Single source for figures that the mockups stated inconsistently across pages. */
export const METRICS = {
  emr: "0.72",
  bonding: "$5M",
} as const;
