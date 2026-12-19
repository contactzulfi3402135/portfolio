import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
const sans = Archivo({ subsets:["latin"], weight:["400","500","600","700","800","900"], variable:"--font-sans", display:"swap" });
const mono = IBM_Plex_Mono({ subsets:["latin"], weight:["400","500"], variable:"--font-mono", display:"swap" });
export const metadata: Metadata = {
  title: "Zulfiqar Ali \u2014 Websites, SaaS, Agents and Shopify Stores, Version 36",
  description: "Full-stack product builder in Faisalabad, Pakistan. Websites, SaaS products, automated agents and Shopify stores, built to a fixed scope and shipped on the date agreed.",
  icons: { icon: "/favicon.svg" },
  openGraph: { title:"Zulfiqar Ali \u2014 Full-Stack Product Builder", description:"Websites, SaaS products, automated agents and Shopify stores.", images:["/og.svg"] },
};
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en" className={`${sans.variable} ${mono.variable}`}><body>{children}</body></html>;
}
