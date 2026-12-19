"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./AwardHome.module.css";

const EMAIL = "contact.zulfi3402135@icloud.com";
const builds = [
  { name:"Booking Agent", kind:"Automated agent", price:250, weeks:"1–2 weeks", role:"Design and build", tags:"Chat, calendar, reminders", problem:"A clinic taking bookings by phone, losing calls after hours.", call:"A chat that checks the real calendar, books, and sends a reminder the day before.", tone:"#d9d9d6" },
  { name:"SaaS Client Portal", kind:"SaaS product", price:750, weeks:"3–5 weeks", role:"Design and build", tags:"Accounts, billing, dashboard", problem:"Clients asking for invoices and files over email, one thread at a time.", call:"One login where each client sees their plan, invoices and files, nothing else.", tone:"#c8c8c4" },
  { name:"Shopify Storefront", kind:"Shopify store", price:250, weeks:"1–3 weeks", role:"Design and build", tags:"Catalogue, cart, checkout", problem:"A good product buried in a default theme that looks like every other store.", call:"Product pages built around one photograph and one decision at a time.", tone:"#e2e2de" },
  { name:"B2B SaaS Website", kind:"Website", price:350, weeks:"2–3 weeks", role:"Design and build", tags:"Pages, pricing, forms", problem:"A product with real users and a homepage that reads like a template.", call:"The product shown working on the first screen, pricing stated plainly.", tone:"#bdbdb8" },
  { name:"Support Agent", kind:"Automated agent", price:250, weeks:"1–2 weeks", role:"Design and build", tags:"Documents, chat, handoff", problem:"The same twenty questions answered by hand, every day.", call:"Answers drawn from the company's own documents, with a human handoff when unsure.", tone:"#d2d2ce" },
  { name:"Ops Dashboard", kind:"SaaS product", price:750, weeks:"3–5 weeks", role:"Design and build", tags:"Data, workflows, approvals", problem:"Work tracked across spreadsheets nobody trusts.", call:"One screen showing what is waiting, who owns it, and what changed today.", tone:"#c2c2be" },
];
const services = [
  { name:"Websites", from:350, time:"2–3 weeks", includes:"Design, build, copy structure, forms, launch checks" },
  { name:"SaaS products", from:750, time:"3–5 weeks", includes:"Accounts, dashboard, billing, admin, launch checks" },
  { name:"Automated agents", from:250, time:"1–2 weeks", includes:"Chat flow, calendar or documents, handoff, testing" },
  { name:"Shopify stores", from:250, time:"1–3 weeks", includes:"Theme build, product pages, cart, checkout setup" },
];
const faqs = [
  { q:"How does a project start?", a:"Send a message with what you want built. You get a fixed scope, a price and a ship date in writing before any work begins. A $50 audit is credited toward the build if you go ahead." },
  { q:"Are the builds on this page real client work?", a:"They are concept builds with simulated data, labelled that way on every card. They show the kind of product I build and how I think, without inventing clients or results." },
  { q:"Where are you based, and when do you reply?", a:"Faisalabad, Pakistan. I work across all time zones, so your working day is covered wherever you are. Replies land within minutes to one hour, in English or Urdu." },
  { q:"What do you need from me?", a:"One person who can make decisions, your content or a rough version of it, and access to the accounts the build touches. Everything else is handled here." },
  { q:"What happens after launch?", a:"A retainer at $250 a month covers fixes, small changes and a monthly check. Larger work is scoped and priced the same way as the first build." },
];
const packages = [
  { name:"Audit first", price:"$50", note:"credited to your build", time:"2 days", items:["Written scope and fixed price","Ship date in writing","What to cut, what to keep"] },
  { name:"Launch build", price:"From $250", note:"agent or Shopify store", time:"1–3 weeks", items:["Design and build by one person","Working link from week one","Launch checks on phone and desktop"] },
  { name:"Product build", price:"From $750", note:"SaaS product", time:"3–5 weeks", items:["Accounts, dashboard and billing","Admin view included","Handover note at launch"] },
  { name:"Care retainer", price:"$250/mo", note:"after launch", time:"Monthly", items:["Fixes and small changes","Monthly check of forms and pages","Replies within minutes to one hour"] },
];
const proof = [
  ["Fixed scope first","Price and ship date in writing before work starts. No open-ended billing."],
  ["Working link early","You see the real build in week one, not screenshots at the end."],
  ["Honest labels","Concept builds are stamped simulated data. No invented clients, reviews or earnings."],
  ["One person","Design, build and launch by Zulfiqar. No handoffs, no account manager."],
];
const terms = [
  ["Payment","Audit paid first and credited. Build price fixed in writing; payment schedule agreed before start. No payment is taken on this page."],
  ["Revisions","Two revision rounds inside the agreed scope. New scope is priced in writing before it is built."],
  ["Timeline","Ship date agreed at scope. If your content or access is late, the date moves by the same number of days."],
  ["Ownership","On final payment, the site, store or product and its content are yours. Third-party tools stay under their own licences."],
  ["Support","Launch fixes for defects are included for 14 days. Ongoing changes sit under the $250/mo retainer or a new fixed scope."],
];
const manifesto = "Most websites are decorated. The ones that earn are built like products: one clear offer, proof next to every promise, a price stated before the call, and a date that is kept.";

