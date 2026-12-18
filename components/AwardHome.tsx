"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./AwardHome.module.css";

const builds=[
 {name:"Booking Agent",kind:"Automated agent",price:"from $250",weeks:"1–3 weeks",role:"Design + build",tags:"Calls · Calendar · Reminders · Log",problem:"Bookings arrive by phone at hours nobody staffs.",call:"Answer, check the calendar, book the slot, send the reminder. Every step written to a log the owner can read."},
 {name:"Shopify Store",kind:"Shopify",price:"from $250",weeks:"1–3 weeks",role:"Design + build",tags:"Storefront · Checkout · Speed · Search",problem:"A store that looks fine and sells slowly.",call:"One clear path from product to paid order. Nothing on the page that does not help that path."},
 {name:"SaaS Portal",kind:"SaaS product",price:"from $750",weeks:"3–5 weeks",role:"Design + build",tags:"Dashboard · Plans · Invoices · Accounts",problem:"Customers need one place for their account, plan and invoices.",call:"One door, plain labels, no hunting through menus for a bill."},
 {name:"B2B Website",kind:"Website",price:"from $350",weeks:"1–2 weeks",role:"Design + build",tags:"Pages · Proof · Forms · Speed",problem:"A good product explained badly.",call:"One claim per page, proof next to the claim, one form at the end."},
 {name:"Support Agent",kind:"Automated agent",price:"from $250",weeks:"1–3 weeks",role:"Design + build",tags:"Documents · Answers · Citations · Handoff",problem:"The same questions, answered from the same documents, all day.",call:"Answers only from your documents, shows its source, hands over to a person when unsure."},
 {name:"Ops Dashboard",kind:"SaaS product",price:"from $750",weeks:"3–5 weeks",role:"Design + build",tags:"Queues · Approvals · Charts · Alerts",problem:"Work spread across chats, sheets and memory.",call:"One screen: what is waiting, who owns it, what is late."},
];
const services=[
 {name:"Automated agent",price:"from $250",weeks:"1–3 weeks",includes:"Call or chat flow · calendar or document hookup · log you can read · handoff to a person"},
 {name:"Shopify store",price:"from $250",weeks:"1–3 weeks",includes:"Storefront · product pages · checkout setup · speed pass"},
 {name:"Website",price:"from $350",weeks:"1–2 weeks",includes:"Pages · copy structure · forms · speed pass"},
 {name:"SaaS product",price:"from $750",weeks:"3–5 weeks",includes:"Accounts · dashboard · plans and invoices · admin view"},
];
const faqs=[
 ["Where are you, and when do we talk?","Faisalabad, Pakistan. PKT is UTC+5. That overlaps Europe through the working day and the US in its morning."],
 ["Which languages?","English and Urdu. Calls, messages and written updates in English."],
 ["Why are the prices low?","Founding rates while the first client list is built. The audit is $50 and comes off the build price if we go ahead."],
 ["What does the price cover?","Design, build, and fixes until the agreed date. Hosting and third-party fees stay in your name and are paid by you."],
 ["Are the builds on this desk real clients?","No. They are concept builds with simulated data, marked as such. No client names, earnings or reviews are claimed."],
 ["How does the January slot work?","One build at a time. We agree the scope and the ship date in writing first. No payment on this page."],
];
const base:Record<string,number>={Agent:250,Shopify:250,Website:350,SaaS:750};

