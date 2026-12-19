import type { Metadata } from "next";
import { Newsreader, Libre_Franklin } from "next/font/google";
import "./globals.css";
const serif = Newsreader({ subsets:["latin"], weight:["400","500","600"], style:["normal","italic"], variable:"--font-serif", display:"swap" });
const sans = Libre_Franklin({ subsets:["latin"], weight:["400","500","600","700","800"], variable:"--font-sans", display:"swap" });
export const metadata: Metadata = {
  title: "Zulfiqar Ali — Websites, SaaS, Agents and Shopify Stores, Version 39",
  description: "Full-stack product builder in Faisalabad, Pakistan. Websites, SaaS products, automated agents and Shopify stores, built to a fixed scope and shipped on the date agreed.",
  icons: { icon: "/favicon.svg" },
  openGraph: { title:"Zulfiqar Ali — Full-Stack Product Builder", description:"Websites, SaaS products, automated agents and Shopify stores.", images:["/og.svg"] },
};
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang="en" className={`${serif.variable} ${sans.variable}`}><body>{children}</body></html>;
}
