"use client";
import { useEffect, useRef, useState } from "react";
import s from "./AwardHome.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type Build = {
  n: string; t: string; k: string; cat: string; w: string; p: string; c: string; light?: boolean;
  d: string; problem: string; decision: string; deliverables: string[]; bars: number[];
};
const builds: Build[] = [
  { n: "01", t: "Receptionist Agent", k: "Automated agent", cat: "Agents", w: "2 weeks", p: "from $250", c: "#ff4d00", light: true,
    d: "Answers, books, reminds. A front desk that never sleeps.",
    problem: "Missed calls become missed revenue.",
    decision: "One booking flow, with a human handoff always visible.",
    deliverables: ["Voice and chat agent", "Calendar sync", "Call log"], bars: [86, 54, 72] },
  { n: "02", t: "SaaS Client Portal", k: "SaaS product", cat: "SaaS", w: "4 weeks", p: "from $750", c: "#1c3f2e",
    d: "Clients, plans, invoices. One calm room for the whole business.",
    problem: "Spreadsheets pretending to be a product.",
    decision: "Dashboard first, billing second, nothing decorative.",
    deliverables: ["Accounts and roles", "Plans and checkout simulation", "Invoices and CSV export"], bars: [64, 88, 46] },
  { n: "03", t: "Shopify Storefront", k: "Shopify store", cat: "Stores & sites", w: "2 weeks", p: "from $250", c: "#28348c",
    d: "A store that loads fast and asks for the sale plainly.",
    problem: "Pretty themes that bury the product.",
    decision: "Product on the first screen, filters that work, cart without friction.",
    deliverables: ["Theme build", "Quick view and filters", "Cart and checkout simulation"], bars: [92, 60, 78] },
  { n: "04", t: "B2B SaaS Website", k: "Website", cat: "Stores & sites", w: "2 weeks", p: "from $350", c: "#6b1f2a",
    d: "One argument, made well, for people who buy software.",
    problem: "Feature lists nobody reads.",
    decision: "Outcome headline, proof beside every claim.",
    deliverables: ["Landing page system", "Pricing and FAQ", "Analytics hooks"], bars: [58, 82, 66] },
  { n: "05", t: "Support Agent", k: "Automated agent", cat: "Agents", w: "3 weeks", p: "from $250", c: "#c98a12", light: true,
    d: "Answers from your documents. Cites its source. Knows when to stop.",
    problem: "Support queues full of repeat questions.",
    decision: "Grounded answers with citations, handoff on doubt.",
    deliverables: ["Document ingestion", "Cited chat answers", "Eval set and handoff queue"], bars: [74, 48, 90] },
  { n: "06", t: "Ops Dashboard", k: "SaaS product", cat: "SaaS", w: "4 weeks", p: "from $750", c: "#141412",
    d: "Workflows, approvals, a live log. The business at a glance.",
    problem: "Operations scattered across tools.",
    decision: "One screen, exceptions first.",
    deliverables: ["KPIs and live log", "Workflow runs", "Approvals and integrations"], bars: [80, 68, 52] },
];
const filters = ["All", "Agents", "SaaS", "Stores & sites"];
const rates: [string, string, string?][] = [
  ["Audit — credited toward your build", "$50", "Start here"],
  ["Automated agent", "from $250"],
  ["Shopify store", "from $250"],
  ["Website", "from $350"],
  ["SaaS product", "from $750"],
  ["Monthly retainer", "$250 / mo"],
];
const steps = [
  ["01", "Audit", "Your product, your bottleneck, one honest recommendation. $50, credited if we build."],
  ["02", "Scope in writing", "Fixed scope, fixed price, ship date agreed before work starts."],
  ["03", "Build in the open", "You see progress as it happens, not a reveal at the end."],
  ["04", "Ship on the date", "On the date agreed — or you hear why before the date, not after."],
];
const EMAIL = "contact.zulfi3402135@icloud.com";

function Scene({ b, small }: { b: Build; small?: boolean }) {
  return (
    <div data-scale className={`${s.scene} ${small ? s.sceneSmall : ""} ${b.light ? s.sceneLight : ""}`} style={{ background: b.c }} aria-hidden="true">
      <div className={s.sceneTop}><span>{b.n}</span><span className={s.sceneKind}>{b.k}</span></div>
      <div className={s.mock}>
        <div className={s.mockBar}><i /><i /><i /></div>
        {b.bars.map((w, i) => <div key={i} className={s.mockLine} style={{ width: `${w}%` }} />)}
        <div className={s.mockRow}><span style={{ width: "38%" }} /><span style={{ width: "24%" }} /></div>
      </div>
      <p>{b.d}</p>
    </div>
  );
}

