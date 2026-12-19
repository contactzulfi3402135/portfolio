import type { Metadata } from "next";
import { Italiana, Jost } from "next/font/google";
import "./globals.css";
const display = Italiana({ subsets:["latin"], weight:["400"], variable:"--font-display", display:"swap" });
const sans = Jost({ subsets:["latin"], weight:["300","400","500","600"], variable:"--font-sans", display:"swap" });
export const metadata: Metadata = { title:"Zulfiqar Ali — Product Engineer, Version 28", description:"SaaS products, automated agents, websites and Shopify stores. One build at a time, shipped on the date agreed.", icons:{ icon:"/favicon.svg" } };
export default function RootLayout({children}:{children:React.ReactNode}){return(<html lang="en" className={`${display.variable} ${sans.variable}`}><body>{children}</body></html>)}
