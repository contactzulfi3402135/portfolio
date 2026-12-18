import type { Metadata } from "next";
import { Schibsted_Grotesk, Permanent_Marker } from "next/font/google";
import "./globals.css";
const sans = Schibsted_Grotesk({ subsets:["latin"], weight:["400","500","700","900"], variable:"--font-sans", display:"swap" });
const hand = Permanent_Marker({ subsets:["latin"], weight:["400"], variable:"--font-hand", display:"swap" });
export const metadata: Metadata = { title:"Zulfiqar Ali — Product Engineer, Version 25", description:"SaaS products, automated agents, websites and Shopify stores. One build at a time, shipped on the date agreed." };
export default function RootLayout({children}:{children:React.ReactNode}){return(<html lang="en" className={`${sans.variable} ${hand.variable}`}><body>{children}</body></html>)}
