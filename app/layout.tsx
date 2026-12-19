import type { Metadata } from "next";
import { Instrument_Serif, Instrument_Sans } from "next/font/google";
import "./globals.css";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});
const sans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zulfiqar Ali — Websites, SaaS, Agents and Shopify Stores, Version 33",
  description:
    "Full-stack product builder in Faisalabad, Pakistan. Websites, SaaS products, automated agents and Shopify stores, built to a fixed scope and shipped on the date agreed.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Zulfiqar Ali — Full-Stack Product Builder",
    description: "Websites, SaaS products, automated agents and Shopify stores.",
    images: ["/og.svg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
