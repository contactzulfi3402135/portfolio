"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./AwardHome.module.css";

const EMAIL = "contact.zulfi3402135@icloud.com";

const builds = [
  { name:"Booking Agent", kind:"Automated agent", price:"from $250", weeks:"2 weeks", role:"Design and build", tags:"Chat, calendar, reminders", hue:"#dcebf2", problem:"A clinic loses bookings when nobody answers after hours.", call:"The agent answers, checks the diary, books the slot and sends a reminder. A person takes over when a question sits outside the script." },
  { name:"SaaS Client Portal", kind:"SaaS product", price:"from $750", weeks:"4 weeks", role:"Product, design, build", tags:"Accounts, billing, invoices", hue:"#f3e2b8", problem:"Clients ask for invoices and files by email, one thread at a time.", call:"One login holds plans, invoices and files. Payment runs through checkout, and every invoice downloads as a clean record." },
  { name:"Shopify Storefront", kind:"Shopify store", price:"from $250", weeks:"2 weeks", role:"Design and build", tags:"Filters, quick view, cart", hue:"#f6cf9f", problem:"Shoppers leave when finding a size takes five taps.", call:"Filters sit beside the grid, quick view opens in place, and the cart stays one tap away on every screen." },
  { name:"B2B SaaS Website", kind:"Website", price:"from $350", weeks:"3 weeks", role:"Copy, design, build", tags:"Product pages, pricing, FAQ", hue:"#e8d8c8", problem:"A good product reads like every other product in its market.", call:"Each page states one claim, shows the working screen, then answers the price question before the reader has to ask." },
  { name:"Support Agent", kind:"Automated agent", price:"from $250", weeks:"2 weeks", role:"Design and build", tags:"Help docs, citations, handoff", hue:"#d9e6d0", problem:"The same ten questions eat the support day.", call:"Answers come from your own help docs, each one citing the page it came from. Anything unsure goes to a person with the thread attached." },
  { name:"Ops Dashboard", kind:"SaaS product", price:"from $750", weeks:"4 weeks", role:"Product, design, build", tags:"Workflows, approvals, log", hue:"#e3d3e0", problem:"Work waits in inboxes because nobody sees the queue.", call:"One board shows each job, who holds it and what waits on approval. A live log records every change." },
];

const services = [
  { name:"Automated agents", rate:"from $250", time:"2 weeks", includes:"Booking or support flow, your words and rules, handoff to a person, tested on real questions" },
  { name:"Shopify stores", rate:"from $250", time:"2 weeks", includes:"Storefront design, product and cart pages, filters, checkout setup, phone-first layout" },
  { name:"Websites", rate:"from $350", time:"3 weeks", includes:"Pages written and designed around one offer, pricing and questions answered, fast on every device" },
  { name:"SaaS products", rate:"from $750", time:"4 weeks", includes:"Accounts, core workflow, billing, admin view, launch checklist and handover notes" },
];

const steps = [
  { hour:"Day one", title:"The audit", text:"A $50 audit of what you have. The fee comes off the build price if we go ahead. You get a fixed scope and a ship date in writing." },
  { hour:"Week one", title:"The shape", text:"Screens and words first, in the open. You comment on the real thing, not a slide about the thing." },
  { hour:"Build weeks", title:"The build", text:"One product at a time, mine only. A short note lands each evening: done, next, anything waiting on you." },
  { hour:"Ship day", title:"The handover", text:"Live on your domain, accounts in your name, notes you can hand to any developer later. Retainer cover from $250 a month if you want it." },
];

const faqs = [
  { q:"Are the builds on this page real client work?", a:"They are concept builds with simulated data, labelled as such. They show how I design and build. I will not dress a concept up as a client, and I will not invent reviews, earnings or hire counts." },
  { q:"What does the $50 audit cover?", a:"A written read of your current site or product: what stops buyers, what to fix first, and a fixed price for the build. If we build together, the $50 comes off that price." },
  { q:"How do time zones work?", a:"I work from Faisalabad, Pakistan time, UTC+5. That covers the European working day and the US morning. You get a reply within one working day, usually much sooner." },
  { q:"What do you need from me to start?", a:"One call or a written brief, your logo and words if you have them, and one person who can say yes. I handle design, build and launch." },
  { q:"What if the date slips?", a:"The date is agreed before money moves. If I see a risk, you hear about it the day I see it, with the new date and the reason." },
];

const profile: [string,string][] = [
  ["Headline","Product Engineer for SaaS Founders"],
  ["Based in","Faisalabad, Pakistan"],
  ["Time zone","PKT, UTC+5, live clock in the header"],
  ["Overlap","European day, US morning"],
  ["Languages","English and Urdu"],
  ["Rate","Founding rates, audit $50 credited"],
  ["Availability","One build slot, January 2027"],
  ["Response","Within one working day"],
  ["Tools","Next.js, TypeScript, React, Shopify, GSAP"],
];

