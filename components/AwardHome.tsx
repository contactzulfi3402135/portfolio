"use client";
import { useEffect, useRef, useState } from "react";
import s from "./AwardHome.module.css";

const builds=[
 {n:"01",t:"Receptionist Agent",k:"Automated agent",w:"2 weeks",p:"from $250",c:"#ff4d00",d:"Answers, books, reminds. A front desk that never sleeps.",x:"Problem: missed calls become missed revenue. Decision: one booking flow, human handoff always visible. Deliverables: voice/chat agent, calendar sync, call log."},
 {n:"02",t:"SaaS Client Portal",k:"SaaS product",w:"4 weeks",p:"from $750",c:"#1c3f2e",d:"Clients, plans, invoices. One calm room for the whole business.",x:"Problem: spreadsheets pretending to be a product. Decision: dashboard first, billing second, nothing decorative. Deliverables: auth, plans, checkout simulation, CSV export."},
 {n:"03",t:"Shopify Storefront",k:"Shopify store",w:"2 weeks",p:"from $250",c:"#28348c",d:"A store that loads fast and asks for the sale plainly.",x:"Problem: pretty themes that bury the product. Decision: product first screen, filters that work, cart without friction. Deliverables: theme build, quick view, cart, checkout simulation."},
 {n:"04",t:"B2B SaaS Website",k:"Website",w:"2 weeks",p:"from $350",c:"#6b1f2a",d:"One argument, made well, for people who buy software.",x:"Problem: feature lists nobody reads. Decision: outcome headline, proof beside every claim. Deliverables: landing system, pricing, FAQ, analytics hooks."},
 {n:"05",t:"Support Agent",k:"Automated agent",w:"3 weeks",p:"from $250",c:"#8a5a00",d:"Answers from your documents. Cites its source. Knows when to stop.",x:"Problem: support queues full of repeat questions. Decision: grounded answers with citations, handoff on doubt. Deliverables: document ingestion, chat, eval set, handoff queue."},
 {n:"06",t:"Ops Dashboard",k:"SaaS product",w:"4 weeks",p:"from $750",c:"#111111",d:"Workflows, approvals, a live log. The business at a glance.",x:"Problem: operations scattered across tools. Decision: one screen, exceptions first. Deliverables: KPIs, workflow runs, approvals, integrations."},
];
const rates=[["Audit — credited toward your build","$50"],["Automated agent","from $250"],["Shopify store","from $250"],["Website","from $350"],["SaaS product","from $750"],["Monthly retainer","$250 / mo"]];

export default function AwardHome(){
 const [open,setOpen]=useState<number|null>(0);
 const [hover,setHover]=useState<number|null>(null);
 const [time,setTime]=useState("");
 const [copied,setCopied]=useState(false);
 const preview=useRef<HTMLDivElement>(null);
 const pos=useRef({x:0,y:0,tx:0,ty:0});
 useEffect(()=>{const f=()=>setTime(new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",second:"2-digit",timeZone:"Asia/Karachi"}).format(new Date()));f();const id=setInterval(f,1000);return()=>clearInterval(id)},[]);
 useEffect(()=>{let raf=0;const loop=()=>{pos.current.x+=(pos.current.tx-pos.current.x)*.12;pos.current.y+=(pos.current.ty-pos.current.y)*.12;if(preview.current)preview.current.style.transform=`translate(${pos.current.x+28}px,${pos.current.y-110}px) rotate(-2deg)`;raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);return()=>cancelAnimationFrame(raf)},[]);
 return <main className={s.page} onMouseMove={e=>{pos.current.tx=e.clientX;pos.current.ty=e.clientY}}>
  <header className={s.top}><span>Zulfiqar Ali</span><span>Faisalabad — {time} PKT</span><a href="mailto:contact.zulfi3402135@icloud.com">Start a build</a></header>

  <section className={s.hero}>
    <p className={s.slot}><i/> One slot — January 2027</p>
    <h1>ZULFIQAR<br/><span>ALI<em>.</em></span></h1>
    <div className={s.heroRow}>
      <p>I build SaaS products, automated agents, websites and Shopify stores for founders who need customers, not prototypes.</p>
      <p className={s.promise}>One build at a time.<br/>Shipped on the date agreed.</p>
    </div>
  </section>

  <section className={s.work}>
    <div className={s.label}><span>Selected builds</span><span>Concept builds, simulated data</span></div>
    {builds.map((b,i)=><article key={b.n} className={s.rowWrap}>
      <button className={s.row} aria-expanded={open===i} onClick={()=>setOpen(open===i?null:i)} onMouseEnter={()=>setHover(i)} onMouseLeave={()=>setHover(null)} onFocus={()=>setHover(i)} onBlur={()=>setHover(null)}>
        <span className={s.num}>{b.n}</span><span className={s.title}>{b.t}</span><span className={s.kind}>{b.k}</span><span className={s.price}>{b.p}</span>
      </button>
      {open===i&&<div className={s.detail}><div className={s.scene} style={{background:b.c}}><span>{b.n}</span><p>{b.d}</p></div><div><p>{b.x}</p><p className={s.meta}>{b.w} · {b.p} · Concept build, simulated data</p></div></div>}
    </article>)}
    {hover!==null&&<div ref={preview} className={s.preview} style={{background:builds[hover].c}} aria-hidden="true"><span>{builds[hover].n}</span><p>{builds[hover].d}</p></div>}
  </section>

  <section className={s.rates}>
    <div className={s.label}><span>Rates, in writing</span><span>Beginner rates, rising after first paid projects</span></div>
    {rates.map(r=><div key={r[0]} className={s.rate}><span>{r[0]}</span><strong>{r[1]}</strong></div>)}
  </section>

  <section className={s.process}>
    <p>Audit first. Scope in writing. Build in the open. Ship on the date agreed — or you hear why before the date, not after.</p>
  </section>

  <footer className={s.footer}>
    <p>January has one chair.</p>
    <a className={s.mail} href="mailto:contact.zulfi3402135@icloud.com?subject=January%20build%20slot">contact.zulfi3402135@icloud.com</a>
    <button className={s.copy} onClick={async()=>{await navigator.clipboard.writeText("contact.zulfi3402135@icloud.com");setCopied(true)}}>{copied?"Copied":"Copy email"}</button>
    <div className={s.foot}><span>© 2026 Zulfiqar Ali</span><span>Concept builds, simulated data</span></div>
  </footer>
 </main>
}
