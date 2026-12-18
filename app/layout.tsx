import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans } from "next/font/google";
import "./globals.css";
const display = Fraunces({ subsets: ["latin"], weight: ["300","400","500","600","900"], style: ["normal","italic"], variable: "--font-display", display: "swap" });
const sans = Instrument_Sans({ subsets: ["latin"], weight: ["400","500","600","700"], variable: "--font-body", display: "swap" });
const SITE = "https://zulfiqar-ali-portfolio-theta.vercel.app";
export const viewport: Viewport = { themeColor: "#F6F1E7", colorScheme: "light" };
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Zulfiqar Ali — Version 19",
  description: "Product Engineer for SaaS Founders in Faisalabad, Pakistan. SaaS products, automated agents, websites and Shopify stores. One January 2027 slot. Audit $50, credited.",
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg" },
  openGraph: { type: "website", url: SITE, siteName: "Zulfiqar Ali", title: "Zulfiqar Ali — Version 19", description: "One build at a time. One January 2027 slot.", images: [{ url: "/og.svg", width: 1200, height: 630, alt: "Zulfiqar Ali, Version 19" }] },
  twitter: { card: "summary_large_image", title: "Zulfiqar Ali — Version 19", description: "SaaS, automated agents, websites and Shopify stores.", images: ["/og.svg"] },
  robots: { index: true, follow: true },
};
const jsonLd = { "@context": "https://schema.org", "@type": "ProfessionalService", name: "Zulfiqar Ali", url: SITE, email: "contact.zulfi3402135@icloud.com", address: { "@type": "PostalAddress", addressLocality: "Faisalabad", addressCountry: "PK" }, priceRange: "$50-$750+" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
