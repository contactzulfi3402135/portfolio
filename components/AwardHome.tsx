"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import s from "./AwardHome.module.css";

const EMAIL = "contact.zulfi3402135@icloud.com";
const builds = [
 {title:"Booking Agent",kind:"Automated agent",price:"from $250",weeks:"1–3 weeks",tone:"#c9b8ff",problem:"Calls arrive after hours. The diary stays empty.",call:"An agent answers, checks the diary, books the slot, sends the reminder. Staff see one clean list in the morning.",tags:["Voice","Diary","Reminders","Handoff"]},
 {title:"Shopify Store",kind:"Shopify",price:"from $250",weeks:"1–3 weeks",tone:"#b8d8c9",problem:"Good product, slow store, checkout leaks buyers.",call:"Fast pages, plain product writing, one clear path to payment. Nothing on the page that does not help the sale.",tags:["Storefront","Checkout","Speed","Email"]},
 {title:"SaaS Portal",kind:"SaaS product",price:"from $750",weeks:"3–5 weeks",tone:"#f2c94c",problem:"Founders need paying users, not a demo that dies in a meeting.",call:"Accounts, plans, payment, invoices, an admin view. The smallest product that can charge money on day one.",tags:["Accounts","Billing","Admin","Analytics"]},
 {title:"Founder Website",kind:"Website",price:"from $350",weeks:"1–2 weeks",tone:"#e8b4a0",problem:"One claim, buried under ten sections nobody reads.",call:"The claim first, proof next to it, price in plain sight, one button. Built to load fast on a cheap phone.",tags:["Copy","Design","Build","SEO basics"]},
 {title:"Support Agent",kind:"Automated agent",price:"from $250",weeks:"1–3 weeks",tone:"#a8c4e0",problem:"The same twenty questions eat the support day.",call:"Answers drawn from your own documents, with the source shown. Anything unsure goes to a person, with context attached.",tags:["Documents","Citations","Handoff","Reports"]},
 {title:"Ops Dashboard",kind:"SaaS product",price:"from $750",weeks:"3–5 weeks",tone:"#d8d3c3",problem:"Work hides in chats, sheets and memory.",call:"One screen for queues, approvals and the live log. The owner sees the state of the business in ten seconds.",tags:["Queues","Approvals","Live log","Roles"]},
];
const services = [
 {name:"Automated agent",price:"from $250",weeks:"1–3 weeks",includes:"Call or chat flow, diary or document link, handoff to a person, test calls before launch"},
 {name:"Shopify store",price:"from $250",weeks:"1–3 weeks",includes:"Theme build, product pages, checkout setup, speed pass, launch check"},
 {name:"Website",price:"from $350",weeks:"1–2 weeks",includes:"Copy structure, design, build, contact path, basic search setup"},
 {name:"SaaS product",price:"from $750",weeks:"3–5 weeks",includes:"Accounts, plans and payment, admin view, launch on your domain"},
];
const steps = [
 ["Audit","$50, credited toward the build. I read the current setup and write what to fix first, in plain words."],
 ["Agree","Fixed scope, fixed price, ship date in writing. One build in the slot, nothing queued behind it."],
 ["Build","You see working pages each week, not a reveal at the end. Changes stay inside the agreed scope."],
 ["Ship","Launch, checks on real phones, handover notes. Retainer from $250/mo if you want me on call after."],
];
const faqs = [
 ["Why are the prices low?","I am building a client list. Founding rates stay fixed for the scope we agree, and the $50 audit is credited toward the build."],
 ["Are these real client projects?","The six builds are concept builds with simulated data. They show how I work. I do not invent clients, reviews or earnings."],
 ["What time zone do you work in?","Faisalabad, Pakistan, PKT UTC+5. That overlaps Europe in the day and US mornings. Replies within one working day."],
 ["What does the price include?","Design and build for the agreed scope, launch checks, and handover notes. Hosting and third-party fees stay in your name."],
 ["How does the January slot work?","One build at a time. We agree scope, price and ship date in writing first. No payment on this page."],
];
const profile: [string,string][] = [
 ["Headline","Product Engineer for SaaS Founders"],["Based in","Faisalabad, Pakistan"],["Time zone","PKT, UTC+5"],["Overlap","Europe day, US morning"],
 ["Languages","English, Urdu"],["Rate","Audit $50 credited, builds from $250"],["Availability","One slot, January 2027"],["Response","Within one working day"],
];

