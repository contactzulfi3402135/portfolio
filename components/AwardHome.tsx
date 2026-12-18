"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./AwardHome.module.css";

const EMAIL = "contact.zulfi3402135@icloud.com";

const works = [
  { n:"01", title:"The phone answers itself", kind:"Automated agent", role:"Design + build", tags:["Booking","Calendar","Call log","Reminders"], price:"from $250", weeks:"1–3 weeks", problem:"Calls arrive after closing. The owner hears about them the next morning, if at all.", decision:"One number, one calendar, one short list of answers. Anything outside that list goes to a person, with the caller's words attached.", gives:["Booking flow","Calendar sync","Call log","Handoff rules"], hue:"#7C2D5E", soft:"#F3D9E4" },
  { n:"02", title:"One door for every client", kind:"SaaS portal", role:"Design + build", tags:["Accounts","Billing","Files","Support"], price:"from $750", weeks:"3–5 weeks", problem:"Clients ask for invoices in chat, files by email, and updates wherever they last saw you.", decision:"A single signed-in room: plan, invoices, files, messages. Nothing important lives in a chat thread.", gives:["Client accounts","Plans + checkout","Invoices","File room"], hue:"#274156", soft:"#D7E3EC" },
  { n:"03", title:"A shop with a short walk to payment", kind:"Shopify store", role:"Design + build", tags:["Storefront","Checkout","Search","Speed"], price:"from $250", weeks:"1–3 weeks", problem:"Good products, buried. Three taps to find a price, five more to pay.", decision:"Price on the first screen, filters that match how people shop, checkout kept plain and fast.", gives:["Storefront","Product pages","Filters","Checkout setup"], hue:"#8A5A12", soft:"#F6E3BC" },
  { n:"04", title:"One claim, said plainly", kind:"Website", role:"Design + build", tags:["Copy","Layout","Forms","Search basics"], price:"from $350", weeks:"1–2 weeks", problem:"The homepage lists everything the firm does and gives a visitor no reason to stay.", decision:"Pick the strongest claim. Put proof beside it. Cut the rest until the page can be read in one sitting.", gives:["Homepage","Service pages","Contact form","Basic search setup"], hue:"#31572C", soft:"#DCE8D2" },
  { n:"05", title:"Answers with their sources showing", kind:"Support agent", role:"Design + build", tags:["Documents","Citations","Handoff","Checks"], price:"from $250", weeks:"1–3 weeks", problem:"Support repeats the same answers, and nobody can tell where an answer came from.", decision:"Every reply points at the document it used. No source, no answer — it hands over instead.", gives:["Document search","Cited replies","Handoff","Answer checks"], hue:"#5B3A8E", soft:"#E2D8F5" },
  { n:"06", title:"The morning list, already sorted", kind:"Ops dashboard", role:"Design + build", tags:["Queues","Approvals","Reports","Alerts"], price:"from $750", weeks:"3–5 weeks", problem:"Work sits in five tools. The day starts with hunting, not doing.", decision:"One queue, ordered by what costs money if it waits. Approvals take one tap and leave a record.", gives:["Work queue","Approvals","Daily report","Alerts"], hue:"#8E2F2F", soft:"#F2D5D0" },
];

const services = [
  { name:"Automated agent", price:"from $250", time:"1–3 weeks", includes:"Booking or support flow, calendar or document hookup, handoff rules, a log you can read." },
  { name:"Shopify store", price:"from $250", time:"1–3 weeks", includes:"Storefront, product pages, filters, checkout setup, speed pass." },
  { name:"Website", price:"from $350", time:"1–2 weeks", includes:"Homepage, service pages, contact form, basic search setup, phone layout checked." },
  { name:"SaaS product", price:"from $750", time:"3–5 weeks", includes:"Accounts, billing, core screens, admin view, launch checklist." },
];

const diary = [
  { day:"Day 0", head:"The audit", text:"You send the problem. I reply with what I would build, what I would leave out, and a fixed price. $50, taken off the build if we go ahead." },
  { day:"Week 1", head:"The shape", text:"Screens and words first, on paper you can mark up. No code until the shape is agreed." },
  { day:"Build", head:"One thing at a time", text:"You get a working link early and often. One build slot means your project is the only one open." },
  { day:"Ship", head:"The date agreed", text:"Launch, a short handover note, and fixes for anything that breaks in the first days. Then the retainer, if you want it: $250 a month." },
];

