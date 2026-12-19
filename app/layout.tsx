import type { Metadata } from "next";
import { Sora, Source_Sans_3, JetBrains_Mono } from "next/font/google";
import "./globals.css";
const display = Sora({ subsets:["latin"], weight:["500","600","700","800"], variable:"--font-display", display:"swap" });
const sans = Source_Sans_3({ subsets:["latin"], weight:["400","600","700"], variable:"--font-sans", display:"swap" });
const mono = JetBrains_Mono({ subsets:["latin"], weight:["400","600"], variable:"--font-mono", display:"swap" });
export const metadata: Metadata = {
  title: "Zulfiqar Ali — Web Developer, Websites, SaaS, Agents and Shopify Stores, Version 41",
  description: "Full-stack product builder in Faisalabad, Pakistan. Websites, SaaS products, automated agents and Shopify stores, built to a fixed scope and shipped on the date agreed.",
  icons: { icon: "/favicon.svg" },
  openGraph: { title:"Zulfiqar Ali — Full-Stack Product Builder", description:"Websites, SaaS products, automated agents and Shopify stores.", images:["/og.svg"] },
};
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}><body>{children}</body></html>;
}
