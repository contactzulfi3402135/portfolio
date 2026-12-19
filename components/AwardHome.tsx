"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./AwardHome.module.css";

const EMAIL = "contact.zulfi3402135@icloud.com";

const builds = [
  { name:"Booking Agent", kind:"Automated agent", weeks:"2 weeks", price:"from $250", role:"Design + build", tags:["Next.js","Calendar","WhatsApp"], problem:"A clinic takes bookings by phone, so the desk misses calls at lunch and double-books the same chair.", call:"The agent answers, checks the real diary, holds a slot for ten minutes, then confirms by message. Staff see one clean list.", plate:"#FF7A1A" },
  { name:"SaaS Client Portal", kind:"SaaS product", weeks:"4 weeks", price:"from $750", role:"Product + build", tags:["Next.js","Stripe","Postgres"], problem:"A small agency sends invoices, files and updates across four apps. Clients ask where things stand, every week.", call:"One login. Projects, files, invoices and payment in a single room, with the next step written at the top.", plate:"#C8BFA8" },
  { name:"Shopify Storefront", kind:"Shopify store", weeks:"2 weeks", price:"from $250", role:"Design + build", tags:["Shopify","Liquid","Checkout"], problem:"Good products, slow pages. Shoppers leave before the price loads, and the cart hides the delivery cost until the end.", call:"Fast product pages, delivery cost shown early, one-tap checkout. Nothing on the page that does not help the sale.", plate:"#8FA98F" },
  { name:"B2B SaaS Website", kind:"Custom website", weeks:"2 weeks", price:"from $350", role:"Copy + design + build", tags:["Next.js","GSAP","SEO"], problem:"The product is strong and the homepage says everything at once, so a buyer cannot repeat what it does.", call:"One claim, one proof, one button per screen. A visitor can explain the product back after thirty seconds.", plate:"#7E93B8" },
  { name:"Support Agent", kind:"Automated agent", weeks:"2 weeks", price:"from $250", role:"Design + build", tags:["RAG","Helpdesk","Evals"], problem:"The same forty questions eat the support day, and answers change depending on who is on shift.", call:"The agent answers from your own documents, cites the page it used, and hands over to a person the moment it is unsure.", plate:"#C48B7A" },
  { name:"Ops Dashboard", kind:"SaaS product", weeks:"4 weeks", price:"from $750", role:"Product + build", tags:["Next.js","APIs","Alerts"], problem:"Orders, stock and payments live in five tabs. Problems surface when a customer complains, not before.", call:"One screen, live numbers, and an alert when a number moves the wrong way. The morning check takes two minutes.", plate:"#B8A24A" },
];

const services = [
  { name:"Automated agents", includes:"Booking, support or back-office agent · your documents wired in · human handover · test set you can re-run", time:"1–2 weeks", rate:"from $250" },
  { name:"Shopify stores", includes:"Storefront design · product pages · payments and delivery set up · launch checklist", time:"1–2 weeks", rate:"from $250" },
  { name:"Custom websites", includes:"Copy structure · design · build · search basics · analytics", time:"2 weeks", rate:"from $350" },
  { name:"SaaS products", includes:"Scope cut to the smallest sellable version · accounts and billing · admin view · handover notes", time:"3–4 weeks", rate:"from $750" },
];

const steps = [
  { t:"Scope call", d:"Thirty minutes. We name the one outcome, the date, and what is out. You get it in writing the same day." },
  { t:"Fixed quote", d:"One price for the agreed scope. If the scope grows, we price the growth before I build it, never after." },
  { t:"Build, in the open", d:"A staging link from day two. You watch the real thing take shape, not a slide about it." },
  { t:"Ship and hand over", d:"Launch on the agreed date, then a short handover: how it works, where things live, what to do if it breaks." },
];

const faqs = [
  { q:"Are the builds on this page real client work?", a:"No, and the page says so on every one. They are concept builds with simulated data, made to show how I think and what I ship. When client work can be shown, it will be labelled with the client name." },
  { q:"Why is there only one slot?", a:"I build one product at a time. That is the whole offer: no queue of half-finished jobs, no junior handed your project. When the January slot is taken, the next opening is the one after it ships." },
  { q:"What does the $50 audit cover?", a:"I read your current site, store or idea and send back a written list: what is costing you customers, what to fix first, and what I would charge to fix it. If you hire me for the build, the $50 comes off the price." },
  { q:"Which hours do you work?", a:"Faisalabad, Pakistan — PKT, UTC+5. That overlaps the full European workday and the US morning. Replies land within one working day." },
  { q:"What do you need from me to start?", a:"The outcome in one sentence, any logins or files the build touches, and one person who can say yes. Everything else is my job." },
  { q:"How do payments work?", a:"A deposit to book the slot, the rest on launch. The estimator on this page gives a range; the fixed quote after the scope call is the number that counts. No payment is taken on this page." },
];

