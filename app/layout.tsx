import type { Metadata } from "next";
import { Syne, Work_Sans } from "next/font/google";
import "./globals.css";
const display = Syne({ subsets: ["latin"], weight: ["700", "800"], variable: "--font-display", display: "swap" });
const sans = Work_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans", display: "swap" });
export const metadata: Metadata = {
  title: "Zulfiqar Ali — Product Engineer, Version 29",
  description: "SaaS products, automated agents, websites and Shopify stores. Price your build on the page. One build at a time, shipped on the date agreed.",
  icons: { icon: "/favicon.svg" },
  openGraph: { title: "Zulfiqar Ali — Product Engineer", description: "Try the product before you buy it. One January 2027 slot.", images: ["/og.svg"] },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en" className={`${display.variable} ${sans.variable}`}><body>{children}</body></html>);
}
