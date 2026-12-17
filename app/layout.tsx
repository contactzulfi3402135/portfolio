import type { Metadata } from "next";
import { Marcellus, Jost } from "next/font/google";
import "./globals.css";

const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jost = Jost({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zulfiqar Ali — One commission at a time",
  description:
    "Product engineer in Faisalabad. SaaS products, automated agents, Shopify stores and websites, built one commission at a time and shipped on the date agreed. Beginner rates from $50.",
  metadataBase: new URL("https://portfolio-iota-eosin-mtc60ynxo3.vercel.app"),
  openGraph: {
    title: "Zulfiqar Ali — One commission at a time",
    description:
      "One build slot. One ship date agreed before work starts. Beginner rates, in writing.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${marcellus.variable} ${jost.variable}`}>
      <body>{children}</body>
    </html>
  );
}