export default function AwardHome(){
  const root = useRef<HTMLDivElement>(null);
  const [open,setOpen]=useState<number|null>(0);
  const [faq,setFaq]=useState<number|null>(0);
  const [type,setType]=useState(0);
  const [rush,setRush]=useState(false);
  const [retainer,setRetainer]=useState(false);
  const [copied,setCopied]=useState(false);
  const [clock,setClock]=useState("");
  const [word,setWord]=useState(0);
  const [form,setForm]=useState({name:"",email:"",type:"Website",budget:"$350–$750",message:""});
  const [sent,setSent]=useState(false);
  useEffect(()=>{
    const tick=()=>setClock(new Date().toLocaleTimeString("en-GB",{timeZone:"Asia/Karachi",hour:"2-digit",minute:"2-digit",second:"2-digit"}));
    tick(); const id=setInterval(tick,1000); const wid=setInterval(()=>setWord(w=>(w+1)%4),2400); return ()=>{clearInterval(id);clearInterval(wid);};
  },[]);
  useEffect(()=>{
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx:any, lenis:any, raf=0;
    (async()=>{
      const gsap=(await import("gsap")).default;
      const {ScrollTrigger}=await import("gsap/ScrollTrigger");
      const Lenis=(await import("lenis")).default;
      gsap.registerPlugin(ScrollTrigger);
      lenis=new Lenis({lerp:0.09});
      lenis.on("scroll",ScrollTrigger.update);
      const loop=(t:number)=>{lenis.raf(t);raf=requestAnimationFrame(loop)};
      raf=requestAnimationFrame(loop);
      ctx=gsap.context(()=>{
        gsap.fromTo("[data-letter]",{yPercent:115},{yPercent:0,duration:1.1,stagger:0.045,ease:"power4.out",delay:0.15});
        gsap.to("[data-mega]",{letterSpacing:"0.04em",scale:0.96,opacity:0.25,ease:"none",scrollTrigger:{trigger:"[data-hero]",start:"top top",end:"bottom top",scrub:true}});
        gsap.fromTo("[data-hero-meta]",{opacity:0,y:24},{opacity:1,y:0,duration:0.9,stagger:0.12,ease:"power3.out",delay:0.7});
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach(el=>{
          gsap.fromTo(el,{opacity:0,y:48},{opacity:1,y:0,duration:1,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 86%"}});
        });
        gsap.fromTo("[data-word]",{opacity:0.14},{opacity:1,ease:"none",stagger:0.06,scrollTrigger:{trigger:"[data-manifesto]",start:"top 78%",end:"bottom 45%",scrub:true}});
        gsap.utils.toArray<HTMLElement>("[data-plate-visual]").forEach(el=>{
          gsap.fromTo(el,{scale:1.12},{scale:1,ease:"none",scrollTrigger:{trigger:el,start:"top bottom",end:"bottom top",scrub:true}});
        });
        gsap.utils.toArray<HTMLElement>("[data-heading]").forEach(el=>{
          gsap.fromTo(el,{yPercent:60,opacity:0},{yPercent:0,opacity:1,duration:1,ease:"power4.out",scrollTrigger:{trigger:el,start:"top 88%"}});
        });
        const track=document.querySelector<HTMLElement>("[data-track]");
        if(track && window.innerWidth>900){
          const dist=()=>Math.max(0,track.scrollWidth-window.innerWidth+80);
          gsap.to(track,{x:()=>-dist(),ease:"none",scrollTrigger:{trigger:"[data-work]",start:"top top",end:()=>"+="+dist(),scrub:1,pin:true,anticipatePin:1,invalidateOnRefresh:true}});
        }
        gsap.to("[data-progress]",{scaleX:1,ease:"none",scrollTrigger:{start:0,end:"max",scrub:0.3}});
        gsap.fromTo("[data-line]",{scaleX:0},{scaleX:1,ease:"none",scrollTrigger:{trigger:"[data-process]",start:"top 75%",end:"bottom 55%",scrub:true}});
        gsap.fromTo("[data-footname]",{xPercent:4},{xPercent:-4,ease:"none",scrollTrigger:{trigger:"[data-footer]",start:"top bottom",end:"bottom bottom",scrub:true}});
        gsap.fromTo("[data-work-progress]",{scaleX:0},{scaleX:1,ease:"none",scrollTrigger:{trigger:"[data-work]",start:"top top",end:"bottom top",scrub:true}});
        const cursor=document.querySelector<HTMLElement>("[data-cursor]");
        if(cursor && window.matchMedia("(pointer:fine)").matches){
          const cx=gsap.quickTo(cursor,"x",{duration:0.35,ease:"power3"}), cy=gsap.quickTo(cursor,"y",{duration:0.35,ease:"power3"});
          window.addEventListener("mousemove",e=>{cx(e.clientX);cy(e.clientY);});
          document.querySelectorAll("a,button").forEach(el=>{el.addEventListener("mouseenter",()=>gsap.to(cursor,{scale:3,opacity:0.35,duration:0.25}));el.addEventListener("mouseleave",()=>gsap.to(cursor,{scale:1,opacity:0.9,duration:0.25}));});
        }
        document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach(el=>{
          el.addEventListener("mousemove",e=>{const r=el.getBoundingClientRect();gsap.to(el,{x:(e.clientX-r.left-r.width/2)*0.25,y:(e.clientY-r.top-r.height/2)*0.35,duration:0.4,ease:"power3.out"});});
          el.addEventListener("mouseleave",()=>gsap.to(el,{x:0,y:0,duration:0.6,ease:"elastic.out(1,0.4)"}));
        });
        gsap.utils.toArray<HTMLElement>("[data-count]").forEach(el=>{
          const end=Number(el.dataset.count||0); const obj={v:0};
          gsap.to(obj,{v:end,duration:1.4,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 90%"},onUpdate:()=>{el.textContent=String(Math.round(obj.v))}});
        });
      },root);
    })();
    return ()=>{cancelAnimationFrame(raf); ctx?.revert(); lenis?.destroy();};
  },[]);
  const base=services[type].from;
  const low=Math.round(base*(rush?1.4:1));
  const high=Math.round(low*1.6);
  const mail=(subject:string,body="")=>`mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const copy=async()=>{try{await navigator.clipboard.writeText(EMAIL);setCopied(true);setTimeout(()=>setCopied(false),2000);}catch{}};
  const letters="ZULFIQAR".split("");
  const letters2="ALI".split("");
  return (
  <div ref={root} className={styles.page}>
    <a className={styles.skip} href="#work">Skip to work</a>
    <div data-progress className={styles.progress}/><div data-cursor className={styles.cursor} aria-hidden="true"/><div className={styles.grain} aria-hidden="true"/>
    <header className={styles.header}>
      <a href="#top" className={styles.brand}>Zulfiqar Ali</a>
      <nav className={styles.nav} aria-label="Main">
        <a href="#work">Work</a><a href="#services">Services</a><a href="#packages">Packages</a><a href="#rates">Rates</a><a href="#contact">Contact</a><a href="#about">About</a><a href="#questions">Questions</a>
      </nav>
      <p className={styles.avail}><span className={styles.availDot}/>Available now</p><div className={styles.headActions}>
        <a className={styles.btnGhost} href={mail("Message for Zulfiqar Ali")}>Message</a>
        <a className={styles.btn} data-magnetic href={mail("Start a project","What I want built:\n\nTimeline:\n\nBudget range:")}>Start a project</a>
      </div>
    </header>

    <section id="top" data-hero className={styles.hero}>
      <div className={styles.heroTop}>
        <p data-hero-meta>Full-stack product builder</p>
        <p data-hero-meta>Faisalabad, Pakistan — {clock} PKT</p>
      </div>
      <h1 data-mega className={styles.mega} aria-label="Zulfiqar Ali">
        <span className={styles.line}>{letters.map((l,i)=><span key={i} className={styles.mask}><span data-letter className={styles.letter}>{l}</span></span>)}</span>
        <span className={styles.line}>{letters2.map((l,i)=><span key={i} className={styles.mask}><span data-letter className={`${styles.letter} ${styles.outline}`}>{l}</span></span>)}<span className={styles.mask}><span data-letter className={styles.letter}>.</span></span></span>
      </h1>
      <div className={styles.heroBottom}>
        <p data-hero-meta className={styles.lede}>I build <span key={word} className={styles.rotator}>{["websites","SaaS products","automated agents","Shopify stores"][word]}</span> — designed and built by one person, to a fixed scope, shipped on the date agreed.</p>
        <div data-hero-meta className={styles.heroActions}>
          <a className={styles.btnBig} data-magnetic href={mail("Start a project","What I want built:\n\nTimeline:\n\nBudget range:")}>Start a project</a>
          <a className={styles.btnGhostBig} href="#work">See the builds</a>
        </div>
      </div>
      <p data-hero-meta className={styles.clarity}>Websites from $350 · SaaS from $750 · Agents and Shopify from $250 · Audit $50, credited</p>
      <p className={styles.scrollCue} aria-hidden="true">Scroll</p><dl className={styles.strip}>
        <div><dt>Location</dt><dd>Faisalabad, Pakistan</dd></div>
        <div><dt>Languages</dt><dd>English and Urdu</dd></div>
        <div><dt>Timezone</dt><dd>Available in all time zones</dd></div>
        <div><dt>Replies</dt><dd>Within minutes to one hour</dd></div>
        <div><dt>Projects</dt><dd>From $250</dd></div>
      </dl>
    </section>

    <div className={styles.marquee} aria-hidden="true"><div className={styles.marqueeInner}>
      {Array.from({length:2}).map((_,k)=><span key={k}>Websites&nbsp;&nbsp;·&nbsp;&nbsp;SaaS products&nbsp;&nbsp;·&nbsp;&nbsp;Automated agents&nbsp;&nbsp;·&nbsp;&nbsp;Shopify stores&nbsp;&nbsp;·&nbsp;&nbsp;</span>)}
    </div></div>

    <section data-manifesto className={styles.manifesto}>
      <p>{manifesto.split(" ").map((w,i)=><span key={i} data-word>{w} </span>)}</p>
      <div className={styles.stats}>
        <div><strong>$<span data-count="50">50</span></strong><span>audit, credited to your build</span></div>
        <div><strong><span data-count="6">6</span></strong><span>concept builds below, labelled honestly</span></div>
        <div><strong><span data-count="1">1</span></strong><span>builder on your project, start to ship</span></div>
        <div><strong><span data-count="4">4</span></strong><span>services, each with a stated starting price</span></div>
      </div>
    </section>

    <section id="work" data-work className={styles.work}>
      <div className={styles.workHead} data-reveal>
        <h2 data-heading>Selected builds</h2>
        <p>Concept builds with simulated data. Press one to open it.</p>
      </div>
      <div className={styles.trackWrap}><div data-track className={styles.track}>
        {builds.map((b,i)=>(
          <article key={b.name} className={styles.plate} style={{background:b.tone}}>
            <button className={styles.plateBtn} aria-expanded={open===i} onClick={()=>setOpen(open===i?null:i)}>
              <span className={styles.plateKind}>{b.kind}</span>
              <span className={styles.plateName}>{b.name}</span>
              <span className={styles.plateMeta}>From ${b.price} — {b.weeks}</span>
              <span className={styles.plateVisual} aria-hidden="true"><span data-plate-visual data-kind={b.kind} className={styles.plateArt}><i/><i/><i/><b>{b.name}</b></span></span>
              <span className={styles.stamp}>Concept build, simulated data</span>
            </button>
            <div className={open===i?styles.plateBodyOpen:styles.plateBodyClosed}><div className={styles.plateBody}>
              <p><strong>The problem.</strong> {b.problem}</p>
              <p><strong>The call.</strong> {b.call}</p>
              <p className={styles.plateFoot}>{b.role} — {b.tags}</p>
            </div></div>
          </article>
        ))}
      </div></div><div className={styles.workProgress}><div data-work-progress/></div>
    </section>

    <section id="services" className={styles.section}>
      <h2 data-heading data-reveal>Services</h2>
      <div className={styles.rows}>
        {services.map((s,i)=>(
          <a key={s.name} data-reveal className={styles.row} href={mail(`Start a project: ${s.name}`,"What I want built:\n\nTimeline:")}>
            <span className={styles.rowName}>{s.name}</span>
            <span className={styles.rowInc}>{s.includes}</span>
            <span className={styles.rowTime}>{s.time}</span>
            <span className={styles.rowPrice}>From ${s.from}</span>
          </a>
        ))}
      </div>
    </section>

    <section data-process className={styles.section}>
      <h2 data-heading data-reveal>How a build runs</h2>
      <div className={styles.lineWrap}><div data-line className={styles.lineBar}/></div>
      <ol className={styles.steps}>
        {[["Scope","Fixed scope, price and ship date in writing before work starts."],
          ["Build","Design and build in the open, with a working link from the first week."],
          ["Check","Tested on phones and desktops, forms and payments checked end to end."],
          ["Ship","Launched on the date agreed, with a handover note you can keep."]].map(([t,d])=>(
          <li key={t} data-reveal><h3>{t}</h3><p>{d}</p></li>
        ))}
      </ol>
    </section>

    
    <section id="proof" className={styles.section}>
      <h2 data-heading data-reveal>Proof, without inventing any</h2>
      <p data-reveal className={styles.aboutLede}>No client logos, reviews or earnings are stated here. What you can check before paying: a fixed scope, a working link in week one, and concept builds labelled simulated data.</p>
      <div className={styles.proofGrid}>{proof.map(([t,d])=>(<article key={t} data-reveal className={styles.proofCard}><h3>{t}</h3><p>{d}</p></article>))}</div>
    </section>

    <section id="packages" className={styles.section}>
      <h2 data-heading data-reveal>Packages</h2>
      <div className={styles.packGrid}>{packages.map(pk=>(
        <article key={pk.name} data-reveal className={styles.pack}>
          <h3>{pk.name}</h3><p className={styles.packPrice}>{pk.price}</p><p className={styles.packNote}>{pk.note} — {pk.time}</p>
          <ul>{pk.items.map(i=><li key={i}>{i}</li>)}</ul>
          <a className={styles.packBtn} href={mail(`Start a project: ${pk.name}`,"What I want built:\n\nTimeline:")}>Start a project</a>
        </article>))}</div>
    </section>

    <section id="rates" className={styles.dark}>
      <div className={styles.darkInner}>
        <div data-reveal>
          <h2 data-heading>Rates, stated plainly</h2>
          <ul className={styles.rates}>
            <li><span>Audit</span><strong>$50, credited</strong></li>
            <li><span>Automated agent</span><strong>From $250</strong></li>
            <li><span>Shopify store</span><strong>From $250</strong></li>
            <li><span>Website</span><strong>From $350</strong></li>
            <li><span>SaaS product</span><strong>From $750</strong></li>
            <li><span>Retainer</span><strong>$250 / month</strong></li>
          </ul>
        </div>
        <div data-reveal className={styles.estimator}>
          <h3>Price your build</h3>
          <div className={styles.chips} role="group" aria-label="Build type">
            {services.map((s,i)=><button key={s.name} aria-pressed={type===i} className={type===i?styles.chipOn:styles.chip} onClick={()=>setType(i)}>{s.name}</button>)}
          </div>
          <label className={styles.toggle}><input type="checkbox" checked={rush} onChange={e=>setRush(e.target.checked)}/> Rush delivery (+40%)</label>
          <label className={styles.toggle}><input type="checkbox" checked={retainer} onChange={e=>setRetainer(e.target.checked)}/> Add monthly retainer ($250/mo)</label>
          <p className={styles.estimate} aria-live="polite">${low}–${high}{retainer?" + $250/mo":""}<span>{services[type].time} to ship, fixed price agreed after scope</span></p>
          <a className={styles.btnLight} href={mail(`Start a project: ${services[type].name}`,`Estimate shown: $${low}-$${high}${retainer?" plus $250/mo retainer":""}${rush?", rush":""}\n\nWhat I want built:`)}>Start a project</a>
          <p className={styles.fine}>No payment on this page. The fixed price is agreed in writing first.</p>
        </div>
      </div>
    </section>

    <section id="about" className={styles.section}>
      <h2 data-heading data-reveal>About</h2>
      <p data-reveal className={styles.aboutLede}>One builder. No handoffs. You talk to the person designing and building your product, from the first message to launch day.</p>
      <dl className={styles.profile} data-reveal>
        <div><dt>Name</dt><dd>Zulfiqar Ali</dd></div>
        <div><dt>Title</dt><dd>Full-stack product builder for websites, SaaS products, automated agents and Shopify stores</dd></div>
        <div><dt>Location</dt><dd>Faisalabad, Pakistan</dd></div>
        <div><dt>Languages</dt><dd>English and Urdu</dd></div>
        <div><dt>Timezone</dt><dd>Pakistan time, UTC+5 — {clock} now</dd></div>
        <div><dt>Availability</dt><dd>All time zones</dd></div>
        <div><dt>Response time</dt><dd>Within minutes to one hour</dd></div>
        <div><dt>Starting price</dt><dd>Projects from $250</dd></div>
        <div><dt>Tools</dt><dd>Next.js, TypeScript, Shopify, GSAP</dd></div>
        <div><dt>Booking</dt><dd>New projects now</dd></div>
      </dl>
    </section>

    <section id="questions" className={styles.section}>
      <h2 data-heading data-reveal>Questions</h2>
      {faqs.map((f,i)=>(
        <div key={f.q} className={styles.faq} data-reveal>
          <button aria-expanded={faq===i} onClick={()=>setFaq(faq===i?null:i)}>{f.q}<span>{faq===i?"−":"+"}</span></button>
          <div className={faq===i?styles.faqOpen:styles.faqClosed}><p>{f.a}</p></div>
        </div>
      ))}
    </section>

    
    <section id="terms" className={styles.section}>
      <h2 data-heading data-reveal>Terms, in plain words</h2>
      <dl className={styles.terms}>{terms.map(([t,d])=>(<div key={t} data-reveal><dt>{t}</dt><dd>{d}</dd></div>))}</dl>
    </section>

    <section id="contact" className={styles.dark}><div className={styles.darkInner}>
      <div data-reveal><h2 data-heading>Start a project</h2>
      <p className={styles.contactLede}>Tell me what you want built. Replies within minutes to one hour, in English or Urdu, in any time zone. Faisalabad, Pakistan — {clock} PKT now.</p>
      <p className={styles.contactLede}>Prefer email? <button className={styles.copyInline} onClick={copy}>{copied?"Copied":EMAIL}</button></p></div>
      <form data-reveal className={styles.form} onSubmit={e=>{e.preventDefault();setSent(true);window.location.href=mail(`Start a project: ${form.type}`,`Name: ${form.name}\nEmail: ${form.email}\nBuild type: ${form.type}\nBudget: ${form.budget}\n\nWhat I want built:\n${form.message}`);}}>
        <label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} autoComplete="name"/></label>
        <label>Your email<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} autoComplete="email"/></label>
        <label>Build type<select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option>Website</option><option>SaaS product</option><option>Automated agent</option><option>Shopify store</option><option>Not sure yet</option></select></label>
        <label>Budget<select value={form.budget} onChange={e=>setForm({...form,budget:e.target.value})}><option>$250–$350</option><option>$350–$750</option><option>$750–$1,500</option><option>Over $1,500</option></select></label>
        <label className={styles.formWide}>What do you want built?<textarea required rows={5} value={form.message} onChange={e=>setForm({...form,message:e.target.value})} placeholder="One or two sentences is enough to start."/></label>
        <button className={styles.btnLight} type="submit">Send by email</button>
        <p className={styles.fine} aria-live="polite">{sent?"Your email app should open with the message ready to send.":"Opens your email app with everything filled in. No payment on this page."}</p>
      </form>
    </div></section>

    <footer data-footer className={styles.footer}>
      <p className={styles.footLede} data-reveal>Tell me what you want built.</p>
      <div className={styles.footActions} data-reveal>
        <a className={styles.btnLight} href={mail("Start a project","What I want built:\n\nTimeline:\n\nBudget range:")}>Start a project</a>
        <a className={styles.btnOutlineLight} href={mail("Message for Zulfiqar Ali")}>Message</a>
        <button className={styles.btnOutlineLight} onClick={copy}>{copied?"Copied":EMAIL}</button>
      </div>
      <div className={styles.footNameWrap}><p data-footname className={styles.footName}>ZULFIQAR ALI</p></div>
      <p className={styles.colophon}>Version 37 — Zulfiqar Ali, Faisalabad, Pakistan. Concept builds shown with simulated data.</p>
    </footer>
  </div>);
}
