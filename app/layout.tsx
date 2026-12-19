import type { Metadata } from "next";
import { Staatliches, Manrope } from "next/font/google";
import "./globals.css";

const display = Staatliches({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
  display: "swap",
});
const sans = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zulfiqar Ali — Product Engineer, Version 31",
  description:
    "SaaS products, automated agents, websites and Shopify stores. One build slot in January 2027, shipped on the date agreed.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Zulfiqar Ali — Product Engineer",
    description: "Two inks. One builder. One date, kept. January 2027.",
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