export default function AwardHome() {
  const [open, setOpen] = useState<string | null>("01");
  const [hover, setHover] = useState<Build | null>(null);
  const [filter, setFilter] = useState("All");
  const [time, setTime] = useState("--:--:--");
  const [copied, setCopied] = useState(false);
  const preview = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLElement>(null);
  const pos = useRef({ x: -400, y: -400, tx: -400, ty: -400 });

  useEffect(() => {
    const f = () => setTime(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Asia/Karachi" }).format(new Date()));
    f(); const id = setInterval(f, 1000); return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const loop = () => {
      const p = pos.current;
      p.x += (p.tx - p.x) * (reduced ? 1 : 0.13);
      p.y += (p.ty - p.y) * (reduced ? 1 : 0.13);
      if (preview.current) {
        const w = 340, h = 240;
        const x = Math.min(Math.max(p.x + 30, 12), window.innerWidth - w - 12);
        const y = Math.min(Math.max(p.y - h / 2, 12), window.innerHeight - h - 12);
        const tilt = reduced ? 0 : Math.max(-3, Math.min(3, (p.tx - p.x) * 0.02));
        preview.current.style.transform = `translate3d(${x}px,${y}px,0) rotate(${tilt}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    pageRef.current?.classList.add(s.revealOn);
    const els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add(s.shown)); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add(s.shown); io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach(e => io.observe(e));
    return () => io.disconnect();
  }, [filter]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-split] .char", {yPercent:120, rotate:6}, {yPercent:0, rotate:0, duration:1, stagger:0.035, ease:"power4.out", delay:0.1, clearProps:"transform"});
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach(el=>gsap.fromTo(el,{y:60,opacity:0},{y:0,opacity:1,duration:1,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 88%"}}));
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach(el=>gsap.to(el,{yPercent:Number(el.dataset.parallax||-10),ease:"none",scrollTrigger:{trigger:el,start:"top bottom",end:"bottom top",scrub:1}}));
      gsap.utils.toArray<HTMLElement>("[data-scale]").forEach(el=>gsap.fromTo(el,{scale:1.15},{scale:1,ease:"none",scrollTrigger:{trigger:el,start:"top bottom",end:"center center",scrub:1}}));
    }, pageRef);
    const mags = document.querySelectorAll<HTMLElement>("[data-magnetic]");
    const move=(e:MouseEvent)=>{const el=e.currentTarget as HTMLElement;const r=el.getBoundingClientRect();gsap.to(el,{x:(e.clientX-r.left-r.width/2)*0.3,y:(e.clientY-r.top-r.height/2)*0.3,duration:0.4,ease:"power3.out"});};
    const leave=(e:MouseEvent)=>gsap.to(e.currentTarget as HTMLElement,{x:0,y:0,duration:0.7,ease:"elastic.out(1,0.4)"});
    mags.forEach(el=>{el.addEventListener("mousemove",move);el.addEventListener("mouseleave",leave);});
    return ()=>{ctx.revert();mags.forEach(el=>{el.removeEventListener("mousemove",move);el.removeEventListener("mouseleave",leave);});};
  }, []);

  const visible = builds.filter(b => filter === "All" || b.cat === filter);

  return (
    <main ref={pageRef} className={s.page} onMouseMove={e => { pos.current.tx = e.clientX; pos.current.ty = e.clientY; }}>
      <a className={s.skip} href="#work">Skip to selected builds</a>

      <header className={s.top}>
        <a className={s.brand} href="#top" aria-label="Zulfiqar Ali, back to top">Zulfiqar Ali<em>.</em></a>
        <span className={s.place}>Faisalabad — <time className={s.clock}>{time}</time> PKT</span>
        <a data-magnetic className={s.cta} href={`mailto:${EMAIL}?subject=January%20build%20slot`}>Start a build</a>
      </header>

      <section className={s.hero} id="top">
        <p className={s.slot}><i aria-hidden="true" /> One slot open — January 2027</p>
        <h1 data-split aria-label="Zulfiqar Ali"><span className={s.line}>{"ZULFIQAR".split("").map((c,i)=><span key={i} className="char" aria-hidden="true">{c}</span>)}</span><span className={`${s.line} ${s.line2}`}>{"ALI".split("").map((c,i)=><span key={i} className="char" aria-hidden="true">{c}</span>)}<em className="char" aria-hidden="true">.</em></span></h1>
        <div className={s.heroRow} data-parallax="-6">
          <p>I build SaaS products, automated agents, websites and Shopify stores for founders who need customers, not prototypes.</p>
          <p className={s.promise}>One build at a time.<br />Shipped on the date agreed.</p>
        </div>
        <ul className={s.heroMeta}>
          <li>Audit $50, credited</li>
          <li>Fixed scope in writing</li>
          <li>Concept builds below, simulated data</li>
        </ul>
      </section>

      <div className={s.marquee} aria-hidden="true">
        <div className={s.marqueeTrack}>
          {[0, 1].map(n => <span key={n}>SaaS products&nbsp;&nbsp;·&nbsp;&nbsp;Automated agents&nbsp;&nbsp;·&nbsp;&nbsp;Websites&nbsp;&nbsp;·&nbsp;&nbsp;Shopify stores&nbsp;&nbsp;·&nbsp;&nbsp;One slot, January 2027&nbsp;&nbsp;·&nbsp;&nbsp;</span>)}
        </div>
      </div>

      <section className={s.work} id="work" aria-labelledby="work-h">
        <div className={s.label}><h2 id="work-h">Selected builds</h2><span>Concept builds, simulated data</span></div>
        <div className={s.filters} role="group" aria-label="Filter builds">
          {filters.map(f => (
            <button key={f} type="button" aria-pressed={filter === f} className={filter === f ? s.filterOn : ""} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>

        {visible.map(b => {
          const isOpen = open === b.n;
          return (
            <article key={b.n} className={s.rowWrap} data-reveal>
              <button type="button" className={s.row} aria-expanded={isOpen} aria-controls={`case-${b.n}`}
                onClick={() => setOpen(isOpen ? null : b.n)}
                onMouseEnter={() => setHover(b)} onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(b)} onBlur={() => setHover(null)}>
                <span className={s.num}>{b.n}</span>
                <span className={s.title}>{b.t}</span>
                <span className={s.kind}>{b.k}</span>
                <span className={s.price}>{b.p}</span>
                <span className={s.meta} aria-hidden="true">{b.k} · {b.w} · {b.p}</span>
                <span className={`${s.plus} ${isOpen ? s.plusOpen : ""}`} aria-hidden="true">+</span>
              </button>
              {isOpen && (
                <div className={s.detail} id={`case-${b.n}`} role="region" aria-label={`${b.t} details`}>
                  <Scene b={b} />
                  <div className={s.caseText}>
                    <p><strong>Problem.</strong> {b.problem}</p>
                    <p><strong>Decision.</strong> {b.decision}</p>
                    <ul>{b.deliverables.map(d => <li key={d}>{d}</li>)}</ul>
                    <p className={s.caseMeta}>{b.w} · {b.p} · Concept build, simulated data</p>
                    <a data-magnetic className={s.caseCta} href={`mailto:${EMAIL}?subject=${encodeURIComponent(b.t + " — January slot")}`}>Build something like this</a>
                  </div>
                </div>
              )}
            </article>
          );
        })}
        {hover && <div ref={preview} className={s.preview} aria-hidden="true"><Scene b={hover} small /></div>}
      </section>

      <section className={s.rates} aria-labelledby="rates-h" data-reveal>
        <div className={s.label}><h2 id="rates-h">Rates, in writing</h2><span>Beginner rates, rising after first paid projects</span></div>
        {rates.map(r => (
          <div key={r[0]} className={s.rate}>
            <span>{r[0]}{r[2] && <em className={s.tag}>{r[2]}</em>}</span>
            <strong>{r[1]}</strong>
          </div>
        ))}
        <p className={s.ratesNote}>Every build starts with the $50 audit. If we go ahead, that $50 comes off the build price.</p>
      </section>

      <section className={s.process} aria-labelledby="process-h" data-reveal>
        <div className={s.label}><h2 id="process-h">How the slot runs</h2><span>Four steps, no surprises</span></div>
        <div className={s.steps}>
          {steps.map(st => (
            <div key={st[0]} className={s.step}><span>{st[0]}</span><h3>{st[1]}</h3><p>{st[2]}</p></div>
          ))}
        </div>
      </section>

      <footer className={s.footer}>
        <p className={s.footBig} data-parallax="-8">January has<br />one chair<em>.</em></p>
        <p className={s.footSub}>Tell me what you are building and when it has to ship. I reply with whether the slot fits — plainly, either way.</p>
        <div className={s.footActions}>
          <a data-magnetic className={s.mail} href={`mailto:${EMAIL}?subject=January%20build%20slot`}>{EMAIL}</a>
          <button type="button" className={s.copy} aria-live="polite"
            onClick={async () => { try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2200); } catch { setCopied(false); } }}>
            {copied ? "Copied" : "Copy email"}
          </button>
        </div>
        <div className={s.foot}><span>© 2026 Zulfiqar Ali — Faisalabad, Pakistan</span><span>Concept builds, simulated data</span></div>
      </footer>
    </main>
  );
}
