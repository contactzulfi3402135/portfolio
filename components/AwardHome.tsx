"use client";
import {useEffect,useMemo,useRef,useState} from "react";
import s from "./AwardHome.module.css";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import Lenis from "lenis";

const EMAIL="contact.zulfi3402135@icloud.com";
type Build={id:string;n:string;title:string;tag:string;kind:string;weeks:string;price:string;problem:string;decision:string;deliver:string[];role:string;tags:string[]};
const BUILDS:Build[]=[
{id:"reception",n:"01",title:"THE RECEPTIONIST",tag:"answers while you sleep",kind:"Automated agent",weeks:"1–2 wks",price:"from $250",problem:"Calls and messages arrive after hours. Nobody answers, so the booking goes to whoever replies first.",decision:"One agent across phone and chat, wired to a real calendar. It books, reschedules, and hands off the moment a human is needed.",deliver:["Booking + reschedule flow","Calendar sync","Human handoff rules","Call / chat log"],role:"Design + build",tags:["Automated agents","Booking flows","Calendar sync","Handoff rules"]},
{id:"portal",n:"02",title:"THE CLIENT PORTAL",tag:"one door for every client",kind:"SaaS product",weeks:"3–5 wks",price:"from $750",problem:"Clients chase invoices, files and updates across email threads. The work is done; the chasing eats the week.",decision:"A single signed-in portal: projects, invoices, files, approvals. Clients self-serve; you stop forwarding PDFs.",deliver:["Accounts + roles","Invoicing + payments","File vault","Approval trail"],role:"Design + build",tags:["SaaS","Dashboards","Payments","Accounts"]},
{id:"store",n:"03",title:"THE STOREFRONT",tag:"a shop that loads like a poster",kind:"Shopify store",weeks:"1–3 wks",price:"from $250",problem:"A default theme, slow pages, and a checkout that leaks buyers between cart and payment.",decision:"A stripped, fast storefront with one argument per product page and nothing between the buyer and checkout.",deliver:["Custom theme","Product pages that argue","Fast checkout path","Launch checklist"],role:"Design + build",tags:["Shopify","Storefront","Checkout","Speed"]},
{id:"argument",n:"04",title:"ONE ARGUMENT",tag:"a site with a single spine",kind:"Website",weeks:"1–2 wks",price:"from $350",problem:"Feature lists nobody reads. Visitors leave unsure what the product does or why it matters.",decision:"The whole site built around one claim, proved section by section, ending in one action. No filler sections.",deliver:["Message + structure","Design + build","Motion system","Analytics wired"],role:"Design + build",tags:["Websites","Landing pages","Motion","Analytics"]},
{id:"answers",n:"05",title:"CITED ANSWERS",tag:"support that shows its sources",kind:"Automated agent",weeks:"2–3 wks",price:"from $250",problem:"Support answers are slow, inconsistent, and sometimes invented. Trust dies on the first wrong reply.",decision:"An agent that answers only from your documents and cites the exact passage. No source, no answer — it escalates.",deliver:["Document ingestion","Cited replies","Escalation path","Accuracy checks"],role:"Design + build",tags:["Automated agents","Support","Citations","Escalation"]},
{id:"ops",n:"06",title:"THE OPS BOARD",tag:"the business on one screen",kind:"SaaS product",weeks:"3–5 wks",price:"from $750",problem:"Orders, tasks and approvals scattered across five tools. Nobody sees the whole operation at once.",decision:"One board pulling every queue into a single view, with approvals where the work actually happens.",deliver:["Live queues","Approval actions","Alerts that matter","Weekly digest"],role:"Design + build",tags:["SaaS","Operations","Approvals","Alerts"]},
];
const RATES=[["Audit — credited toward your build","$50"],["Automated agent","from $250"],["Shopify store","from $250"],["Website","from $350"],["SaaS product","from $750"],["Retainer, after launch","$250 / mo"]];
const TYPES=[{label:"Automated agent",base:250},{label:"Shopify store",base:250},{label:"Website",base:350},{label:"SaaS product",base:750}];
const WEEKS=["Mon 5 Jan 2027","Mon 12 Jan 2027","Mon 19 Jan 2027","Mon 26 Jan 2027"];
const FAQS=[["Why one slot at a time?","Because divided attention is how ship dates slip. Your build is the only build until it ships. That is the whole mechanism — scarcity is not a tactic here, it is the schedule."],["What does the $50 audit actually do?","You send what you have. You get a written plan: scope, price, ship date, and what I would cut. If you proceed, the $50 comes off the build. If not, the plan is yours to keep."],["Are these builds real client work?","No — they are concept builds with simulated data, labelled as such. They show how I think and build. I would rather show honest concepts than invent clients."],["What do you need from me to start?","One call, your existing materials, and decisions within a day when I ask. Slow feedback is the only thing that moves a ship date, and I will tell you the moment it does."],["What happens after launch?","A retainer at $250/mo covers fixes, small features and monitoring — or you take the keys and run it yourself. Everything is documented either way."]];

