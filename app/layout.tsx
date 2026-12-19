import type { Metadata } from "next";
import { Anybody, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
const display = Anybody({ subsets:["latin"], weight:["400","600","800","900"], variable:"--font-display", display:"swap" });
const sans = Hanken_Grotesk({ subsets:["latin"], weight:["400","500","700"], variable:"--font-sans", display:"swap" });
export const metadata: Metadata = { title:"Zulfiqar Ali — Product Engineer, Version 26", description:"SaaS products, automated agents, websites and Shopify stores. One build at a time, shipped on the date agreed." };
export default function RootLayout({children}:{children:React.ReactNode}){return(<html lang="en" className={`${display.variable} ${sans.variable}`}><body>{children}</body></html>)}
