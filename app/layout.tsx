import type { Metadata } from "next";
import { Chakra_Petch, Figtree } from "next/font/google";
import "./globals.css";
const display = Chakra_Petch({ subsets:["latin"], weight:["500","600","700"], variable:"--font-display", display:"swap" });
const sans = Figtree({ subsets:["latin"], weight:["400","500","600","700"], variable:"--font-sans", display:"swap" });
export const metadata: Metadata = { title:"Zulfiqar Ali — Product Engineer, Version 27", description:"SaaS products, automated agents, websites and Shopify stores. One build at a time, shipped on the date agreed.", icons:{ icon:"/favicon.svg" } };
export default function RootLayout({children}:{children:React.ReactNode}){return(<html lang="en" className={`${display.variable} ${sans.variable}`}><body>{children}</body></html>)}
