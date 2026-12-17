import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
const archivo = Archivo({ subsets: ["latin"], weight: ["400","500","600","800","900"] });
export const metadata: Metadata = { title: "Zulfiqar Ali — One build at a time", description: "SaaS products, automated agents, websites and Shopify stores. One build slot at a time, shipped on the date agreed.", icons: { icon: "/favicon.svg" } };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className={archivo.className}>{children}</body></html>;
}