const floors = [
  { id:"lobby", mark:"G", label:"Lobby" },
  { id:"work", mark:"1", label:"Work" },
  { id:"services", mark:"2", label:"Services" },
  { id:"process", mark:"3", label:"Process" },
  { id:"rates", mark:"4", label:"Rates" },
  { id:"about", mark:"5", label:"About" },
  { id:"questions", mark:"6", label:"Questions" },
  { id:"roof", mark:"R", label:"Roof" },
];

const base: Record<string,[number,number]> = { Agent:[250,400], Shopify:[250,450], Website:[350,600], SaaS:[750,1400] };

export default function AwardHome(){
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number|null>(0);
  const [faq, setFaq] = useState<number|null>(0);
  const [type, setType] = useState("Agent");
  const [rush, setRush] = useState(false);
  const [retainer, setRetainer] = useState(false);
  const [copied, setCopied] = useState(false);
  const [clock, setClock] = useState("");
  const [floor, setFloor] = useState("G");

  useEffect(()=>{
    const tick = () => setClock(new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",second:"2-digit",timeZone:"Asia/Karachi"}).format(new Date()));
    tick(); const i = setInterval(tick,1000); return ()=>clearInterval(i);
  },[]);

  useEffect(()=>{
    const els = floors.map(f=>document.getElementById(f.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(es=>{ es.forEach(e=>{ if(e.isIntersecting){ const f = floors.find(x=>x.id===e.target.id); if(f) setFloor(f.mark); } }); },{rootMargin:"-40% 0px -55% 0px"});
    els.forEach(el=>io.observe(el)); return ()=>io.disconnect();
  },[]);

  useEffect(()=>{
    let ctx: { revert:()=>void } | undefined; let lenis: { raf:(t:number)=>void; destroy:()=>void } | undefined; let raf = 0;
    (async()=>{
      const gsapMod = await import("gsap"); const stMod = await import("gsap/ScrollTrigger"); const lenisMod = await import("lenis");
      const gsap = gsapMod.default; gsap.registerPlugin(stMod.ScrollTrigger);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if(!reduced){
        lenis = new lenisMod.default({ lerp:0.09 });
        const loop = (t:number)=>{ lenis?.raf(t); raf = requestAnimationFrame(loop); };
        raf = requestAnimationFrame(loop);
        lenisMod.default; stMod.ScrollTrigger.defaults({});
      }
      ctx = gsap.context(()=>{
        if(reduced) return;
        // Doors part on load
        gsap.to("[data-door-l]",{xPercent:-92,duration:1.6,ease:"power4.inOut",delay:.35});
        gsap.to("[data-door-r]",{xPercent:92,duration:1.6,ease:"power4.inOut",delay:.35});
        gsap.fromTo("[data-hero-line]",{yPercent:115},{yPercent:0,duration:1.1,ease:"power4.out",stagger:.09,delay:1.15});
        gsap.fromTo("[data-hero-fade]",{opacity:0,y:24},{opacity:1,y:0,duration:.9,ease:"power3.out",stagger:.1,delay:1.5});
        // Shaft car + counterweight follow scroll
        if(window.innerWidth>860){
          gsap.fromTo("[data-car]",{top:"8px"},{top:"calc(100% - 54px)",ease:"none",scrollTrigger:{trigger:document.body,start:"top top",end:"bottom bottom",scrub:.4}});
          gsap.fromTo("[data-weight]",{top:"calc(100% - 120px)"},{top:"8px",ease:"none",scrollTrigger:{trigger:document.body,start:"top top",end:"bottom bottom",scrub:.4}});
        }
        // Each floor: doors slide open, content rises
        document.querySelectorAll("[data-floor]").forEach(sec=>{
          const l = sec.querySelector("[data-fdoor-l]"); const r = sec.querySelector("[data-fdoor-r]");
          if(l&&r){
            gsap.fromTo(l,{xPercent:0},{xPercent:-101,ease:"none",scrollTrigger:{trigger:sec,start:"top 78%",end:"top 30%",scrub:.5}});
            gsap.fromTo(r,{xPercent:0},{xPercent:101,ease:"none",scrollTrigger:{trigger:sec,start:"top 78%",end:"top 30%",scrub:.5}});
          }
          gsap.fromTo(sec.querySelectorAll("[data-rise]"),{opacity:0,y:44},{opacity:1,y:0,duration:.95,ease:"power3.out",stagger:.08,scrollTrigger:{trigger:sec,start:"top 62%"}});
        });
        // Portrait drifts against scroll
        gsap.to("[data-portrait]",{y:-46,ease:"none",scrollTrigger:{trigger:"#lobby",start:"top top",end:"bottom top",scrub:.6}});
        // Roof name slides sideways
        gsap.fromTo("[data-roofname]",{xPercent:4},{xPercent:-14,ease:"none",scrollTrigger:{trigger:"#roof",start:"top bottom",end:"bottom top",scrub:.6}});
        // Counters
        document.querySelectorAll<HTMLElement>("[data-count]").forEach(el=>{
          const end = Number(el.dataset.count||0); const obj = {v:0};
          gsap.to(obj,{v:end,duration:1.4,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 88%"},onUpdate:()=>{ el.textContent = String(Math.round(obj.v)).padStart(2,"0"); }});
        });
      }, root);
    })();
    return ()=>{ cancelAnimationFrame(raf); lenis?.destroy(); ctx?.revert(); };
  },[]);

  const [lo,hi] = base[type]; const m = rush?1.4:1;
  const range = `$${Math.round(lo*m/10)*10}–$${Math.round(hi*m/10)*10}${retainer?" + $250/mo":""}`;
  const claim = `mailto:${EMAIL}?subject=${encodeURIComponent("January slot — "+type)}&body=${encodeURIComponent(`Hi Zulfiqar,\n\nI want the January 2027 slot for a ${type} build${rush?" (rush)":""}${retainer?", with the monthly retainer":""}.\nEstimator range shown: ${range}.\n\nThe outcome I need, in one sentence: `)}`;

  const copy = async()=>{ try{ await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(()=>setCopied(false),2200);}catch{} };

  return (
    <div ref={root} className={styles.page}>
      <a className={styles.skip} href="#work">Skip to work</a>

      {/* Elevator shaft, fixed at the right edge */}
      <div className={styles.shaft} aria-hidden="true">
        <span className={styles.cable}/>
        <span className={styles.weight} data-weight/>
        <span className={styles.car} data-car><b>{floor}</b></span>
      </div>
      <nav className={styles.floorNav} aria-label="Floors">
        {floors.map(f=>(<a key={f.id} href={`#${f.id}`} className={floor===f.mark?styles.on:""} aria-label={`${f.label} floor`}><span>{f.mark}</span><em>{f.label}</em></a>))}
      </nav>

      <header className={styles.topbar}>
        <a href="#lobby" className={styles.brand}>ZULFIQAR ALI</a>
        <p className={styles.topMeta}>Product Engineer for SaaS Founders · Faisalabad, PK · <span className={styles.clock}>{clock} PKT</span></p>
        <a className={styles.topCta} href="#rates">Claim the January slot</a>
      </header>

      {/* G — Lobby */}
      <section id="lobby" className={styles.lobby}>
        <div className={styles.doors} aria-hidden="true">
          <div className={styles.doorL} data-door-l><span>ZULFIQAR</span></div>
          <div className={styles.doorR} data-door-r><span>ALI</span></div>
          <div className={styles.doorLight}/>
        </div>
        <div className={styles.lobbyInner}>
          <p className={styles.floorPlate} data-hero-fade><b>G</b> Lobby — doors open</p>
          <h1 className={styles.h1}>
            <span className={styles.mask}><span data-hero-line>One builder.</span></span>
            <span className={styles.mask}><span data-hero-line>One product.</span></span>
            <span className={styles.mask}><span data-hero-line>One date, kept.</span></span>
          </h1>
          <div className={styles.lobbyGrid}>
            <div>
              <p className={styles.lede} data-hero-fade>I design and build SaaS products, automated agents, websites and Shopify stores for founders who need customers, not prototypes. Fixed scope, one build slot at a time, shipped on the date agreed.</p>
              <div className={styles.ctaRow} data-hero-fade>
                <a className={styles.btn} href="#rates">Claim the January slot</a>
                <a className={styles.btnGhost} href="#work">Ride up to the work</a>
              </div>
              <dl className={styles.stats} data-hero-fade>
                <div><dt>Build slot</dt><dd><span data-count="1">01</span></dd></div>
                <div><dt>Concept builds</dt><dd><span data-count="6">06</span></dd></div>
                <div><dt>Audit, credited</dt><dd>$50</dd></div>
                <div><dt>Reply within</dt><dd>1 day</dd></div>
              </dl>
            </div>
            <figure className={styles.portrait} data-portrait>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/cut.webp" alt="Zulfiqar Ali" />
              <figcaption>Zulfiqar Ali — the person who answers, designs and ships.</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 1 — Work */}
      <section id="work" data-floor className={styles.floor}>
        <div className={styles.fdoors} aria-hidden="true"><div data-fdoor-l/><div data-fdoor-r/></div>
        <p className={styles.floorPlate} data-rise><b>1</b> Work — six concept builds</p>
        <h2 className={styles.h2} data-rise>Directory of builds.<br/>Press one to open it.</h2>
        <p className={styles.note} data-rise>Every build here is a concept build with simulated data. No client names, no borrowed numbers.</p>
        <div className={styles.directory}>
          {builds.map((b,i)=>(
            <article key={b.name} className={styles.entry} data-rise>
              <button className={styles.entryHead} aria-expanded={open===i} onClick={()=>setOpen(open===i?null:i)}>
                <span className={styles.plate} style={{background:b.plate}} aria-hidden="true"/>
                <span className={styles.entryName}>{b.name}</span>
                <span className={styles.entryKind}>{b.kind}</span>
                <span className={styles.entryMeta}>{b.weeks} · {b.price}</span>
                <span className={styles.entryBtn} aria-hidden="true">{open===i?"Close":"Open"}</span>
              </button>
              {open===i && (
                <div className={styles.entryBody}>
                  <p className={styles.stamp}>Concept build · simulated data</p>
                  <div className={styles.entryCols}>
                    <div><h3>The problem</h3><p>{b.problem}</p></div>
                    <div><h3>The call</h3><p>{b.call}</p></div>
                    <div><h3>Role and parts</h3><p>{b.role}</p><p className={styles.tags}>{b.tags.join(" · ")}</p><p>{b.weeks} · {b.price}</p></div>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 2 — Services */}
      <section id="services" data-floor className={styles.floor}>
        <div className={styles.fdoors} aria-hidden="true"><div data-fdoor-l/><div data-fdoor-r/></div>
        <p className={styles.floorPlate} data-rise><b>2</b> Services — what the slot can hold</p>
        <h2 className={styles.h2} data-rise>Four things.<br/>Done properly.</h2>
        <div className={styles.services}>
          {services.map(s=>(
            <article key={s.name} className={styles.service} data-rise>
              <h3>{s.name}</h3>
              <p>{s.includes}</p>
              <p className={styles.serviceMeta}><span>{s.time}</span><b>{s.rate}</b></p>
              <a href="#rates">Price it below</a>
            </article>
          ))}
        </div>
      </section>

      {/* 3 — Process */}
      <section id="process" data-floor className={styles.floor}>
        <div className={styles.fdoors} aria-hidden="true"><div data-fdoor-l/><div data-fdoor-r/></div>
        <p className={styles.floorPlate} data-rise><b>3</b> Process — how the ride goes</p>
        <h2 className={styles.h2} data-rise>No surprises<br/>between floors.</h2>
        <ol className={styles.steps}>
          {steps.map((s,i)=>(
            <li key={s.t} data-rise><span className={styles.stepMark}>{String.fromCharCode(65+i)}</span><h3>{s.t}</h3><p>{s.d}</p></li>
          ))}
        </ol>
      </section>

      {/* 4 — Rates */}
      <section id="rates" data-floor className={`${styles.floor} ${styles.rates}`}>
        <div className={styles.fdoors} aria-hidden="true"><div data-fdoor-l/><div data-fdoor-r/></div>
        <p className={styles.floorPlate} data-rise><b>4</b> Rates — founding prices</p>
        <h2 className={styles.h2} data-rise>The price is<br/>on the wall.</h2>
        <div className={styles.ratesGrid}>
          <ul className={styles.priceList} data-rise>
            <li><span>Audit, credited toward the build</span><b>$50</b></li>
            <li><span>Automated agent</span><b>from $250</b></li>
            <li><span>Shopify store</span><b>from $250</b></li>
            <li><span>Custom website</span><b>from $350</b></li>
            <li><span>SaaS product</span><b>from $750</b></li>
            <li><span>Monthly retainer</span><b>$250/mo</b></li>
          </ul>
          <div className={styles.estimator} data-rise>
            <h3>Estimate your build</h3>
            <div className={styles.typeRow} role="group" aria-label="Build type">
              {Object.keys(base).map(t=>(<button key={t} aria-pressed={type===t} className={type===t?styles.typeOn:""} onClick={()=>setType(t)}>{t}</button>))}
            </div>
            <label className={styles.check}><input type="checkbox" checked={rush} onChange={e=>setRush(e.target.checked)}/> Rush — jump the queue (+40%)</label>
            <label className={styles.check}><input type="checkbox" checked={retainer} onChange={e=>setRetainer(e.target.checked)}/> Add monthly retainer ($250/mo)</label>
            <p className={styles.range} aria-live="polite">{range}</p>
            <p className={styles.note}>A range, not a quote. The fixed quote comes after the scope call. No payment is taken on this page.</p>
            <a className={styles.btn} href={claim}>Claim the January slot</a>
          </div>
        </div>
      </section>

      {/* 5 — About */}
      <section id="about" data-floor className={styles.floor}>
        <div className={styles.fdoors} aria-hidden="true"><div data-fdoor-l/><div data-fdoor-r/></div>
        <p className={styles.floorPlate} data-rise><b>5</b> About — the operator</p>
        <h2 className={styles.h2} data-rise>You talk to<br/>the builder.</h2>
        <p className={styles.lede} data-rise>No account manager, no handoff, no telephone game. The person on the scope call is the person who designs it, builds it and answers when it breaks.</p>
        <dl className={styles.profile} data-rise>
          <div><dt>Headline</dt><dd>Product Engineer for SaaS Founders</dd></div>
          <div><dt>Based</dt><dd>Faisalabad, Pakistan</dd></div>
          <div><dt>Timezone</dt><dd>PKT, UTC+5 — <span className={styles.clock}>{clock}</span> now</dd></div>
          <div><dt>Overlap</dt><dd>Full European day, US morning</dd></div>
          <div><dt>Languages</dt><dd>English · Urdu</dd></div>
          <div><dt>Availability</dt><dd>One slot, January 2027</dd></div>
          <div><dt>Response</dt><dd>Within one working day</dd></div>
          <div><dt>Tools</dt><dd>Next.js · TypeScript · Shopify · Stripe · Postgres</dd></div>
        </dl>
      </section>

      {/* 6 — Questions */}
      <section id="questions" data-floor className={styles.floor}>
        <div className={styles.fdoors} aria-hidden="true"><div data-fdoor-l/><div data-fdoor-r/></div>
        <p className={styles.floorPlate} data-rise><b>6</b> Questions — asked at the desk</p>
        <h2 className={styles.h2} data-rise>Straight answers.</h2>
        <div className={styles.faqs}>
          {faqs.map((f,i)=>(
            <article key={f.q} className={styles.faq} data-rise>
              <button aria-expanded={faq===i} onClick={()=>setFaq(faq===i?null:i)}><span>{f.q}</span><b aria-hidden="true">{faq===i?"−":"+"}</b></button>
              {faq===i && <p>{f.a}</p>}
            </article>
          ))}
        </div>
      </section>

      {/* R — Roof */}
      <footer id="roof" className={styles.roof}>
        <p className={styles.floorPlate}><b>R</b> Roof — top floor, one slot</p>
        <h2 className={styles.roofH}>The January slot<br/>is still open.</h2>
        <p className={styles.lede}>Tell me the outcome in one sentence. I reply within one working day with the next step and a date I can keep.</p>
        <div className={styles.ctaRow}>
          <a className={styles.btn} href={claim}>Claim the January slot</a>
          <button className={styles.btnGhost} onClick={copy}>{copied?"Copied":"Copy my email"}</button>
        </div>
        <p className={styles.emailLine}><a href={`mailto:${EMAIL}`}>{EMAIL}</a> · Faisalabad, PK · <span className={styles.clock}>{clock} PKT</span></p>
        <div className={styles.roofName} data-roofname aria-hidden="true">ZULFIQAR ALI</div>
        <p className={styles.colophon}>Version 27 · Concept builds labelled simulated throughout · One build at a time, shipped on the date agreed.</p>
      </footer>
    </div>
  );
}
