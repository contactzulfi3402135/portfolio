import type { Metadata } from "next";
import { Bodoni_Moda, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
const display = Bodoni_Moda({ subsets: ["latin"], weight: ["500","600","700","800"], variable: "--font-display" });
const body = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["400","500","600","700","800"], variable: "--font-body" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400","500","600"], variable: "--font-mono" });
export const metadata: Metadata = {
  title: "Zulfiqar Ali — Full-stack product builder · Version 42",
  description: "Full-stack product builder for websites, SaaS products, automated agents and Shopify stores. Faisalabad, Pakistan. Projects from $250.",
  icons: { icon: "/favicon.svg" },
  openGraph: { title: "Zulfiqar Ali — Brief in. Product out.", description: "Websites, SaaS products, automated agents and Shopify stores, built and shipped live.", images: ["/og.svg"] },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}><body>{children}</body></html>;
}
