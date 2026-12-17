import type { Metadata, Viewport } from "next";
import { Archivo, Instrument_Serif } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"], variable: "--font-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

const SITE = "https://zulfiqar-ali-portfolio-theta.vercel.app";
export const viewport: Viewport = { themeColor: "#f3f0e8", colorScheme: "light" };
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Zulfiqar Ali — One build at a time",
  description: "SaaS products, automated agents, websites and Shopify stores for founders who need customers, not prototypes. One build slot at a time, shipped on the date agreed. Audit $50, credited.",
  keywords: ["SaaS developer", "automated agents", "Shopify developer", "website developer", "product engineer", "Faisalabad"],
  authors: [{ name: "Zulfiqar Ali" }],
  creator: "Zulfiqar Ali",
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg" },
  openGraph: {
    type: "website", url: SITE, siteName: "Zulfiqar Ali",
    title: "Zulfiqar Ali — One build at a time",
    description: "One build slot at a time. Shipped on the date agreed. Audit $50, credited toward your build.",
    images: [{ url: "/og.svg", width: 1200, height: 630, alt: "Zulfiqar Ali — one build, finished properly" }],
  },
  twitter: { card: "summary_large_image", title: "Zulfiqar Ali — One build at a time", description: "SaaS, automated agents, websites and Shopify stores. One slot, January 2027.", images: ["/og.svg"] },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Zulfiqar Ali",
  url: SITE,
  email: "contact.zulfi3402135@icloud.com",
  address: { "@type": "PostalAddress", addressLocality: "Faisalabad", addressCountry: "PK" },
  priceRange: "$50–$750+",
  makesOffer: [
    { "@type": "Offer", name: "Audit, credited toward build", price: "50", priceCurrency: "USD" },
    { "@type": "Offer", name: "Automated agent", price: "250", priceCurrency: "USD" },
    { "@type": "Offer", name: "Shopify store", price: "250", priceCurrency: "USD" },
    { "@type": "Offer", name: "Website", price: "350", priceCurrency: "USD" },
    { "@type": "Offer", name: "SaaS product", price: "750", priceCurrency: "USD" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${archivo.variable} ${serif.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
