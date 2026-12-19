import type { Metadata } from "next";
import { Bebas_Neue, Karla } from "next/font/google";
import "./globals.css";
const display = Bebas_Neue({ subsets:["latin"], weight:["400"], variable:"--font-display", display:"swap" });
const sans = Karla({ subsets:["latin"], weight:["400","500","600","700","800"], variable:"--font-sans", display:"swap" });
export const metadata: Metadata = {
  title: "Zulfiqar Ali — Websites, SaaS, Agents and Shopify Stores, Version 40",
  description: "Full-stack product builder in Faisalabad, Pakistan. Websites, SaaS products, automated agents and Shopify stores, built to a fixed scope and shipped on the date agreed.",
  icons: { icon: "/favicon.svg" },
  openGraph: { title:"Zulfiqar Ali — Full-Stack Product Builder", description:"Websites, SaaS products, automated agents and Shopify stores.", images:["/og.svg"] },
};
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en" className={`${display.variable} ${sans.variable}`}><body>{children}</body></html>;
}
