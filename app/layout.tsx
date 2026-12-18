import type { Metadata, Viewport } from "next";
import { Inter_Tight, Caveat_Brush, Anton, Instrument_Serif } from "next/font/google";
import "./globals.css";
const sans = Inter_Tight({ subsets: ["latin"], weight: ["400","500","600","700","800","900"], variable: "--font-sans", display: "swap" });
const script = Caveat_Brush({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "swap" });
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal","italic"], variable: "--font-serif", display: "swap" });
const SITE = "https://zulfiqar-ali-portfolio-theta.vercel.app";
export const viewport: Viewport = { themeColor: "#0b2f20", colorScheme: "dark" };
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Zulfiqar Ali — Product Engineer, Version 22",
  description: "Product Engineer for SaaS Founders in Faisalabad, Pakistan. SaaS products, automated agents, websites and Shopify stores. One January 2027 slot. Audit $50, credited.",
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg" },
  openGraph: { type: "website", url: SITE, siteName: "Zulfiqar Ali", title: "Zulfiqar Ali — Version 22", description: "One build at a time. One January 2027 slot.", images: [{ url: "/hero.webp", width: 2048, height: 1360, alt: "Zulfiqar Ali in a green studio" }] },
  twitter: { card: "summary_large_image", title: "Zulfiqar Ali — Version 22", description: "SaaS, automated agents, websites and Shopify stores.", images: ["/hero.webp"] },
  robots: { index: true, follow: true },
};
const jsonLd = { "@context": "https://schema.org", "@type": "ProfessionalService", name: "Zulfiqar Ali", url: SITE, email: "contact.zulfi3402135@icloud.com", address: { "@type": "PostalAddress", addressLocality: "Faisalabad", addressCountry: "PK" }, priceRange: "$50-$750+" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${script.variable} ${anton.variable} ${serif.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