const PROFILE=[["Headline","Product Engineer for SaaS Founders"],["Location","Faisalabad, Pakistan"],["Timezone","PKT — UTC+5, works worldwide"],["Languages","English · Urdu"],["Rate","Builds from $250 · Audit $50 credited"],["Availability","One slot — January 2027"],["Response","Within one working day"],["Working hours","Overlap agreed before we start"]];
const SKILLS=["Next.js","TypeScript","React","Shopify","GSAP motion","Automated agents","SaaS dashboards","Websites","Checkout flows","Booking systems","Support agents","Analytics"];
const SERVICES=[
{title:"Automated agent",price:"from $250",duration:"1–3 weeks",includes:["One job, done end to end","Connected to your calendar or documents","Human handoff rules","Tested before launch"]},
{title:"Shopify store",price:"from $250",duration:"1–3 weeks",includes:["Custom storefront","Product pages that argue","Fast checkout path","Launch checklist"]},
{title:"Website",price:"from $350",duration:"1–2 weeks",includes:["Message + structure","Design + build","Motion system","Analytics wired"]},
{title:"SaaS product",price:"from $750",duration:"3–5 weeks",includes:["Accounts + core workflow","Payments where needed","Dashboard that answers","Documentation + keys"]}];
const EXTRA_FAQS=[["Which timezone do you work in?","Faisalabad, Pakistan — PKT, UTC+5. I work worldwide and we agree overlap hours for calls before the build starts, in writing."],["Which languages can we work in?","English or Urdu. Calls, updates and documentation in whichever is easier for you."],["How fast do you reply?","Within one working day. During your build, daily proof means you rarely need to ask."],["What is included in the price?","Exactly what is listed under each service — fixed scope, fixed price, ship date agreed after the $50 audit. Anything extra is quoted before it is done, never after."]];
function Plate({id}:{id:string}){
 const ink="#0B2E2A",lime="#D8FF3E",paper="#F2F0E4";
 if(id==="reception")return(<svg viewBox="0 0 560 420" role="img" aria-label="Waveform becoming a calendar"><rect width="560" height="420" fill={ink}/>{[0,1,2,3,4,5,6,7,8,9,10,11].map(i=><rect key={i} x={40+i*26} y={210-Math.abs(Math.sin(i*1.4))*120} width="12" height={Math.abs(Math.sin(i*1.4))*240+10} fill={i===5?lime:paper}/>)}<rect x="380" y="70" width="140" height="280" fill="none" stroke={lime} strokeWidth="3"/>{[0,1,2,3].map(r=>[0,1,2].map(c=><rect key={r+"-"+c} x={396+c*40} y={100+r*58} width="28" height="42" fill={r===1&&c===1?lime:"none"} stroke={paper}/>))}<text x="40" y="392" fill={lime} fontFamily="Oswald" fontSize="17" letterSpacing="4">02:14 — BOOKED</text></svg>);
 if(id==="portal")return(<svg viewBox="0 0 560 420" role="img" aria-label="One door opening onto client rows"><rect width="560" height="420" fill={paper}/><rect x="60" y="40" width="150" height="340" fill={ink}/><rect x="186" y="200" width="10" height="34" fill={lime}/>{[0,1,2,3,4].map(i=><g key={i}><rect x="260" y={60+i*66} width="240" height="44" fill={i===2?lime:"none"} stroke={ink} strokeWidth="2"/><rect x="276" y={76+i*66} width={90+i*18} height="10" fill={ink}/></g>)}<text x="60" y="410" fill={ink} fontFamily="Oswald" fontSize="16" letterSpacing="4">ONE DOOR. EVERY CLIENT.</text></svg>);
 if(id==="store")return(<svg viewBox="0 0 560 420" role="img" aria-label="Three products on a shelf"><rect width="560" height="420" fill={lime}/>{[0,1,2].map(i=><g key={i}><rect x={70+i*160} y={90+i*36} width="110" height={190-i*36} fill={ink}/><rect x={88+i*160} y={112+i*36} width="74" height="12" fill={lime}/></g>)}<rect x="40" y="300" width="480" height="8" fill={ink}/><text x="40" y="362" fill={ink} fontFamily="Oswald" fontSize="20" letterSpacing="5">CART → PAID. NOTHING BETWEEN.</text></svg>);
 if(id==="argument")return(<svg viewBox="0 0 560 420" role="img" aria-label="Poster with one claim"><rect width="560" height="420" fill={paper}/><text x="44" y="150" fill={ink} fontFamily="Anton" fontSize="92">ONE</text><text x="44" y="242" fill={ink} fontFamily="Anton" fontSize="92">CLAIM.</text><rect x="44" y="272" width="300" height="14" fill={lime}/><text x="44" y="340" fill={ink} fontFamily="Georgia" fontStyle="italic" fontSize="30">proved, section by section</text></svg>);
 if(id==="answers")return(<svg viewBox="0 0 560 420" role="img" aria-label="Document flowing into a cited answer"><rect width="560" height="420" fill={ink}/><rect x="50" y="60" width="180" height="300" fill={paper}/>{[0,1,2,3,4,5].map(i=><rect key={i} x="72" y={92+i*40} width={i===2?136:110} height="12" fill={i===2?lime:ink}/>)}<path d="M250 210 H330" stroke={lime} strokeWidth="5"/><path d="M318 192 L344 210 L318 228" fill="none" stroke={lime} strokeWidth="5"/><rect x="360" y="110" width="160" height="200" fill="none" stroke={paper} strokeWidth="3"/><text x="380" y="170" fill={paper} fontFamily="Georgia" fontStyle="italic" fontSize="26">answer,</text><text x="380" y="210" fill={lime} fontFamily="Oswald" fontSize="17" letterSpacing="3">[SOURCE: P.4]</text></svg>);
 return(<svg viewBox="0 0 560 420" role="img" aria-label="Operations queues on one board"><rect width="560" height="420" fill={ink}/>{[0,1,2].map(c=><g key={c}><rect x={50+c*170} y="50" width="140" height="300" fill="none" stroke={paper} strokeWidth="2"/>{[0,1,2,3].map(r=><rect key={r} x={66+c*170} y={76+r*66} width="108" height="46" fill={c===1&&r===1?lime:paper} opacity={c===1&&r===1?1:.28}/>)}</g>)}<text x="50" y="396" fill={lime} fontFamily="Oswald" fontSize="17" letterSpacing="4">EVERY QUEUE. ONE SCREEN.</text></svg>);
}
function Chars({text,cls}:{text:string;cls?:string}){return(<span className={cls} aria-label={text}>{text.split("").map((c,i)=><span key={i} className="ch" aria-hidden="true">{c===" "?"\u00A0":c}</span>)}</span>)}

