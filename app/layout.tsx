import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://zulfiqar-ali-portfolio-theta.vercel.app"),
  title: "Zulfiqar Ali — Software Developer",
  description:
    "Zulfiqar Ali builds custom websites, SaaS products, Shopify stores and automated agents from Faisalabad, Pakistan. I build your product, then I try to break it.",
  openGraph: {
    title: "Zulfiqar Ali — Software Developer",
    description: "Websites, SaaS products, Shopify stores and automated agents. Built, then attacked.",
    images: ["/og.svg"],
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo+Black&family=Bebas+Neue&family=Caveat:wght@600&family=IBM+Plex+Mono:wght@400;600&family=Libre+Baskerville:ital@0;1&family=Oswald:wght@500;700&family=Playfair+Display:ital,wght@0,700;1,600&family=Sora:wght@400;700;800&family=Space+Grotesk:wght@400;700&family=Fraunces:ital,opsz,wght@0,9..144,600;1,9..144,400&family=Instrument+Sans:wght@400;600;700&family=JetBrains+Mono:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
