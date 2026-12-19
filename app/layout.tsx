import type { Metadata } from "next";
import { Black_Han_Sans, Albert_Sans, Sometype_Mono } from "next/font/google";
import "./globals.css";
const display = Black_Han_Sans({ subsets: ["latin"], weight: ["400"], variable: "--font-display" });
const body = Albert_Sans({ subsets: ["latin"], weight: ["400","500","600","700","800"], variable: "--font-body" });
const mono = Sometype_Mono({ subsets: ["latin"], weight: ["400","500","600","700"], variable: "--font-mono" });
export const metadata: Metadata = {
  title: "Zulfiqar Ali — Full-stack product builder · Version 43",
  description: "Full-stack product builder for websites, SaaS products, automated agents and Shopify stores. Faisalabad, Pakistan. Projects from $250.",
  icons: { icon: "/favicon.svg" },
  openGraph: { title: "Zulfiqar Ali — This page rebuilds itself around you", description: "Websites, SaaS products, automated agents and Shopify stores. Try the working demos.", images: ["/og.svg"] },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}><body>{children}</body></html>;
}