export default function AwardHome(){
 const root=useRef<HTMLDivElement>(null);
 const [load,setLoad]=useState(0);const [gone,setGone]=useState(false);
 const [heroIdx,setHeroIdx]=useState(0);
 const [open,setOpen]=useState<string|null>(null);
 const [faq,setFaq]=useState<number|null>(0);
 const [type,setType]=useState(3);const [rush,setRush]=useState(false);const [retainer,setRetainer]=useState(false);const [week,setWeek]=useState(0);
 const [clock,setClock]=useState("");const [copied,setCopied]=useState(false);
 useEffect(()=>{const tick=()=>setClock(new Intl.DateTimeFormat("en-GB",{hour:"2-digit",minute:"2-digit",second:"2-digit",timeZone:"Asia/Karachi"}).format(new Date()));tick();const t=setInterval(tick,1000);return()=>clearInterval(t)},[]);
 useEffect(()=>{const t=setInterval(()=>setHeroIdx(v=>(v+1)%BUILDS.length),3400);return()=>clearInterval(t)},[]);
 const price=useMemo(()=>{const b=TYPES[type].base;const lo=Math.round(b*(rush?1.35:1));return{lo,hi:Math.round(lo*1.6)}},[type,rush]);
 const claimHref=`mailto:${EMAIL}?subject=${encodeURIComponent("Claiming the January slot — "+TYPES[type].label)}&body=${encodeURIComponent(`Build: ${TYPES[type].label}\nStart: ${WEEKS[week]}\nEstimate shown: $${price.lo}–$${price.hi}${rush?" (rush)":""}${retainer?"\nRetainer after launch: yes ($250/mo)":""}\n\nFirst step: the $50 audit, credited toward the build.\n\nWhat I am building:\n`)}`;
 useEffect(()=>{
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduced){setLoad(100);setGone(true);return}
  gsap.registerPlugin(ScrollTrigger);
  const lenis=new Lenis({lerp:.09,smoothWheel:true});
  lenis.on("scroll",ScrollTrigger.update);
  const raf=(time:number)=>lenis.raf(time*1000);
  gsap.ticker.add(raf);gsap.ticker.lagSmoothing(0);
  const counter={v:0};
  const ctx=gsap.context(()=>{
   gsap.to(counter,{v:100,duration:1.15,ease:"power2.inOut",onUpdate:()=>setLoad(Math.round(counter.v)),onComplete:()=>{
     gsap.to(".loaderBar",{scaleX:1,duration:.2});
     gsap.to(".loader",{yPercent:-100,duration:.85,ease:"power4.inOut",delay:.15,onComplete:()=>setGone(true)});
     gsap.fromTo(".hero .ch",{yPercent:115,rotate:6},{yPercent:0,rotate:0,duration:1,stagger:.035,ease:"power4.out",delay:.55,clearProps:"transform"});
     gsap.fromTo(".heroFade",{y:34,opacity:0},{y:0,opacity:1,duration:.9,stagger:.09,ease:"power3.out",delay:.8});
     gsap.fromTo(".heroPlate",{clipPath:"inset(0 0 100% 0)"},{clipPath:"inset(0 0 0% 0)",duration:1.1,ease:"power4.inOut",delay:.6});
   }});
   gsap.to(".heroGhost",{yPercent:26,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
   gsap.to(".heroName",{yPercent:-8,opacity:.25,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
   gsap.utils.toArray<HTMLElement>(".reveal").forEach(el=>{gsap.fromTo(el,{y:56,opacity:0},{y:0,opacity:1,duration:1,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 86%"}})});
   gsap.utils.toArray<HTMLElement>(".lineReveal").forEach(el=>{gsap.fromTo(el.querySelectorAll(".ch"),{yPercent:115},{yPercent:0,duration:.9,stagger:.02,ease:"power4.out",scrollTrigger:{trigger:el,start:"top 85%"}})});
   gsap.fromTo(".manifesto .w",{opacity:.14},{opacity:1,stagger:.06,ease:"none",scrollTrigger:{trigger:".manifesto",start:"top 72%",end:"bottom 55%",scrub:true}});
   gsap.utils.toArray<HTMLElement>(".stackPanel").forEach((el,i,arr)=>{
     if(i===arr.length-1)return;
     gsap.to(el,{scale:.94,filter:"brightness(.55)",transformOrigin:"center top",ease:"none",scrollTrigger:{trigger:arr[i+1],start:"top bottom",end:"top top+=90",scrub:true}});
   });
   gsap.utils.toArray<HTMLElement>(".plateInner").forEach(el=>{gsap.fromTo(el,{yPercent:-7},{yPercent:7,ease:"none",scrollTrigger:{trigger:el,start:"top bottom",end:"bottom top",scrub:true}})});
   gsap.fromTo(".processLine",{scaleY:0},{scaleY:1,ease:"none",scrollTrigger:{trigger:".processSteps",start:"top 75%",end:"bottom 60%",scrub:true}});
   const marqueeTween=gsap.to(".marqueeTrack",{xPercent:-50,repeat:-1,duration:22,ease:"none"});
   ScrollTrigger.create({start:0,end:"max",onUpdate:self=>{const v=gsap.utils.clamp(-4,4,self.getVelocity()/-220);gsap.to(marqueeTween,{timeScale:1+Math.abs(v),duration:.3,overwrite:true,onComplete:()=>gsap.to(marqueeTween,{timeScale:1,duration:.8})});gsap.to(".marqueeTrack",{skewX:v,duration:.3,overwrite:"auto"})}});
   gsap.utils.toArray<HTMLElement>(".stackPanel").forEach(el=>{
     gsap.fromTo(el.querySelector(".panelPlate"),{clipPath:"inset(12% 8% 12% 8%)",rotate:1.2},{clipPath:"inset(0% 0% 0% 0%)",rotate:0,duration:1.1,ease:"power4.out",scrollTrigger:{trigger:el,start:"top 78%"}});
     gsap.fromTo(el.querySelectorAll(".panelMeta,.panelText h3,.panelTag,.panelProblem,.openBtn"),{y:44,opacity:0},{y:0,opacity:1,duration:.9,stagger:.08,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 78%"}});
   });
   gsap.fromTo(".ticket",{y:70,rotate:1.6},{y:0,rotate:0,ease:"none",scrollTrigger:{trigger:".claimWrap",start:"top 85%",end:"top 35%",scrub:true}});
   gsap.fromTo(".footerName",{xPercent:4},{xPercent:-4,ease:"none",scrollTrigger:{trigger:".footer",start:"top bottom",end:"bottom bottom",scrub:true}});
   gsap.utils.toArray<HTMLElement>(".step").forEach((el,i)=>{gsap.fromTo(el.querySelector(".stepNum"),{x:i%2?36:-36,opacity:0},{x:0,opacity:1,duration:.9,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 85%"}})});
   gsap.fromTo(".svcRow",{y:64,opacity:0},{y:0,opacity:1,duration:.95,stagger:.12,ease:"power3.out",scrollTrigger:{trigger:".services",start:"top 78%"}});
   gsap.to(".skillTrack",{xPercent:0,repeat:-1,duration:26,ease:"none",startAt:{xPercent:-50}});
   gsap.fromTo(".profileRow",{x:-44,opacity:0},{x:0,opacity:1,duration:.8,stagger:.07,ease:"power3.out",scrollTrigger:{trigger:".profileGrid",start:"top 82%"}});
   gsap.fromTo(".aboutPlate",{clipPath:"inset(14% 10% 14% 10%)",rotate:-1.4},{clipPath:"inset(0% 0% 0% 0%)",rotate:0,duration:1.15,ease:"power4.out",scrollTrigger:{trigger:".about",start:"top 78%"}});
   gsap.fromTo(".aboutBio .w",{opacity:.16},{opacity:1,stagger:.04,ease:"none",scrollTrigger:{trigger:".aboutBio",start:"top 80%",end:"bottom 55%",scrub:true}});
   gsap.to(".progressBar",{scaleX:1,ease:"none",scrollTrigger:{start:0,end:"max",scrub:.3}});
   gsap.utils.toArray<HTMLElement>(".count").forEach(el=>{const end=Number(el.dataset.end||0);const o={v:0};gsap.to(o,{v:end,duration:1.4,ease:"power2.out",scrollTrigger:{trigger:el,start:"top 88%"},onUpdate:()=>{el.textContent=String(Math.round(o.v)).padStart(2,"0")}})});
   gsap.utils.toArray<HTMLElement>(".magnetic").forEach(el=>{
     const xTo=gsap.quickTo(el,"x",{duration:.4,ease:"power3"}),yTo=gsap.quickTo(el,"y",{duration:.4,ease:"power3"});
     el.addEventListener("mousemove",e=>{const r=el.getBoundingClientRect();xTo((e.clientX-r.left-r.width/2)*.28);yTo((e.clientY-r.top-r.height/2)*.28)});
     el.addEventListener("mouseleave",()=>{gsap.to(el,{x:0,y:0,duration:.7,ease:"elastic.out(1,.45)"})});
   });
  },root);
  return()=>{ctx.revert();gsap.ticker.remove(raf);lenis.destroy()};
 },[]);
 const copy=async()=>{try{await navigator.clipboard.writeText(EMAIL);setCopied(true);setTimeout(()=>setCopied(false),2200)}catch{}};
 const hero=BUILDS[heroIdx];
 return(<div ref={root} className={s.page}>
  <a className={s.skip} href="#work">Skip to work</a>
  <div className={s.progressBar+" progressBar"} aria-hidden="true"/>
  {!gone&&(<div className={s.loader+" loader"} aria-hidden="true"><div className={s.loaderTop}><span>ZULFIQAR ALI</span><span>FAISALABAD — PKT {clock}</span></div><div className={s.loaderNum}>{load}<span>%</span></div><div className={s.loaderTrack}><div className={s.loaderBar+" loaderBar"} style={{transform:`scaleX(${load/100})`}}/></div><p className={s.loaderTag}>one slot, <em>one ship date</em></p></div>)}
  <header className={s.header}>
   <a href="#top" className={s.logo}>ZULFIQAR<span>ALI</span><i/></a>
   <nav aria-label="Main"><a href="#about">About</a><a href="#services">Services</a><a href="#work">Work</a><a href="#process">Process</a><a href="#rates">Rates</a><a href="#contact">Contact</a></nav>
   <div className={s.headMeta}><span>PKT {clock}</span><a className={s.headCta+" magnetic"} href="#claim">Claim the slot</a></div>
  </header>

  <main id="top">
  <section className={s.hero+" hero"}>
   <div className={s.heroGhost+" heroGhost"} aria-hidden="true">SLOT</div>
   <div className={s.heroLeft}>
    <p className={s.kicker+" heroFade"}><i/> ONE SLOT OPEN — JANUARY 2027</p>
    <h1 className={s.heroName+" heroName"}><span className={s.mask}><Chars text="ZULFIQAR"/></span><span className={s.mask}><Chars text="ALI"/><em className={s.heroSerif}>builds</em></span></h1>
    <p className={s.heroRole+" heroFade"}>Product Engineer for SaaS Founders</p>
    <p className={s.heroSub+" heroFade"}>SaaS products, automated agents, websites and Shopify stores for founders who need customers, not prototypes. <strong>One build at a time. Shipped on the date agreed.</strong></p>
    <div className={s.heroActions+" heroFade"}>
     <a href="#claim" className={s.btnLime+" magnetic"}>Claim the January slot</a>
     <a href="#work" className={s.btnGhost}>See the six builds ↓</a>
    </div>
    <dl className={s.heroMeta+" heroFade"}>
     <div><dt>Location</dt><dd>Faisalabad, Pakistan</dd></div>
     <div><dt>Timezone</dt><dd>PKT UTC+5 — {clock}</dd></div>
     <div><dt>Languages</dt><dd>English · Urdu</dd></div>
     <div><dt>Rate</dt><dd>From $250 · Audit $50</dd></div>
     <div><dt>Availability</dt><dd>One slot, Jan 2027</dd></div>
     <div><dt>Response</dt><dd>Within one working day</dd></div>
    </dl>
   </div>
   <div className={s.heroRight}>
    <div className={s.heroPlate+" heroPlate"} key={hero.id}>
     <div className={s.plateInner+" plateInner"}><Plate id={hero.id}/></div>
     <div className={s.heroPlateMeta}><span>{hero.n} / 06 — {hero.kind.toUpperCase()}</span><em>{hero.tag}</em></div>
    </div>
    <div className={s.heroTabs} role="tablist" aria-label="Featured builds">
     {BUILDS.map((b,i)=><button key={b.id} role="tab" aria-selected={i===heroIdx} className={i===heroIdx?s.tabOn:""} onClick={()=>setHeroIdx(i)}>{b.n}</button>)}
    </div>
    <p className={s.conceptNote}>Concept builds, simulated data — labelled honestly, always.</p>
   </div>
  </section>

  <div className={s.marquee} aria-hidden="true"><div className={s.marqueeTrack+" marqueeTrack"}>{[0,1].map(k=><span key={k}>ONE SLOT&nbsp;<i>✦</i>&nbsp;ONE SHIP DATE&nbsp;<i>✦</i>&nbsp;FIXED SCOPE&nbsp;<i>✦</i>&nbsp;AUDIT $50 CREDITED&nbsp;<i>✦</i>&nbsp;</span>)}</div></div>

  <section className={s.manifesto+" manifesto"}>
   <p className={s.secLabel}>THE MECHANISM — 01</p>
   <h2>{"Most freelancers sell hours. I sell a date. Your build is the only build until it ships — then the slot opens for the next founder.".split(" ").map((w,i)=><span key={i} className="w">{w} </span>)}</h2>
   <div className={s.stats}>
    <div><strong className="count" data-end="1">01</strong><span>slot at a time</span></div>
    <div><strong className="count" data-end="6">06</strong><span>concept builds below</span></div>
    <div><strong>$50</strong><span>audit, credited in full</span></div>
    <div><strong className="count" data-end="4">04</strong><span>steps, no surprises</span></div>
   </div>
  </section>

  <section id="about" className={s.about+" about"}>
   <p className={s.secLabel}>ABOUT — THE DETAILS</p>
   <div className={s.aboutGrid}>
    <div>
     <h2 className={s.bigHeadDark+" lineReveal"}><span className={s.mask}><Chars text="ONE BUILDER."/></span><span className={s.mask}><Chars text="NO HANDOFFS."/></span></h2>
     <p className={s.aboutBio+" aboutBio"}>{"I am Zulfiqar Ali, a product engineer in Faisalabad building SaaS products, automated agents, websites and Shopify stores for founders worldwide. You deal with me directly — scope, design, build and launch — one build at a time, shipped on the date agreed.".split(" ").map((w,i)=><span key={i} className="w">{w} </span>)}</p>
     <div className={s.aboutPlate+" aboutPlate"}><div className={s.plateInner+" plateInner"}><Plate id="argument"/></div><p>Concept plate — simulated data, labelled honestly.</p></div>
    </div>
    <dl className={s.profileGrid+" profileGrid"}>
     {PROFILE.map(r=><div key={r[0]} className={s.profileRow+" profileRow"}><dt>{r[0]}</dt><dd>{r[1]}</dd></div>)}
    </dl>
   </div>
   <div className={s.skillMarquee} aria-label="Skills and tools"><div className={s.skillTrack+" skillTrack"}>{[0,1].map(k=><span key={k}>{SKILLS.map(sk=><span key={sk}>{sk}<i>✦</i></span>)}</span>)}</div></div>
  </section>

  <section id="services" className={s.services+" services"}>
   <p className={s.secLabelLight}>SERVICES — WHAT IS INCLUDED</p>
   <h2 className={s.bigHead+" lineReveal"}><span className={s.mask}><Chars text="FOUR SERVICES."/></span><span className={s.mask}><Chars text="FIXED SCOPE."/></span></h2>
   <div className={s.svcList}>
   {SERVICES.map((sv,i)=>(
    <article key={sv.title} className={s.svcRow+" svcRow"}>
     <span className={s.svcNum}>0{i+1}</span>
     <div className={s.svcMain}><h3>{sv.title}</h3><ul>{sv.includes.map(x=><li key={x}>{x}</li>)}</ul></div>
     <div className={s.svcMeta}><span>Duration<strong>{sv.duration}</strong></span><span>Rate<strong>{sv.price}</strong></span><a href="#claim">Claim →</a></div>
    </article>))}
   </div>
  </section>

  <section id="work" className={s.work}>
   <div className={s.workHead}>
    <p className={s.secLabelLight}>THE WORK — 02</p>
    <h2 className={s.bigHead+" lineReveal"}><span className={s.mask}><Chars text="SIX BUILDS."/></span><span className={s.mask}><Chars text="ONE STANDARD."/></span></h2>
    <p className={s.workIntro}>Each plate is a product metaphor: the thing itself, reduced to one image. Open a build for the problem, the decision, and exactly what ships.</p>
   </div>
   <div className={s.stack}>
   {BUILDS.map((b,i)=>(
    <article key={b.id} className={`${s.stackPanel} stackPanel ${i%2?s.panelLight:""}`}>
     <div className={s.panelText+" panelText"}>
      <p className={s.panelMeta+" panelMeta"}><span>{b.n} / 06</span><span>{b.kind}</span><span>{b.weeks}</span><span>{b.price}</span></p>
      <h3>{b.title}</h3><p className={s.panelTag+" panelTag"}><em>{b.tag}</em></p>
      <p className={s.panelProblem+" panelProblem"}>{b.problem}</p>
      <p className={s.roleLine}><span>Role</span><strong>{b.role}</strong></p>
      <ul className={s.tagList}>{b.tags.map(tag=><li key={tag}>{tag}</li>)}</ul>
      <button className={s.openBtn+" openBtn"} aria-expanded={open===b.id} onClick={()=>setOpen(open===b.id?null:b.id)}>{open===b.id?"Close the build −":"Open the build +"}</button>
      {open===b.id&&(<div className={s.panelDetail}>
       <p><strong>The decision.</strong> {b.decision}</p>
       <ul>{b.deliver.map(d=><li key={d}>{d}</li>)}</ul>
       <p className={s.sim}>Concept build, simulated data.</p>
      </div>)}
     </div>
     <div className={s.panelPlate+" panelPlate"}><div className={s.plateInner+" plateInner"}><Plate id={b.id}/></div></div>
    </article>))}
   </div>
  </section>

  <section id="process" className={s.process}>
   <p className={s.secLabel}>THE PROCESS — 03</p>
   <h2 className={s.bigHeadDark+" lineReveal"}><span className={s.mask}><Chars text="FOUR STEPS."/></span><span className={s.mask}><Chars text="NO SURPRISES."/></span></h2>
   <div className={s.processSteps+" processSteps"}>
    <div className={s.processLine+" processLine"} aria-hidden="true"/>
    {[["01","AUDIT","$50, credited","You send what you have. You get scope, price and a ship date in writing — before you commit to anything else."],["02","CLAIM","the slot is yours","One build at a time means the calendar is real. Your start week is reserved, and nobody jumps the queue."],["03","BUILD","daily proof","Working links, not status theatre. You watch the product become real and decide fast when I ask."],["04","SHIP","on the date agreed","Launch, documentation, and the keys. Retainer at $250/mo if you want me on call — your choice, never a lock-in."]].map(st=>(
     <div key={st[0]} className={s.step+" step reveal"}><span className={s.stepNum+" stepNum"}>{st[0]}</span><div><h3>{st[1]} <em>{st[2]}</em></h3><p>{st[3]}</p></div></div>))}
   </div>
  </section>

  <section id="rates" className={s.claimWrap+" claimWrap"}>
   <div className={s.rates}>
    <p className={s.secLabelDark}>THE RATES — 04</p>
    <h2 className={s.bigHeadDark+" lineReveal"}><span className={s.mask}><Chars text="BEGINNER PRICES."/></span><span className={s.mask}><Chars text="SERIOUS STANDARD."/></span></h2>
    <ul className={s.rateList}>{RATES.map(r=><li key={r[0]} className="reveal"><span>{r[0]}</span><strong>{r[1]}</strong></li>)}</ul>
    <p className={s.rateNote}>Founding rates while the portfolio is young. The audit is the proof mechanism: $50 buys a written plan, and it comes off your build if you proceed.</p>
   </div>
   <div id="claim" className={s.ticket+" ticket"}>
    <div className={s.ticketHead}><span>SLOT CLAIM</span><span>JAN 2027</span></div>
    <label>What are we building?
     <div className={s.chips}>{TYPES.map((t,i)=><button key={t.label} aria-pressed={type===i} className={type===i?s.chipOn:""} onClick={()=>setType(i)}>{t.label}</button>)}</div>
    </label>
    <label>Start week
     <div className={s.chips}>{WEEKS.map((w,i)=><button key={w} aria-pressed={week===i} className={week===i?s.chipOn:""} onClick={()=>setWeek(i)}>{w.replace(" 2027","")}</button>)}</div>
    </label>
    <div className={s.toggles}>
     <button aria-pressed={rush} className={rush?s.chipOn:""} onClick={()=>setRush(!rush)}>Rush delivery</button>
     <button aria-pressed={retainer} className={retainer?s.chipOn:""} onClick={()=>setRetainer(!retainer)}>Retainer $250/mo</button>
    </div>
    <div className={s.ticketPrice}><span>Estimated range</span><strong>${price.lo}–${price.hi}</strong><small>Fixed in writing after the $50 audit. Audit credited in full.</small></div>
    <a href={claimHref} className={s.claimBtn+" magnetic"}>Claim this slot →</a>
    <p className={s.ticketFine}>Opens your email with the claim prefilled. No payment now — the audit comes first, and the slot is only yours once we agree the date in writing.</p>
   </div>
  </section>

  <section id="faq" className={s.faq}>
   <p className={s.secLabelLight}>PLAIN ANSWERS — 05</p>
   <div className={s.faqGrid}>
    <h2 className={s.bigHead+" lineReveal"}><span className={s.mask}><Chars text="ASKED"/></span><span className={s.mask}><Chars text="STRAIGHT."/></span></h2>
    <div>{[...FAQS,...EXTRA_FAQS].map((f,i)=>(
     <div key={f[0]} className={s.faqItem}>
      <button aria-expanded={faq===i} onClick={()=>setFaq(faq===i?null:i)}><span>{f[0]}</span><i>{faq===i?"−":"+"}</i></button>
      {faq===i&&<p>{f[1]}</p>}
     </div>))}</div>
   </div>
  </section>
  <section id="contact" className={s.contact}>
   <p className={s.secLabelLight}>CONTACT — START HERE</p>
   <h2 className={s.bigHead+" lineReveal"}><span className={s.mask}><Chars text="TELL ME WHAT"/></span><span className={s.mask}><Chars text="YOU ARE BUILDING."/></span></h2>
   <div className={s.contactGrid}>
    <div><span>Email</span><button onClick={copy}>{copied?"Copied ✓":EMAIL}</button></div>
    <div><span>Location / timezone</span><strong>Faisalabad, Pakistan — PKT UTC+5 · {clock}</strong></div>
    <div><span>Languages</span><strong>English · Urdu</strong></div>
    <div><span>Availability / response</span><strong>One slot, January 2027 · replies within one working day</strong></div>
   </div>
   <a href="#claim" className={s.btnLime+" magnetic"}>Claim the January slot →</a>
  </section>
  </main>

  <footer className={s.footer+" footer"}>
   <p className={s.footerTag}><em>one slot,</em> one ship date.</p>
   <a href="#claim" className={s.footerCta+" magnetic"}>Claim January →</a>
   <div className={s.footerMeta}>
    <button onClick={copy}>{copied?"Copied ✓":EMAIL}</button>
    <span>Faisalabad, Pakistan — PKT {clock}</span>
    <a href="#top">Back to top ↑</a>
   </div>
   <div className={s.footerName+" footerName"} aria-hidden="true">ZULFIQAR ALI</div>
  </footer>
 </div>);
}
