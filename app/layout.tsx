import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://zulfiqar-ali-portfolio-theta.vercel.app"),
  title: "Zulfiqar Ali — Software Developer",
  description:
    "Zulfiqar Ali builds custom websites, SaaS products, Shopify stores and automated agents from Faisalabad, Pakistan. Open the workbench and try the work yourself.",
  openGraph: {
    title: "Zulfiqar Ali — Software Developer",
    description: "Websites, SaaS products, Shopify stores and automated agents. Try the working demos.",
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
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400&family=Instrument+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