const kinds = [
  { id:"agent", label:"Automated agent", low:250, high:400 },
  { id:"shopify", label:"Shopify store", low:250, high:450 },
  { id:"website", label:"Website", low:350, high:600 },
  { id:"saas", label:"SaaS product", low:750, high:1200 },
];

export default function AwardHome(){
  const root = useRef<HTMLDivElement>(null);
  const [open,setOpen] = useState(0);
  const [faq,setFaq] = useState(0);
  const [kind,setKind] = useState(kinds[0]);
  const [rush,setRush] = useState(false);
  const [retainer,setRetainer] = useState(false);
  const [copied,setCopied] = useState(false);
  const [clock,setClock] = useState("");

  useEffect(()=>{
    const tick=()=>setClock(new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Karachi",hour:"2-digit",minute:"2-digit"}));
    tick(); const id=setInterval(tick,30000); return ()=>clearInterval(id);
  },[]);

  useEffect(()=>{
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx:any; let lenis:any; let raf=0;
    (async()=>{
      const gsapMod = await import("gsap");
      const stMod = await import("gsap/ScrollTrigger");
      const lenisMod = await import("lenis");
      const gsap = gsapMod.default; gsap.registerPlugin(stMod.ScrollTrigger);
      lenis = new lenisMod.default({ lerp:0.09 });
      lenis.on("scroll", stMod.ScrollTrigger.update);
      const loop=(t:number)=>{ lenis.raf(t); raf=requestAnimationFrame(loop); };
      raf=requestAnimationFrame(loop);
      ctx = gsap.context(()=>{
        gsap.fromTo("[data-line]",{yPercent:115},{yPercent:0,duration:1.1,stagger:0.12,ease:"power4.out",delay:0.15});
        gsap.fromTo("[data-arch]",{clipPath:"inset(100% 0 0 0 round 999px 999px 0 0)"},{clipPath:"inset(0% 0 0 0 round 999px 999px 0 0)",duration:1.3,ease:"power3.inOut",delay:0.3});
        const sky = root.current?.querySelector("[data-sky]") as HTMLElement|null;
        const stops:[string,string][] = [["#f6cf9f","top"],["#dcebf2","#work"],["#fff3d6","#services"],["#fbe3c5","#process"],["#8a4632","#rates"],["#274b57","#about"],["#122c3a","#questions"],["#081826","#contact"]];
        stops.slice(1).forEach(([color,sel])=>{
          gsap.to(sky,{backgroundColor:color,ease:"none",scrollTrigger:{trigger:sel,start:"top 75%",end:"top 25%",scrub:true}});
        });
        gsap.to("[data-sun]",{x:()=>window.innerWidth*0.72,y:()=>-window.innerHeight*0.34,backgroundColor:"#f2e3b3",ease:"none",
          scrollTrigger:{trigger:root.current,start:"top top",end:"55% top",scrub:0.6}});
        gsap.to("[data-sun]",{y:()=>window.innerHeight*0.42,backgroundColor:"#e8e4d8",scale:0.62,ease:"none",
          scrollTrigger:{trigger:"#rates",start:"top bottom",end:"bottom top",scrub:0.6}});
        gsap.utils.toArray<HTMLElement>("[data-rise]").forEach(el=>{
          gsap.fromTo(el,{y:56,opacity:0},{y:0,opacity:1,duration:0.95,ease:"power3.out",
            scrollTrigger:{trigger:el,start:"top 86%"}});
        });
        gsap.utils.toArray<HTMLElement>("[data-window]").forEach((el,i)=>{
          gsap.fromTo(el,{clipPath:"inset(88% 6% 0 6% round 999px 999px 0 0)"},{clipPath:"inset(0% 0% 0 0% round 999px 999px 0 0)",ease:"none",
            scrollTrigger:{trigger:el,start:"top 92%",end:"top 38%",scrub:0.5}});
          gsap.to(el.querySelector("[data-drift]"),{y:i%2?26:-26,ease:"none",
            scrollTrigger:{trigger:el,start:"top bottom",end:"bottom top",scrub:0.6}});
        });
        gsap.to("[data-track]",{xPercent:-50,ease:"none",duration:26,repeat:-1});
        gsap.fromTo("[data-progress]",{scaleX:0},{scaleX:1,ease:"none",scrollTrigger:{trigger:root.current,start:"top top",end:"bottom bottom",scrub:0.3}});
        gsap.to("[data-footname]",{xPercent:-14,ease:"none",scrollTrigger:{trigger:"#contact",start:"top bottom",end:"bottom bottom",scrub:0.6}});
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach(el=>{
          const end=Number(el.dataset.count||0); const obj={v:0};
          gsap.to(obj,{v:end,duration:1.4,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 90%"},
            onUpdate:()=>{ el.textContent=String(Math.round(obj.v)); }});
        });
      },root);
    })();
    return ()=>{ cancelAnimationFrame(raf); lenis?.destroy(); ctx?.revert(); };
  },[]);

  const low = Math.round(kind.low*(rush?1.4:1));
  const high = Math.round(kind.high*(rush?1.4:1));
  const claim = `mailto:${EMAIL}?subject=${encodeURIComponent("January slot — "+kind.label)}&body=${encodeURIComponent(`Hello Zulfiqar,\n\nI want the January 2027 slot for a ${kind.label.toLowerCase()}. Estimate shown: $${low}–$${high}${rush?" (rush)":""}${retainer?", plus retainer from $250/mo":""}.\n\nAbout the product:\n`)}`;

  const copyEmail = async()=>{
    try{ await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(()=>setCopied(false),2200); }catch{}
  };

  return (
    <div ref={root} className={styles.page}>
      <div data-sky className={styles.sky} aria-hidden="true" />
      <div data-sun className={styles.sun} aria-hidden="true" />
      <a className={styles.skip} href="#work">Skip to the work</a>
      <header className={styles.header}>
        <a href="#top" className={styles.brand}>Zulfiqar Ali</a>
        <nav className={styles.nav} aria-label="Sections">
          <a href="#work">Work</a><a href="#services">Services</a><a href="#rates">Rates</a><a href="#about">About</a><a href="#contact">Contact</a>
        </nav>
        <span className={styles.clock}>Faisalabad {clock} PKT</span>
        <a className={styles.claimBtn} href="#rates">Claim the January slot</a>
        <span data-progress className={styles.progress} aria-hidden="true" />
      </header>

      <main id="top" className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <p className={styles.kicker}>Product Engineer for SaaS Founders, Faisalabad</p>
            <h1 className={styles.h1}>
              <span className={styles.mask}><span data-line>One builder.</span></span>
              <span className={styles.mask}><span data-line>One product.</span></span>
              <span className={styles.mask}><span data-line>One date, kept.</span></span>
            </h1>
            <p className={styles.lede}>I design and build SaaS products, automated agents, websites and Shopify stores for founders who need customers, not prototypes. Fixed scope, one build slot at a time, shipped on the date agreed.</p>
            <div className={styles.heroActions}>
              <a className={styles.primary} href="#rates">Claim the January slot</a>
              <a className={styles.secondary} href="#work">See the builds</a>
            </div>
            <dl className={styles.stats}>
              <div><dt>Build slot</dt><dd>0<span data-count="1">1</span></dd></div>
              <div><dt>Concept builds</dt><dd>0<span data-count="6">6</span></dd></div>
              <div><dt>Audit, credited</dt><dd>$<span data-count="50">50</span></dd></div>
              <div><dt>Reply within</dt><dd><span data-count="1">1</span> day</dd></div>
            </dl>
          </div>
          <figure className={styles.portraitWrap}>
            <div data-arch className={styles.arch}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/cut.webp" alt="Zulfiqar Ali" className={styles.portrait} />
            </div>
            <figcaption>Zulfiqar Ali. The person who answers is the person who builds.</figcaption>
          </figure>
        </section>

        <div className={styles.marquee} aria-hidden="true">
          <div data-track className={styles.track}>
            {[0,1].map(n=>(<span key={n}>SaaS products&nbsp;&nbsp;·&nbsp;&nbsp;Automated agents&nbsp;&nbsp;·&nbsp;&nbsp;Websites&nbsp;&nbsp;·&nbsp;&nbsp;Shopify stores&nbsp;&nbsp;·&nbsp;&nbsp;One slot, January 2027&nbsp;&nbsp;·&nbsp;&nbsp;</span>))}
          </div>
        </div>

        <section id="work" className={styles.section}>
          <div data-rise className={styles.sectionHead}>
            <span className={styles.hour}>Morning</span>
            <h2>Six windows, opened one at a time.</h2>
            <p>Concept builds with simulated data. Press a window to read the problem and the call I made.</p>
          </div>
          <div className={styles.windows}>
            {builds.map((b,i)=>(
              <article key={b.name} data-window className={`${styles.window} ${i%2?styles.offset:""}`} style={{background:b.hue}}>
                <div data-drift>
                  <button className={styles.windowBtn} aria-expanded={open===i} onClick={()=>setOpen(open===i?-1:i)}>
                    <span className={styles.stamp}>Concept build · simulated data</span>
                    <span className={styles.windowName}>{b.name}</span>
                    <span className={styles.windowMeta}>{b.kind}, {b.price}, {b.weeks}</span>
                    <span className={styles.windowToggle}>{open===i?"Close":"Open"}</span>
                  </button>
                  {open===i && (
                    <div className={styles.windowBody}>
                      <p><strong>The problem.</strong> {b.problem}</p>
                      <p><strong>The call.</strong> {b.call}</p>
                      <p className={styles.roleLine}>{b.role}. {b.tags}.</p>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="services" className={styles.section}>
          <div data-rise className={styles.sectionHead}>
            <span className={styles.hour}>Midday</span>
            <h2>Four things I build. Nothing else.</h2>
          </div>
          <div className={styles.services}>
            {services.map(s=>(
              <article key={s.name} data-rise className={styles.service}>
                <h3>{s.name}</h3>
                <p>{s.includes}</p>
                <p className={styles.serviceMeta}>{s.time}, {s.rate}</p>
                <a href="#rates">Price it below</a>
              </article>
            ))}
          </div>
        </section>

        <section id="process" className={styles.section}>
          <div data-rise className={styles.sectionHead}>
            <span className={styles.hour}>Afternoon</span>
            <h2>How a build runs.</h2>
          </div>
          <ol className={styles.steps}>
            {steps.map(s=>(
              <li key={s.title} data-rise>
                <span className={styles.stepHour}>{s.hour}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="rates" className={`${styles.section} ${styles.dark}`}>
          <div data-rise className={styles.sectionHead}>
            <span className={styles.hour}>Dusk</span>
            <h2>Founding rates, stated plainly.</h2>
            <p>Audit $50, credited against the build. Agents and Shopify from $250. Websites from $350. SaaS from $750. Retainer from $250 a month.</p>
          </div>
          <div data-rise className={styles.estimator}>
            <div className={styles.estKinds} role="group" aria-label="Build type">
              {kinds.map(k=>(
                <button key={k.id} aria-pressed={kind.id===k.id} className={kind.id===k.id?styles.kindOn:""} onClick={()=>setKind(k)}>{k.label}</button>
              ))}
            </div>
            <label className={styles.check}><input type="checkbox" checked={rush} onChange={e=>setRush(e.target.checked)} /> Rush, plus 40 percent</label>
            <label className={styles.check}><input type="checkbox" checked={retainer} onChange={e=>setRetainer(e.target.checked)} /> Add retainer cover, from $250 a month</label>
            <p className={styles.range} aria-live="polite">${low}–${high}{retainer?" plus $250/mo":""}</p>
            <p className={styles.estNote}>A range, not a quote. The audit fixes the exact price before any build money moves. No payment on this page.</p>
            <a className={styles.primaryLight} href={claim}>Claim the January slot by email</a>
          </div>
        </section>

        <section id="about" className={`${styles.section} ${styles.dark}`}>
          <div data-rise className={styles.sectionHead}>
            <span className={styles.hour}>Evening</span>
            <h2>One builder. No handoffs.</h2>
            <p>You talk to the person doing the work, from first call to ship day.</p>
          </div>
          <dl data-rise className={styles.profile}>
            {profile.map(([k,v])=>(<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
          </dl>
        </section>

        <section id="questions" className={`${styles.section} ${styles.dark}`}>
          <div data-rise className={styles.sectionHead}>
            <span className={styles.hour}>Night</span>
            <h2>Questions, answered straight.</h2>
          </div>
          <div className={styles.faqs}>
            {faqs.map((f,i)=>(
              <div key={f.q} className={styles.faq}>
                <button aria-expanded={faq===i} onClick={()=>setFaq(faq===i?-1:i)}>{f.q}<span>{faq===i?"−":"+"}</span></button>
                {faq===i && <p>{f.a}</p>}
              </div>
            ))}
          </div>
        </section>

        <footer id="contact" className={`${styles.section} ${styles.footer}`}>
          <div data-rise>
            <h2>The January slot is open.</h2>
            <p>Write one paragraph about the product. I reply within one working day with the audit offer and the next step.</p>
            <div className={styles.heroActions}>
              <a className={styles.primaryLight} href={`mailto:${EMAIL}`}>Email Zulfiqar</a>
              <button className={styles.secondaryLight} onClick={copyEmail}>{copied?"Copied":"Copy the email address"}</button>
            </div>
            <p className={styles.emailLine}>{EMAIL}</p>
          </div>
          <div className={styles.footNameWrap} aria-hidden="true"><span data-footname className={styles.footName}>Zulfiqar Ali — Zulfiqar Ali</span></div>
          <p className={styles.colophon}>Version 28. Concept builds on this page carry simulated data. Faisalabad, PKT UTC+5.</p>
        </footer>
      </main>
    </div>
  );
}
