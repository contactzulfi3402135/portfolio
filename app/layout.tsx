import type { Metadata } from "next";
import { Unbounded, Onest } from "next/font/google";
import "./globals.css";

const display = Unbounded({ subsets: ["latin"], weight: ["400", "600", "800"], variable: "--font-display", display: "swap" });
const body = Onest({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  title: "Zulfiqar Ali — Product Engineer, Version 23",
  description: "SaaS products, automated agents, websites and Shopify stores. One build at a time, shipped on the date agreed.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
