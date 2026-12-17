import type { Metadata, Viewport } from "next";
import { Anton, Oswald, Barlow, Instrument_Serif } from "next/font/google";
import "./globals.css";
const anton=Anton({subsets:["latin"],weight:"400",variable:"--font-display",display:"swap"});
const oswald=Oswald({subsets:["latin"],weight:["400","500","600"],variable:"--font-cond",display:"swap"});
const barlow=Barlow({subsets:["latin"],weight:["400","500","600"],variable:"--font-body",display:"swap"});
const serif=Instrument_Serif({subsets:["latin"],weight:"400",style:["italic"],variable:"--font-serif",display:"swap"});
const SITE="https://zulfiqar-ali-portfolio-theta.vercel.app";
export const viewport:Viewport={themeColor:"#0B2E2A",colorScheme:"dark"};
export const metadata:Metadata={metadataBase:new URL(SITE),title:"Zulfiqar Ali — One slot. One ship date.",description:"SaaS products, automated agents, websites and Shopify stores. One build slot at a time, shipped on the date agreed. Audit $50, credited.",alternates:{canonical:"/"},icons:{icon:"/favicon.svg"},openGraph:{type:"website",url:SITE,siteName:"Zulfiqar Ali",title:"Zulfiqar Ali — One slot. One ship date.",description:"One January 2027 slot. Audit $50, credited toward your build.",images:[{url:"/og.svg",width:1200,height:630,alt:"Zulfiqar Ali"}]},twitter:{card:"summary_large_image",title:"Zulfiqar Ali — One slot. One ship date.",description:"SaaS, automated agents, websites and Shopify stores.",images:["/og.svg"]},robots:{index:true,follow:true}};
const jsonLd={"@context":"https://schema.org","@type":"ProfessionalService",name:"Zulfiqar Ali",url:SITE,email:"contact.zulfi3402135@icloud.com",address:{"@type":"PostalAddress",addressLocality:"Faisalabad",addressCountry:"PK"},priceRange:"$50–$750+"};
export default function RootLayout({children}:{children:React.ReactNode}){return(<html lang="en"><body className={`${anton.variable} ${oswald.variable} ${barlow.variable} ${serif.variable}`}><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}}/>{children}</body></html>)}