const faqs = [
  { q:"Where are you, and when do you work?", a:"Faisalabad, Pakistan. PKT, UTC+5. That overlaps the European working day and the US morning, so replies land inside your day, not after it." },
  { q:"Which languages?", a:"English and Urdu. Client work runs in English." },
  { q:"How fast do you reply?", a:"Within one working day. Usually sooner." },
  { q:"What does the price cover?", a:"The fixed scope agreed after the audit: design, build, launch, and early fixes. Extras get priced before they get built, never after." },
  { q:"Are the projects on this page real client work?", a:"No. They are concept builds with simulated data, labelled that way on purpose. They show how I think and what I ship, without inventing clients." },
  { q:"Why one slot?", a:"One build at a time is how the date stays honest. January 2027 has one slot. When it is taken, the next opening gets named here." },
];

const contents = [
  { label:"The profile", href:"#profile", page:"04" },
  { label:"Selected work", href:"#work", page:"08" },
  { label:"Services, priced", href:"#services", page:"22" },
  { label:"How a build runs", href:"#process", page:"26" },
  { label:"Rates + estimator", href:"#rates", page:"30" },
  { label:"Letters — questions", href:"#letters", page:"34" },
  { label:"Colophon + contact", href:"#contact", page:"36" },
];

function Plate({ i, hue, soft }: { i:number; hue:string; soft:string }) {
  return (
    <svg viewBox="0 0 640 420" role="img" aria-label="Concept build plate, simulated data" className={styles.plateSvg}>
      <rect width="640" height="420" fill={soft}/>
      <circle cx={500 - i*36} cy={92 + i*14} r="118" fill={hue} opacity="0.88"/>
      <rect x="52" y="54" width={300 - i*18} height="18" fill="#21142B"/>
      <rect x="52" y="92" width={210 + i*22} height="10" fill="#21142B" opacity="0.55"/>
      <rect x="52" y="116" width={160 + i*12} height="10" fill="#21142B" opacity="0.35"/>
      {Array.from({length:5}).map((_,r)=>(
        <g key={r}>
          <rect x="52" y={176+r*40} width="420" height="26" fill="#FFFDF8" opacity={0.92-r*0.1}/>
          <circle cx="72" cy={189+r*40} r="7" fill={hue}/>
          <rect x="92" y={184+r*40} width={190+((r*53+i*29)%150)} height="9" fill="#21142B" opacity="0.7"/>
          <rect x="430" y={184+r*40} width="26" height="9" fill={hue}/>
        </g>
      ))}
      <text x="52" y="398" fontFamily="Georgia,serif" fontStyle="italic" fontSize="24" fill="#21142B">fig. {i+1} — simulated</text>
    </svg>
  );
}

