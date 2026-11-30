import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Battaglia & Sons Electric | Commercial & Industrial Electrical Contractor — PA, NJ, DE",
    template: "%s | Battaglia & Sons Electric",
  },
  description:
    "100% woman-owned commercial & industrial electrical contractor serving Philadelphia and the Tri-State area (PA, NJ, DE). Office electrical installations, lighting, power distribution, and low-voltage systems. Call 215-850-6640.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable}`}>
      <head>
        {/* Icon font used throughout the redesign; display=block avoids flashing ligature names.
            Loaded once in the root layout, so it applies to every route. */}
        {/* eslint-disable-next-line @next/next/google-font-display, @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
        />
      </head>
      <body className="font-sans antialiased bg-white text-slate-900">
        <SiteHeader />
        <main className="w-full pt-[120px] bg-white">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