export default function AwardHome(){
 const root=useRef<HTMLDivElement>(null);
 const [sel,setSel]=useState(0);
 const [type,setType]=useState("Agent");
 const [rush,setRush]=useState(false);
 const [retainer,setRetainer]=useState(false);
 const [faq,setFaq]=useState(0);
 const [copied,setCopied]=useState(false);
 const [clock,setClock]=useState("");
 const [prog,setProg]=useState(0);
 useEffect(()=>{const f=()=>setClock(new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",second:"2-digit",timeZone:"Asia/Karachi"}).format(new Date()));f();const id=setInterval(f,1000);return()=>clearInterval(id)},[]);
 useEffect(()=>{
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobile=window.matchMedia("(max-width: 860px)").matches;
  if(reduced||mobile) return;
  gsap.registerPlugin(ScrollTrigger);
  const ctx=gsap.context(()=>{
   const track=root.current?.querySelector(`.${styles.track}`) as HTMLElement;
   if(!track) return;
   const amt=()=>track.scrollWidth-window.innerWidth;
   gsap.to(track,{x:()=>-amt(),ease:"none",scrollTrigger:{trigger:root.current,start:"top top",end:()=>`+=${amt()}`,pin:true,scrub:1,invalidateOnRefresh:true,onUpdate:s=>setProg(s.progress)}});
   gsap.from(`.${styles.paper}`,{y:60,rotation:-2,opacity:0,duration:.9,stagger:.15,ease:"power3.out"});
   gsap.from(`.${styles.sticky}`,{scale:0,rotation:20,duration:.7,stagger:.12,delay:.4,ease:"back.out(2)"});
  },root);
  return()=>ctx.revert();
 },[]);
 const est=useMemo(()=>{let lo=base[type];let hi=Math.round(lo*1.6);if(rush){lo=Math.round(lo*1.4);hi=Math.round(hi*1.4)}return[lo,hi]},[type,rush]);
 const mail=`mailto:contact.zulfi3402135@icloud.com?subject=${encodeURIComponent("January slot — "+type)}&body=${encodeURIComponent(`Build type: ${type}\nEstimate seen: $${est[0]}–$${est[1]}${retainer?" plus $250/mo retainer":""}\nRush: ${rush?"yes":"no"}\n\nMy product in two lines:\n`)}`;
 const copy=async()=>{try{await navigator.clipboard.writeText("contact.zulfi3402135@icloud.com");setCopied(true);setTimeout(()=>setCopied(false),2000)}catch{}};
 const b=builds[sel];
 return(
 <div ref={root} className={styles.desk}>
  <a className={styles.skip} href="#work">Skip to work</a>
  <header className={styles.top}>
   <span><b>Zulfiqar Ali</b> · Product Engineer for SaaS Founders</span>
   <span className={styles.topMid}>Version 25 · Faisalabad, PK · {clock} PKT</span>
   <span className={styles.lamp}><i/> One slot — January 2027</span>
   <a className={styles.claim} href="#rates">Claim the slot</a>
  </header>

  <div className={styles.track}>
   {/* STATION 1 — the sheet of paper */}
   <section className={`${styles.station} ${styles.s1}`}>
    <div className={`${styles.paper} ${styles.sheet}`}>
     <p className={styles.hand}>start here ↓ read the desk left to right</p>
     <h1>I build the product.<br/>You talk to<br/>the builder.</h1>
     <p className={styles.lede}>SaaS products, automated agents, websites and Shopify stores. One build at a time, shipped on the date agreed.</p>
     <div className={styles.rowBtns}><a className={styles.btnRed} href="#rates">Claim the January slot</a><a className={styles.btnLine} href="#work">See the builds</a></div>
     <p className={styles.small}>Audit $50, credited against the build. Reply within one working day.</p>
    </div>
    <figure className={styles.polaroid}><img src="/cut.webp" alt="Zulfiqar Ali"/><figcaption className={styles.hand}>Zulfiqar — Faisalabad</figcaption></figure>
    <div className={`${styles.sticky} ${styles.st1}`}>one slot<br/>Jan 2027</div>
    <div className={`${styles.sticky} ${styles.st2}`}>audit $50<br/>credited</div>
    <span className={styles.pen} aria-hidden="true"/>
    <span className={styles.coffee} aria-hidden="true"/>
   </section>

   {/* STATION 2 — profile card */}
   <section className={`${styles.station} ${styles.s2}`} aria-label="Profile">
    <div className={`${styles.paper} ${styles.card}`}>
     <h2>One builder.<br/>No handoffs.</h2>
     <p>You deal with the person who designs and builds it. No account manager, no relay, no waiting on a team in another timezone to wake up.</p>
     <dl className={styles.profile}>
      <div><dt>Headline</dt><dd>Product Engineer for SaaS Founders</dd></div>
      <div><dt>Location</dt><dd>Faisalabad, Pakistan</dd></div>
      <div><dt>Timezone</dt><dd>PKT UTC+5 · {clock}</dd></div>
      <div><dt>Overlap</dt><dd>Europe all day · US morning</dd></div>
      <div><dt>Languages</dt><dd>English · Urdu</dd></div>
      <div><dt>Rate</dt><dd>From $250 · audit $50 credited</dd></div>
      <div><dt>Availability</dt><dd>One slot, January 2027</dd></div>
      <div><dt>Response</dt><dd>Within one working day</dd></div>
     </dl>
     <p className={styles.tools}>Next.js · TypeScript · React · Shopify · GSAP motion · automated agents · SaaS dashboards · checkout, booking and support flows</p>
    </div>
    <div className={`${styles.sticky} ${styles.st3}`}>talk to me,<br/>not a team</div>
   </section>

   {/* STATION 3 — laptop / work */}
   <section className={`${styles.station} ${styles.s3}`} id="work">
    <div className={styles.laptop}>
     <div className={styles.screen}>
      <p className={styles.screenTop}><span>concept build · simulated data</span><span>0{sel+1} / 06</span></p>
      <h2>{b.name}</h2>
      <p className={styles.kind}>{b.kind} · {b.price} · {b.weeks}</p>
      <p><b>The problem.</b> {b.problem}</p>
      <p><b>The call.</b> {b.call}</p>
      <p className={styles.meta}>Role: {b.role}<br/>{b.tags}</p>
      <div className={styles.rowBtns}>
       <button className={styles.btnLine} onClick={()=>setSel((sel+5)%6)}>← Previous build</button>
       <button className={styles.btnRed} onClick={()=>setSel((sel+1)%6)}>Next build →</button>
      </div>
     </div>
     <div className={styles.keys} aria-hidden="true">{Array.from({length:48}).map((_,i)=><i key={i}/>)}</div>
    </div>
    <nav className={styles.tabs} aria-label="Builds">
     {builds.map((x,i)=><button key={x.name} aria-pressed={sel===i} className={sel===i?styles.tabOn:""} onClick={()=>setSel(i)}>0{i+1} {x.name}</button>)}
    </nav>
   </section>

   {/* STATION 4 — notebook / services + process */}
   <section className={`${styles.station} ${styles.s4}`}>
    <div className={`${styles.paper} ${styles.notebook}`}>
     <h2>Services</h2>
     {services.map(s=>(
      <article key={s.name} className={styles.svc}>
       <div><h3>{s.name}</h3><p>{s.includes}</p></div>
       <div className={styles.svcMeta}><b>{s.price}</b><span>{s.weeks}</span><a href="#rates">Claim →</a></div>
      </article>))}
     <h2 className={styles.procH}>How a build runs</h2>
     <ol className={styles.proc}>
      <li><b>1. Audit.</b> $50, credited. Scope, price and ship date in writing.</li>
      <li><b>2. First screen.</b> You see the real thing early, not a slide about it.</li>
      <li><b>3. Build.</b> Short updates, working links, no silence.</li>
      <li><b>4. Ship.</b> On the date agreed, with fixes until it holds.</li>
     </ol>
    </div>
    <span className={styles.rulerMark} aria-hidden="true"/>
   </section>

   {/* STATION 5 — invoice / rates */}
   <section className={`${styles.station} ${styles.s5}`} id="rates">
    <div className={`${styles.paper} ${styles.invoice}`}>
     <p className={styles.hand}>founding rates — first client list</p>
     <h2>Rates</h2>
     <ul className={styles.rateList}>
      <li><span>Audit, credited</span><b>$50</b></li>
      <li><span>Automated agent</span><b>from $250</b></li>
      <li><span>Shopify store</span><b>from $250</b></li>
      <li><span>Website</span><b>from $350</b></li>
      <li><span>SaaS product</span><b>from $750</b></li>
      <li><span>Retainer</span><b>$250/mo</b></li>
     </ul>
     <div className={styles.est}>
      <p><b>Estimate your build</b></p>
      <div className={styles.chips}>{Object.keys(base).map(t=><button key={t} aria-pressed={type===t} className={type===t?styles.chipOn:""} onClick={()=>setType(t)}>{t}</button>)}</div>
      <label><input type="checkbox" checked={rush} onChange={e=>setRush(e.target.checked)}/> Rush (+40%)</label>
      <label><input type="checkbox" checked={retainer} onChange={e=>setRetainer(e.target.checked)}/> Add retainer $250/mo</label>
      <p className={styles.estNum} aria-live="polite">${est[0]}–${est[1]}{retainer?" + $250/mo":""}</p>
      <a className={styles.btnRed} href={mail}>Email this estimate</a>
      <p className={styles.small}>No payment on this page. Audit first, date agreed in writing.</p>
     </div>
    </div>
    <div className={`${styles.sticky} ${styles.st4}`}>no payment<br/>here</div>
   </section>

   {/* STATION 6 — phone / questions + contact */}
   <section className={`${styles.station} ${styles.s6}`}>
    <div className={styles.phone}>
     <p className={styles.phoneTop}>Questions · {clock} PKT</p>
     {faqs.map(([q,a],i)=>(
      <div key={q} className={styles.faq}>
       <button aria-expanded={faq===i} onClick={()=>setFaq(faq===i?-1:i)}>{q}<span>{faq===i?"−":"+"}</span></button>
       {faq===i&&<p>{a}</p>}
      </div>))}
    </div>
    <div className={`${styles.paper} ${styles.contactCard}`}>
     <h2>Write to me.</h2>
     <p>contact.zulfi3402135@icloud.com</p>
     <div className={styles.rowBtns}>
      <button className={styles.btnRed} onClick={copy}>{copied?"Copied":"Copy email"}</button>
      <a className={styles.btnLine} href={mail}>Discuss a project</a>
     </div>
     <p className={styles.small}>Faisalabad, Pakistan · PKT UTC+5 · English · Urdu<br/>One slot, January 2027 · reply within one working day</p>
     <p className={styles.hand}>— Zulfiqar Ali, Version 25</p>
     <p className={styles.small}>Concept builds on this desk use simulated data.</p>
    </div>
   </section>
  </div>

  <footer className={styles.ruler} aria-hidden="true">
   <div className={styles.rulerFill} style={{width:`${Math.round(prog*100)}%`}}/>
   <span>sheet</span><span>profile</span><span>laptop</span><span>notebook</span><span>invoice</span><span>phone</span>
  </footer>
 </div>);
}
