import type { Metadata } from "next";
import { Gabarito, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const sans = Gabarito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-sans",
  display: "swap",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zulfiqar Ali — Product Engineer, Version 30",
  description:
    "SaaS products, automated agents, websites and Shopify stores. One build slot in January 2027, shipped on the date agreed.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Zulfiqar Ali — Product Engineer",
    description: "One slot. One product. One date, kept. January 2027.",
    images: ["/og.svg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