export default function AwardHome(){
  const root = useRef<HTMLDivElement>(null);
  const [clock,setClock] = useState("");
  const [openWork,setOpenWork] = useState<number|null>(0);
  const [openFaq,setOpenFaq] = useState<number|null>(0);
  const [copied,setCopied] = useState(false);
  const [kind,setKind] = useState(0);
  const [rush,setRush] = useState(false);
  const [retainer,setRetainer] = useState(false);
  const [folio,setFolio] = useState("04");

  useEffect(()=>{
    const tick=()=>setClock(new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false,timeZone:"Asia/Karachi"}).format(new Date()));
    tick(); const id=setInterval(tick,1000); return ()=>clearInterval(id);
  },[]);

  useEffect(()=>{
    let ctx:any, lenis:any, raf=0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(reduced) return;
    (async()=>{
      const gsapMod = await import("gsap");
      const stMod = await import("gsap/ScrollTrigger");
      const lenisMod = await import("lenis");
      const gsap = gsapMod.default; const ScrollTrigger = stMod.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);
      lenis = new lenisMod.default({ lerp:0.09, smoothWheel:true });
      lenis.on("scroll", ScrollTrigger.update);
      const loop=(t:number)=>{ lenis.raf(t); raf=requestAnimationFrame(loop); };
      raf=requestAnimationFrame(loop);
      ctx = gsap.context(()=>{
        gsap.fromTo("[data-cover-line]",{yPercent:115,rotate:2},{yPercent:0,rotate:0,duration:1.15,stagger:0.12,ease:"power4.out",delay:0.1});
        gsap.fromTo("[data-cover-fade]",{y:26,opacity:0},{y:0,opacity:1,duration:0.9,stagger:0.09,ease:"power3.out",delay:0.55});
        gsap.to("[data-cover-plate]",{yPercent:10,rotate:-1.5,ease:"none",scrollTrigger:{trigger:"[data-cover]",start:"top top",end:"bottom top",scrub:true}});
        gsap.to("[data-cover-title]",{yPercent:-8,opacity:0.25,ease:"none",scrollTrigger:{trigger:"[data-cover]",start:"top top",end:"bottom top",scrub:true}});
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach(el=>{
          gsap.fromTo(el,{y:44,opacity:0},{y:0,opacity:1,duration:0.95,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 86%"}});
        });
        gsap.utils.toArray<HTMLElement>("[data-plate]").forEach(el=>{
          gsap.fromTo(el,{clipPath:"inset(0 0 100% 0)"},{clipPath:"inset(0 0 0% 0)",duration:1.2,ease:"power4.inOut",scrollTrigger:{trigger:el,start:"top 82%"}});
          const inner=el.querySelector("[data-plate-inner]");
          if(inner) gsap.fromTo(inner,{yPercent:-7,scale:1.08},{yPercent:7,scale:1.08,ease:"none",scrollTrigger:{trigger:el,start:"top bottom",end:"bottom top",scrub:true}});
        });
        gsap.utils.toArray<HTMLElement>("[data-rule]").forEach(el=>{
          gsap.fromTo(el,{scaleX:0},{scaleX:1,duration:1.1,ease:"power3.inOut",scrollTrigger:{trigger:el,start:"top 88%"}});
        });
        gsap.utils.toArray<HTMLElement>("[data-word]").forEach((el,i)=>{
          gsap.fromTo(el,{opacity:0.14},{opacity:1,ease:"none",scrollTrigger:{trigger:el.parentElement,start:"top 78%",end:"bottom 45%",scrub:true},delay:i*0.01});
        });
        gsap.to("[data-badge]",{rotate:360,duration:16,repeat:-1,ease:"none"});
        gsap.to("[data-progress]",{scaleX:1,ease:"none",scrollTrigger:{start:0,end:"max",scrub:0.3}});
        gsap.utils.toArray<HTMLElement>("[data-section]").forEach(el=>{
          ScrollTrigger.create({trigger:el,start:"top 55%",end:"bottom 55%",onToggle:s=>{ if(s.isActive) setFolio(el.dataset.section||"04"); }});
        });
        gsap.utils.toArray<HTMLElement>("[data-magnetic]").forEach(el=>{
          const xTo=gsap.quickTo(el,"x",{duration:0.4,ease:"power3"}), yTo=gsap.quickTo(el,"y",{duration:0.4,ease:"power3"});
          el.addEventListener("mousemove",(e:MouseEvent)=>{ const r=el.getBoundingClientRect(); xTo((e.clientX-r.left-r.width/2)*0.28); yTo((e.clientY-r.top-r.height/2)*0.28); });
          el.addEventListener("mouseleave",()=>{ xTo(0); yTo(0); });
        });
      }, root);
    })();
    return ()=>{ cancelAnimationFrame(raf); if(lenis) lenis.destroy(); if(ctx) ctx.revert(); };
  },[]);

  const estimate = useMemo(()=>{
    const base=[250,250,350,750][kind];
    const low=Math.round(base*(rush?1.35:1));
    const high=Math.round(base*(rush?1.8:1.45));
    return {low,high};
  },[kind,rush]);

  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent("January 2027 slot — "+services[kind].name)}&body=${encodeURIComponent(`Hello Zulfiqar,\n\nI want the January 2027 slot for: ${services[kind].name}.\nEstimator range: $${estimate.low}–$${estimate.high}${rush?" (rush)":""}${retainer?", plus retainer $250/mo":""}.\nAudit first: $50, credited.\n\nMy problem, in two lines:\n`)}`;

  const copyEmail = async()=>{ try{ await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(()=>setCopied(false),2200);}catch{} };

  return (
    <div ref={root} className={styles.page}>
      <a className={styles.skip} href="#work">Skip to work</a>
      <div className={styles.progress} data-progress aria-hidden="true"/>
      <header className={styles.masthead}>
        <a href="#top" className={styles.brand}>Zulfiqar <em>Ali</em></a>
        <p className={styles.mastMeta}>Version 19 · Faisalabad, Pakistan · {clock} PKT</p>
        <nav aria-label="Sections" className={styles.mastNav}>
          <a href="#work">Work</a><a href="#services">Services</a><a href="#rates">Rates</a>
        </nav>
        <a href="#rates" data-magnetic className={styles.claimBtn}>Claim the January slot</a>
      </header>
      <div className={styles.folio} aria-hidden="true">p. {folio}</div>

      <main id="top">
        {/* COVER */}
        <section data-cover className={styles.cover} aria-label="Cover">
          <p data-cover-fade className={styles.kicker}>Product Engineer for SaaS Founders — one build at a time</p>
          <h1 data-cover-title className={styles.coverTitle}>
            <span className={styles.lineMask}><span data-cover-line>Built like</span></span>
            <span className={styles.lineMask}><span data-cover-line>an <em>editor</em> cuts:</span></span>
            <span className={styles.lineMask}><span data-cover-line>nothing spare.</span></span>
          </h1>
          <div className={styles.coverGrid}>
            <div data-cover-fade className={styles.coverIntro}>
              <p><span className={styles.drop}>I</span> build SaaS products, automated agents, websites and Shopify stores for founders who need customers, not prototypes. Fixed scope. One build slot at a time. Shipped on the date agreed.</p>
              <p className={styles.byline}>By Zulfiqar Ali · Faisalabad · English / Urdu · Replies within one working day</p>
              <div className={styles.coverCtas}>
                <a href="#rates" data-magnetic className={styles.primary}>Start with the $50 audit</a>
                <a href="#work" className={styles.textLink}>Read the work ↓</a>
              </div>
            </div>
            <figure data-cover-plate className={styles.coverPlate}>
              <Plate i={1} hue="#7C2D5E" soft="#F3D9E4"/>
              <figcaption>Cover plate — concept build, simulated data. No invented clients, anywhere in this issue.</figcaption>
              <span data-badge className={styles.badge} aria-hidden="true">ONE SLOT · JAN 2027 · ONE SLOT · JAN 2027 ·</span>
            </figure>
            <aside data-cover-fade className={styles.coverLines} aria-label="In this issue">
              <h2>In this issue</h2>
              <ul>
                <li><strong>One slot.</strong> January 2027, then the door closes.</li>
                <li><strong>Beginner prices, said out loud.</strong> Audit $50, credited. Builds from $250.</li>
                <li><strong>Six concept builds,</strong> labelled simulated, judged on the thinking.</li>
              </ul>
            </aside>
          </div>
        </section>

        {/* CONTENTS */}
        <section className={styles.contents} aria-label="Contents">
          <div data-rule className={styles.rule}/>
          <h2 data-reveal className={styles.sectionHead}>Contents</h2>
          <ol className={styles.toc}>
            {contents.map(c=>(
              <li key={c.href} data-reveal>
                <a href={c.href}><span>{c.label}</span><span className={styles.leader} aria-hidden="true"/><span>{c.page}</span></a>
              </li>
            ))}
          </ol>
        </section>

        {/* PROFILE */}
        <section id="profile" data-section="04" className={styles.profile}>
          <p data-reveal className={styles.folioLabel}>The profile — p. 04</p>
          <h2 data-reveal className={styles.bigHead}>One builder.<br/><em>No handoffs.</em></h2>
          <div className={styles.profileGrid}>
            <div data-reveal className={styles.profileText}>
              <p>You talk to the person who designs it, builds it, and answers for the date. No account manager passing notes. No junior handed your project after the call.</p>
              <p>I am early in this trade and I price like it. What you get for that: full attention on one build, plain words about scope, and work you can inspect before you pay for the rest.</p>
              <blockquote>“Fixed scope, one slot, shipped on the date agreed — or I tell you early why not.”</blockquote>
            </div>
            <dl data-reveal className={styles.factBox}>
              <div><dt>Headline</dt><dd>Product Engineer for SaaS Founders</dd></div>
              <div><dt>Location</dt><dd>Faisalabad, Pakistan</dd></div>
              <div><dt>Timezone</dt><dd>PKT UTC+5 · {clock} now</dd></div>
              <div><dt>Overlap</dt><dd>Europe day · US morning</dd></div>
              <div><dt>Languages</dt><dd>English · Urdu</dd></div>
              <div><dt>Rate</dt><dd>Builds from $250 · Audit $50</dd></div>
              <div><dt>Availability</dt><dd>One slot — January 2027</dd></div>
              <div><dt>Response</dt><dd>Within one working day</dd></div>
              <div><dt>Tools</dt><dd>Next.js · TypeScript · React · Shopify · GSAP motion</dd></div>
            </dl>
          </div>
          <p className={styles.scrubLine} aria-label="SaaS products, automated agents, websites, Shopify stores">
            {"SaaS products. Automated agents. Websites. Shopify stores. One at a time.".split(" ").map((w,i)=><span key={i} data-word>{w} </span>)}
          </p>
        </section>

        {/* WORK */}
        <section id="work" data-section="08" className={styles.work}>
          <p data-reveal className={styles.folioLabel}>Selected work — p. 08 · Concept builds, simulated data</p>
          <h2 data-reveal className={styles.bigHead}>Six builds,<br/><em>judged on the thinking.</em></h2>
          {works.map((w,i)=>(
            <article key={w.n} className={`${styles.spread} ${i%2?styles.spreadFlip:""}`}>
              <figure data-plate className={styles.spreadPlate}>
                <div data-plate-inner><Plate i={i} hue={w.hue} soft={w.soft}/></div>
                <figcaption>Fig. {w.n} — {w.kind}. Concept build, simulated data.</figcaption>
              </figure>
              <div data-reveal className={styles.spreadText}>
                <p className={styles.spreadMeta}>{w.n} · {w.kind} · {w.weeks} · {w.price}</p>
                <h3>{w.title}</h3>
                <p className={styles.roleLine}>Role: {w.role} — {w.tags.join(" · ")}</p>
                <p><strong>The problem.</strong> {w.problem}</p>
                <button className={styles.expandBtn} aria-expanded={openWork===i} onClick={()=>setOpenWork(openWork===i?null:i)}>
                  {openWork===i?"Close the notes −":"Read the decision +"}
                </button>
                {openWork===i && (
                  <div className={styles.decision}>
                    <p><strong>The decision.</strong> {w.decision}</p>
                    <ul>{w.gives.map(g=><li key={g}>{g}</li>)}</ul>
                  </div>
                )}
              </div>
            </article>
          ))}
        </section>

        {/* SERVICES */}
        <section id="services" data-section="22" className={styles.services}>
          <p data-reveal className={styles.folioLabel}>Services, priced — p. 22</p>
          <h2 data-reveal className={styles.bigHead}>The rate card,<br/><em>without the fog.</em></h2>
          <div className={styles.rateTable} role="table" aria-label="Services and prices">
            {services.map((s,i)=>(
              <div key={s.name} data-reveal className={styles.rateRow} role="row">
                <span className={styles.rateNum}>{String(i+1).padStart(2,"0")}</span>
                <div><h3>{s.name}</h3><p>{s.includes}</p></div>
                <span className={styles.rateTime}>{s.time}</span>
                <strong className={styles.ratePrice}>{s.price}</strong>
              </div>
            ))}
            <div data-reveal className={styles.rateRow}>
              <span className={styles.rateNum}>05</span>
              <div><h3>Retainer</h3><p>Fixes, small features, and a person who already knows the build.</p></div>
              <span className={styles.rateTime}>Monthly</span>
              <strong className={styles.ratePrice}>$250/mo</strong>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section id="process" data-section="26" className={styles.process}>
          <p data-reveal className={styles.folioLabel}>How a build runs — p. 26</p>
          <h2 data-reveal className={styles.bigHead}>A diary,<br/><em>not a funnel.</em></h2>
          <div className={styles.diaryGrid}>
            {diary.map(d=>(
              <article key={d.day} data-reveal className={styles.diaryEntry}>
                <p className={styles.diaryDay}>{d.day}</p>
                <h3>{d.head}</h3>
                <p>{d.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* RATES / ESTIMATOR */}
        <section id="rates" data-section="30" className={styles.rates}>
          <p data-reveal className={styles.folioLabel}>Rates + estimator — p. 30</p>
          <div className={styles.ratesGrid}>
            <div data-reveal>
              <h2 className={styles.bigHead}>Beginner prices.<br/><em>Senior habits.</em></h2>
              <p className={styles.ratesCopy}>Audit $50, credited toward the build. Agent and Shopify from $250. Website from $350. SaaS from $750. Retainer $250 a month. The estimator gives a range; the audit fixes the number in writing before code starts.</p>
              <p className={styles.ratesCopy}>No payment now. The slot is yours once the date is agreed in writing.</p>
            </div>
            <form data-reveal className={styles.coupon} onSubmit={e=>e.preventDefault()} aria-label="Estimate your build">
              <p className={styles.couponHead}>Cut here — estimate slip · Version 19</p>
              <label>Build type
                <select value={kind} onChange={e=>setKind(Number(e.target.value))}>
                  {services.map((s,i)=><option key={s.name} value={i}>{s.name} — {s.price}</option>)}
                </select>
              </label>
              <label className={styles.check}><input type="checkbox" checked={rush} onChange={e=>setRush(e.target.checked)}/> Rush — sooner than the usual window</label>
              <label className={styles.check}><input type="checkbox" checked={retainer} onChange={e=>setRetainer(e.target.checked)}/> Add retainer after launch — $250/mo</label>
              <p className={styles.estimate} aria-live="polite">${estimate.low}–${estimate.high}{retainer?" + $250/mo":""}</p>
              <a href={mail} data-magnetic className={styles.primary}>Send this estimate — claim January</a>
              <p className={styles.couponNote}>Opens your email with the details filled in. Audit first: $50, credited.</p>
            </form>
          </div>
        </section>

        {/* LETTERS */}
        <section id="letters" data-section="34" className={styles.letters}>
          <p data-reveal className={styles.folioLabel}>Letters — p. 34</p>
          <h2 data-reveal className={styles.bigHead}>Questions,<br/><em>answered plainly.</em></h2>
          <div className={styles.faqList}>
            {faqs.map((f,i)=>(
              <div key={f.q} data-reveal className={styles.faqItem}>
                <button aria-expanded={openFaq===i} onClick={()=>setOpenFaq(openFaq===i?null:i)}>
                  <span>{f.q}</span><span aria-hidden="true">{openFaq===i?"−":"+"}</span>
                </button>
                {openFaq===i && <p>{f.a}</p>}
              </div>
            ))}
          </div>
        </section>

        {/* COLOPHON */}
        <footer id="contact" data-section="36" className={styles.colophon}>
          <p data-reveal className={styles.folioLabelLight}>Colophon + contact — p. 36 · Version 19</p>
          <h2 data-reveal className={styles.footerName}>Zulfiqar <em>Ali</em></h2>
          <div className={styles.footerGrid}>
            <div data-reveal>
              <p>Product Engineer for SaaS Founders. Faisalabad, Pakistan — {clock} PKT. English / Urdu. One January 2027 slot. Replies within one working day.</p>
              <p>Set in Fraunces and Instrument Sans. Concept builds use simulated data. No invented clients, reviews, or earnings on this page.</p>
            </div>
            <div data-reveal className={styles.footerActions}>
              <a href={mail} data-magnetic className={styles.footerCta}>Claim the January slot</a>
              <button onClick={copyEmail} className={styles.copyBtn}>{copied?"Copied ✓":EMAIL}</button>
              <a href="#top" className={styles.textLinkLight}>Back to the cover ↑</a>
            </div>
          </div>
          <p className={styles.copyright}>© 2026 Zulfiqar Ali · Version 19 · One build at a time</p>
        </footer>
      </main>
    </div>
  );
}