export default function AwardHome(){
 const root = useRef<HTMLDivElement>(null);
 const [open,setOpen] = useState(0);
 const [faq,setFaq] = useState(-1);
 const [clock,setClock] = useState("");
 const [copied,setCopied] = useState(false);
 const [type,setType] = useState(0); const [rush,setRush] = useState(false); const [ret,setRet] = useState(false);
 const base = [250,250,350,750][type];
 const low = Math.round(base*(rush?1.4:1)); const high = Math.round(low*1.6);
 useEffect(()=>{ const f=()=>setClock(new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",second:"2-digit",timeZone:"Asia/Karachi"}).format(new Date())); f(); const id=setInterval(f,1000); return ()=>clearInterval(id); },[]);
 useEffect(()=>{
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduced) return;
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ lerp:0.09 });
  lenis.on("scroll", ScrollTrigger.update);
  const tick = (t:number)=>lenis.raf(t*1000);
  gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
  const ctx = gsap.context(()=>{
    gsap.from(`.${s.heroLine} span`,{yPercent:115,rotate:4,duration:1.1,stagger:0.12,ease:"power4.out",delay:0.15});
    gsap.from(`.${s.plate}`,{clipPath:"inset(100% 0 0 0)",duration:1.3,ease:"power4.inOut",delay:0.3});
    gsap.from(`.${s.fade}`,{opacity:0,y:24,duration:0.9,stagger:0.1,ease:"power3.out",delay:0.7});
    // signature: display type stretches as the page moves
    gsap.to(`.${s.stretch}`,{fontVariationSettings:'"wdth" 150',letterSpacing:"-0.01em",ease:"none",
      scrollTrigger:{trigger:`.${s.hero}`,start:"top top",end:"bottom top",scrub:0.6}});
    gsap.to(`.${s.plateImg}`,{yPercent:10,ease:"none",scrollTrigger:{trigger:`.${s.hero}`,start:"top top",end:"bottom top",scrub:0.6}});
    gsap.utils.toArray<HTMLElement>(`.${s.reveal}`).forEach(el=>{
      gsap.from(el,{opacity:0,y:56,duration:1,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 86%"}});
    });
    gsap.utils.toArray<HTMLElement>(`.${s.workPlate}`).forEach(el=>{
      gsap.fromTo(el,{clipPath:"inset(12% 6% 12% 6%)"},{clipPath:"inset(0% 0% 0% 0%)",ease:"none",
        scrollTrigger:{trigger:el,start:"top 92%",end:"top 38%",scrub:0.5}});
      const inner = el.querySelector(`.${s.plateInner}`);
      if(inner) gsap.fromTo(inner,{yPercent:-6},{yPercent:6,ease:"none",scrollTrigger:{trigger:el,start:"top bottom",end:"bottom top",scrub:0.5}});
    });
    // manifesto words light up on scrub
    gsap.fromTo(`.${s.word}`,{opacity:0.14},{opacity:1,stagger:0.06,ease:"none",
      scrollTrigger:{trigger:`.${s.manifesto}`,start:"top 78%",end:"bottom 45%",scrub:0.4}});
    // velocity marquee
    const track = document.querySelector(`.${s.marqueeTrack}`) as HTMLElement|null;
    if(track){
      const loop = gsap.to(track,{xPercent:-50,repeat:-1,duration:22,ease:"none"});
      ScrollTrigger.create({onUpdate:self=>{ const v=Math.min(Math.abs(self.getVelocity())/900,4); gsap.to(loop,{timeScale:1+v,duration:0.3}); gsap.to(track,{skewX:gsap.utils.clamp(-6,6,self.getVelocity()/-350),duration:0.3}); }});
    }
    gsap.to(`.${s.progress}`,{scaleX:1,ease:"none",scrollTrigger:{start:0,end:"max",scrub:0.3}});
    gsap.fromTo(`.${s.footerName}`,{xPercent:4},{xPercent:-4,ease:"none",scrollTrigger:{trigger:`.${s.footer}`,start:"top bottom",end:"bottom bottom",scrub:0.5}});
    gsap.utils.toArray<HTMLElement>(`.${s.count}`).forEach(el=>{
      const end = Number(el.dataset.end||0); const obj={v:0};
      gsap.to(obj,{v:end,duration:1.4,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 88%"},
        onUpdate:()=>{ el.textContent = String(Math.round(obj.v)).padStart(2,"0"); }});
    });
  },root);
  return ()=>{ ctx.revert(); gsap.ticker.remove(tick); lenis.destroy(); };
 },[]);
 const copy = async()=>{ try{ await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(()=>setCopied(false),2000);}catch{} };
 const claim = `mailto:${EMAIL}?subject=${encodeURIComponent("January 2027 slot — "+services[type].name)}&body=${encodeURIComponent(`Build: ${services[type].name}\nEstimate: $${low}–$${high}${ret?" plus $250/mo retainer":""}\nStart with the $50 audit, credited toward the build.`)}`;
 return (
 <div ref={root} className={s.page}>
  <a className={s.skip} href="#work">Skip to work</a>
  <div className={s.progress} aria-hidden="true"/>
  <header className={s.header}>
    <a href="#top" className={s.logo}>Zulfiqar Ali</a>
    <nav aria-label="Main">
      <a href="#work">Work</a><a href="#services">Services</a><a href="#rates">Rates</a><a href="#about">About</a><a href="#contact">Contact</a>
    </nav>
    <span className={s.clock}>Faisalabad {clock} PKT</span>
    <a className={s.headerCta} href="#rates">Claim the January slot</a>
  </header>

  <section className={s.hero} id="top">
    <p className={`${s.heroMeta} ${s.fade}`}>Product Engineer for SaaS Founders — Version 26</p>
    <h1 className={s.heroTitle}>
      <span className={s.heroLine}><span className={s.stretch}>ZULFIQAR</span></span>
      <span className={s.heroLine}><span className={s.stretch}>ALI builds</span></span>
      <span className={s.heroLine}><span>one product</span></span>
      <span className={s.heroLine}><span>at a time.</span></span>
    </h1>
    <figure className={s.plate}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={s.plateImg} src="/cut.webp" alt="Zulfiqar Ali"/>
      <figcaption>One slot open — January 2027. Audit $50, credited.</figcaption>
    </figure>
    <div className={`${s.heroFoot} ${s.fade}`}>
      <p>SaaS products, automated agents, websites and Shopify stores for founders who need customers, not prototypes. Fixed scope, shipped on the date agreed.</p>
      <div className={s.heroBtns}>
        <a className={s.btn} href="#rates">Claim the January slot</a>
        <a className={s.btnGhost} href="#work">See the builds</a>
      </div>
    </div>
    <ul className={`${s.heroStats} ${s.fade}`}>
      <li><b className={s.count} data-end="1">01</b><span>build slot</span></li>
      <li><b className={s.count} data-end="6">06</b><span>concept builds</span></li>
      <li><b>$50</b><span>audit, credited</span></li>
      <li><b className={s.count} data-end="4">04</b><span>steps to ship</span></li>
    </ul>
  </section>

  <div className={s.marquee} aria-hidden="true"><div className={s.marqueeTrack}>
    {[0,1].map(i=><span key={i}>SaaS products — Automated agents — Websites — Shopify stores — One slot, January 2027 —&nbsp;</span>)}
  </div></div>

  <section className={s.manifesto}>
    <p>{"Most founders do not need more features. They need one product, finished, charging money, with the builder still answering the phone after launch.".split(" ").map((w,i)=><span key={i} className={s.word}>{w} </span>)}</p>
  </section>

  <section id="work" className={s.section}>
    <div className={`${s.secHead} ${s.reveal}`}><h2>Work</h2><p>Six concept builds, simulated data. Open one to read the problem and the call I made.</p></div>
    {builds.map((b,i)=>(
      <article key={b.title} className={s.workItem}>
        <button className={s.workPlate} style={{background:b.tone}} aria-expanded={open===i} onClick={()=>setOpen(open===i?-1:i)}>
          <span className={s.plateInner}>
            <span className={s.workKind}>{b.kind} · {b.weeks} · {b.price}</span>
            <span className={s.workTitle}>{b.title}</span>
            <span className={s.stamp}>Concept build · simulated data</span>
            <span className={s.workPlus} aria-hidden="true">{open===i?"−":"+"}</span>
          </span>
        </button>
        <div className={`${s.workDetail} ${open===i?s.workOpen:""}`}>
          <div>
            <p><b>Problem.</b> {b.problem}</p>
            <p><b>The call.</b> {b.call}</p>
            <p className={s.tags}>Role: design + build · {b.tags.join(" · ")}</p>
          </div>
        </div>
      </article>
    ))}
  </section>

  <section id="services" className={s.section}>
    <div className={`${s.secHead} ${s.reveal}`}><h2>Services</h2><p>What is included, how long it takes, what it starts at. No hourly meter running.</p></div>
    {services.map(sv=>(
      <a key={sv.name} href="#rates" className={`${s.serviceRow} ${s.reveal}`}>
        <span className={s.serviceName}>{sv.name}</span>
        <span className={s.serviceInc}>{sv.includes}</span>
        <span className={s.serviceMeta}>{sv.weeks}<br/><b>{sv.price}</b></span>
      </a>
    ))}
    <p className={`${s.tools} ${s.reveal}`}>Tools: Next.js · TypeScript · React · Shopify · GSAP motion · automated agents · dashboards · checkout and booking flows</p>
  </section>

  <section className={s.section}>
    <div className={`${s.secHead} ${s.reveal}`}><h2>Process</h2><p>Four steps, in order, every time.</p></div>
    <ol className={s.steps}>
      {steps.map(([t,d],i)=>(
        <li key={t} className={s.reveal}><span className={s.stepNum}>{i+1}</span><h3>{t}</h3><p>{d}</p></li>
      ))}
    </ol>
  </section>

  <section id="rates" className={`${s.section} ${s.rates}`}>
    <div className={`${s.secHead} ${s.reveal}`}><h2>Rates</h2><p>Founding rates while I build the client list. Pick a build, see the range, send the claim. No payment on this page.</p></div>
    <div className={s.ratesGrid}>
      <ul className={s.rateList}>
        <li><span>Audit, credited toward the build</span><b>$50</b></li>
        <li><span>Automated agent</span><b>from $250</b></li>
        <li><span>Shopify store</span><b>from $250</b></li>
        <li><span>Website</span><b>from $350</b></li>
        <li><span>SaaS product</span><b>from $750</b></li>
        <li><span>Retainer after launch</span><b>$250/mo</b></li>
      </ul>
      <div className={s.estimator}>
        <p className={s.estLabel}>Estimate your build</p>
        <div className={s.estBtns} role="group" aria-label="Build type">
          {services.map((sv,i)=><button key={sv.name} aria-pressed={type===i} className={type===i?s.estOn:""} onClick={()=>setType(i)}>{sv.name}</button>)}
        </div>
        <label><input type="checkbox" checked={rush} onChange={e=>setRush(e.target.checked)}/> Rush delivery (+40%)</label>
        <label><input type="checkbox" checked={ret} onChange={e=>setRet(e.target.checked)}/> Add retainer, $250/mo</label>
        <p className={s.estRange} aria-live="polite">${low}–${high}{ret?" + $250/mo":""}</p>
        <a className={s.btn} href={claim}>Claim the January slot</a>
        <p className={s.estNote}>Starts with the $50 audit, credited. Slot is yours once scope, price and ship date are agreed in writing.</p>
      </div>
    </div>
  </section>

  <section id="about" className={s.section}>
    <div className={`${s.secHead} ${s.reveal}`}><h2>About</h2><p>One builder. No handoffs. You talk to the person writing the code, start to finish.</p></div>
    <dl className={s.profile}>
      {profile.map(([k,v])=><div key={k} className={s.reveal}><dt>{k}</dt><dd>{k==="Time zone"?`${v} — ${clock}`:v}</dd></div>)}
    </dl>
  </section>

  <section className={s.section}>
    <div className={`${s.secHead} ${s.reveal}`}><h2>Questions</h2><p>Plain answers, including the awkward one about simulated data.</p></div>
    {faqs.map(([q,a],i)=>(
      <div key={q} className={s.faqItem}>
        <button aria-expanded={faq===i} onClick={()=>setFaq(faq===i?-1:i)}>{q}<span aria-hidden="true">{faq===i?"−":"+"}</span></button>
        <div className={`${s.faqBody} ${faq===i?s.faqOpen:""}`}><p>{a}</p></div>
      </div>
    ))}
  </section>

  <footer id="contact" className={s.footer}>
    <p className={s.footerLabel}>One slot, January 2027 — Faisalabad {clock} PKT</p>
    <button className={s.footerEmail} onClick={copy}>{copied?"Copied":EMAIL}</button>
    <p className={s.footerNote}>Tap the email to copy it. Replies within one working day, in English or Urdu.</p>
    <div className={s.footerName} aria-hidden="true">ZULFIQAR ALI</div>
    <p className={s.colophon}>Version 26 · Concept builds labelled simulated data · Built by Zulfiqar Ali</p>
  </footer>
 </div>
 );
}
