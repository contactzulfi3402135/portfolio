import type { Metadata, Viewport } from "next";
import { Spectral, Public_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
const spectral = Spectral({ subsets: ["latin"], weight: ["300", "400", "500", "600"], style: ["normal", "italic"], variable: "--font-display", display: "swap" });
const sans = Public_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-mono", display: "swap" });
const SITE = "https://zulfiqar-ali-portfolio-theta.vercel.app";
export const viewport: Viewport = { themeColor: "#17245E", colorScheme: "dark" };
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Zulfiqar Ali — drawn first, then built",
  description: "Product Engineer for SaaS Founders. SaaS products, automated agents, websites and Shopify stores, specified before they are built. One January 2027 slot. Audit $50, credited.",
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg" },
  openGraph: { type: "website", url: SITE, siteName: "Zulfiqar Ali", title: "Zulfiqar Ali — drawn first, then built", description: "One January 2027 build slot. Audit $50, credited toward your build.", images: [{ url: "/og.svg", width: 1200, height: 630, alt: "Zulfiqar Ali — drawing sheet ZA-2027-01" }] },
  twitter: { card: "summary_large_image", title: "Zulfiqar Ali — drawn first, then built", description: "SaaS, automated agents, websites and Shopify stores.", images: ["/og.svg"] },
  robots: { index: true, follow: true },
};
const jsonLd = { "@context": "https://schema.org", "@type": "ProfessionalService", name: "Zulfiqar Ali", url: SITE, email: "contact.zulfi3402135@icloud.com", address: { "@type": "PostalAddress", addressLocality: "Faisalabad", addressCountry: "PK" }, priceRange: "$50–$750+" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${spectral.variable} ${sans.variable} ${mono.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
