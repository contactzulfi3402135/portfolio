"use client";
import { useEffect, useRef, useState } from "react";
import s from "./AwardHome.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

type Build = {
  n: string; t: string; serif: string; k: string; cat: string; w: string; p: string;
  tone: "ink" | "paper" | "accent" | "stone";
  d: string; problem: string; decision: string; deliverables: string[];
};
const builds: Build[] = [
  { n: "01", t: "Receptionist Agent", serif: "never sleeps", k: "Automated agent", cat: "Agents", w: "2 weeks", p: "from $250", tone: "accent",
    d: "Answers, books, reminds. A front desk that never sleeps.",
    problem: "Missed calls become missed revenue.",
    decision: "One booking flow, with a human handoff always visible.",
    deliverables: ["Voice and chat agent", "Calendar sync", "Call log and reminders"] },
  { n: "02", t: "SaaS Client Portal", serif: "one calm room", k: "SaaS product", cat: "SaaS", w: "4 weeks", p: "from $750", tone: "ink",
    d: "Clients, plans, invoices. One calm room for the whole business.",
    problem: "Spreadsheets pretending to be a product.",
    decision: "Dashboard first, billing second, nothing decorative.",
    deliverables: ["Accounts and roles", "Plans and checkout simulation", "Invoices and CSV export"] },
  { n: "03", t: "Shopify Storefront", serif: "asks plainly", k: "Shopify store", cat: "Stores & sites", w: "2 weeks", p: "from $250", tone: "stone",
    d: "A store that loads fast and asks for the sale plainly.",
    problem: "Pretty themes that bury the product.",
    decision: "Product on the first screen, filters that work, cart without friction.",
    deliverables: ["Theme build", "Quick view and filters", "Cart and checkout simulation"] },
  { n: "04", t: "B2B SaaS Website", serif: "one argument", k: "Website", cat: "Stores & sites", w: "2 weeks", p: "from $350", tone: "paper",
    d: "One argument, made well, for people who buy software.",
    problem: "Feature lists nobody reads.",
    decision: "Outcome headline, proof beside every claim.",
    deliverables: ["Landing page system", "Pricing and FAQ", "Analytics hooks"] },
  { n: "05", t: "Support Agent", serif: "cites its source", k: "Automated agent", cat: "Agents", w: "3 weeks", p: "from $250", tone: "stone",
    d: "Answers from your documents. Cites its source. Knows when to stop.",
    problem: "Support queues full of repeat questions.",
    decision: "Grounded answers with citations, handoff on doubt.",
    deliverables: ["Document ingestion", "Cited chat answers", "Eval set and handoff queue"] },
  { n: "06", t: "Ops Dashboard", serif: "exceptions first", k: "SaaS product", cat: "SaaS", w: "4 weeks", p: "from $750", tone: "ink",
    d: "Workflows, approvals, a live log. The business at a glance.",
    problem: "Operations scattered across tools.",
    decision: "One screen, exceptions first.",
    deliverables: ["KPIs and live log", "Workflow runs", "Approvals and integrations"] },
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
const faqs = [
  ["What does the $50 audit include?", "A review of what you have, the bottleneck that matters most, and one written recommendation with a fixed price and ship date if we build. The $50 comes off the build price."],
  ["Why one build at a time?", "Because divided attention is how dates slip. Your build is the only one in the chair until it ships."],
  ["Are the builds shown real client work?", "No — they are concept builds with simulated data, labelled as such. They show the standard and the scope you can buy, not invented clients."],
  ["What do you need from me to start?", "What you are building, who it is for, and when it has to ship. Everything else is scoped in the audit."],
];
const EMAIL = "contact.zulfi3402135@icloud.com";
const MANIFESTO = "Most founders do not need more features. They need one product, finished properly, in front of customers — on a date agreed before the work began.";
const estimateTypes = [
  { label: "Automated agent", base: 250 },
  { label: "Shopify store", base: 250 },
  { label: "Website", base: 350 },
  { label: "SaaS product", base: 750 },
];

function Split({ text }: { text: string }) {
  return (
    <span aria-label={text}>
      {text.split("").map((c, i) => (
        <span key={i} className="split-char" aria-hidden="true">{c === " " ? " " : c}</span>
      ))}
    </span>
  );
}

/* Drawn plate imagery — flat editorial diagrams, one per build. No stock, no gradients. */
function Scene({ b, small }: { b: Build; small?: boolean }) {
  const ink = b.tone === "ink" || b.tone === "accent" ? "#f3f0e8" : "#141310";
  const faint = b.tone === "ink" || b.tone === "accent" ? "rgba(243,240,232,.4)" : "rgba(20,19,16,.35)";
  const acc = b.tone === "accent" ? "#141310" : "#d63a0e";
  return (
    <div className={`${s.scene} ${s["tone_" + b.tone]} ${small ? s.sceneSmall : ""}`} aria-hidden="true">
      <div className={s.sceneMeta}><span>{b.n} — {b.k}</span><span>Concept · simulated data</span></div>
      <svg className={s.sceneSvg} data-plate-inner viewBox="0 0 800 520" role="presentation" focusable="false">
        {b.n === "01" && (<g stroke={ink} fill="none" strokeWidth="3">
          <circle cx="250" cy="260" r="150" /><circle cx="250" cy="260" r="104" stroke={faint} />
          {[0,1,2,3,4,5,6].map(i => <line key={i} x1={170 + i * 27} y1={260 - [46,84,120,64,132,78,40][i]} x2={170 + i * 27} y2={260 + [46,84,120,64,132,78,40][i]} stroke={i === 4 ? acc : ink} strokeWidth="9" />)}
          <rect x="470" y="110" width="260" height="300" /><line x1="470" y1="170" x2="730" y2="170" />
          {[0,1,2,3].map(r => [0,1,2,3,4].map(c => <rect key={r+"-"+c} x={492 + c * 46} y={192 + r * 50} width="30" height="30" fill={r === 1 && c === 2 ? acc : "none"} stroke={faint} />))}
          <path d="M400 260 H470" stroke={acc} strokeWidth="5" /></g>)}
        {b.n === "02" && (<g stroke={ink} fill="none" strokeWidth="3">
          <rect x="90" y="80" width="620" height="360" /><line x1="250" y1="80" x2="250" y2="440" /><line x1="90" y1="150" x2="710" y2="150" />
          {[0,1,2,3].map(i => <line key={i} x1="120" y1={200 + i * 52} x2={i === 0 ? 220 : 196} y2={200 + i * 52} stroke={i === 0 ? acc : faint} strokeWidth="10" />)}
          {[0,1,2].map(i => <g key={i}><rect x={286 + i * 140} y="182" width="116" height="92" /><line x1={306 + i * 140} y1="244" x2={356 + i * 140} y2="244" stroke={acc} strokeWidth="8" /></g>)}
          {[0,1,2,3].map(i => <g key={i}><line x1="286" y1={322 + i * 30} x2="680" y2={322 + i * 30} stroke={faint} /><circle cx="300" cy={322 + i * 30} r="6" fill={i === 1 ? acc : ink} stroke="none" /></g>)}</g>)}
        {b.n === "03" && (<g stroke={ink} fill="none" strokeWidth="3">
          {[0,1,2].map(i => <g key={i}><rect x={100 + i * 215} y="90" width="180" height="300" />
            {i === 0 && <circle cx="190" cy="220" r="62" fill={acc} stroke="none" />}
            {i === 1 && <path d="M330 290 L405 150 L480 290 Z" fill={ink} stroke="none" />}
            {i === 2 && <rect x="585" y="158" width="110" height="124" fill="none" stroke={acc} strokeWidth="10" />}
            <line x1={124 + i * 215} y1="336" x2={214 + i * 215} y2="336" strokeWidth="9" />
            <line x1={124 + i * 215} y1="362" x2={176 + i * 215} y2="362" stroke={faint} strokeWidth="9" /></g>)}
          <line x1="100" y1="440" x2="700" y2="440" /><rect x="560" y="424" width="140" height="34" fill={acc} stroke="none" /></g>)}
        {b.n === "04" && (<g stroke={ink} fill="none" strokeWidth="3">
          <line x1="90" y1="110" x2="710" y2="110" /><circle cx="120" cy="110" r="10" fill={acc} stroke="none" />
          <text x="88" y="268" fontFamily="Archivo, sans-serif" fontWeight="900" fontSize="118" letterSpacing="-4" fill={ink} stroke="none">ONE</text>
          <text x="88" y="382" fontFamily="Archivo, sans-serif" fontWeight="900" fontSize="118" letterSpacing="-4" fill="none" stroke={ink}>ARGUMENT</text>
          <line x1="560" y1="180" x2="700" y2="180" stroke={acc} strokeWidth="8" />
          {[0,1,2].map(i => <line key={i} x1="560" y1={222 + i * 34} x2={700 - i * 34} y2={222 + i * 34} stroke={faint} strokeWidth="9" />)}
          <rect x="90" y="424" width="170" height="40" fill={ink} stroke="none" /></g>)}
        {b.n === "05" && (<g stroke={ink} fill="none" strokeWidth="3">
          <rect x="100" y="80" width="250" height="360" />
          {[0,1,2,3,4,5].map(i => <line key={i} x1="132" y1={140 + i * 46} x2={318 - (i % 3) * 40} y2={140 + i * 46} stroke={i === 2 ? acc : faint} strokeWidth="10" />)}
          <path d="M350 260 H440" stroke={acc} strokeWidth="5" /><path d="M420 240 L445 260 L420 280" stroke={acc} strokeWidth="5" />
          <rect x="470" y="120" width="240" height="110" /><line x1="500" y1="162" x2="660" y2="162" strokeWidth="10" /><line x1="500" y1="196" x2="600" y2="196" stroke={faint} strokeWidth="10" />
          <rect x="470" y="280" width="240" height="110" stroke={acc} /><line x1="500" y1="322" x2="680" y2="322" strokeWidth="10" /><line x1="500" y1="356" x2="560" y2="356" stroke={acc} strokeWidth="10" /></g>)}
        {b.n === "06" && (<g stroke={ink} fill="none" strokeWidth="3">
          <line x1="100" y1="440" x2="700" y2="440" /><line x1="100" y1="440" x2="100" y2="90" />
          {[0,1,2,3].map(i => <line key={i} x1="100" y1={140 + i * 84} x2="700" y2={140 + i * 84} stroke={faint} strokeDasharray="3 9" />)}
          <polyline points="100,380 210,330 300,356 410,238 510,268 620,150 700,176" stroke={acc} strokeWidth="7" />
          {[210,410,620].map((x, i) => <circle key={x} cx={x} cy={[330,238,150][i]} r="11" fill={ink} stroke="none" />)}
          {[0,1,2,3,4].map(i => <rect key={i} x={140 + i * 112} y={440 - [70,110,88,150,124][i]} width="44" height={[70,110,88,150,124][i]} fill={faint} stroke="none" />)}</g>)}
      </svg>
      <div className={s.sceneFoot}><p>{b.d}</p><span className={s.sceneSerif}>{b.serif}</span></div>
    </div>
  );
}

export default function AwardHome() {
  const [open, setOpen] = useState<string | null>("01");
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [featured, setFeatured] = useState<Build>(builds[1]);
  const [hover, setHover] = useState<Build | null>(null);
  const [filter, setFilter] = useState("All");
  const [time, setTime] = useState("--:--:--");
  const [copied, setCopied] = useState(false);
  const [loadPct, setLoadPct] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [estType, setEstType] = useState(3);
  const [rush, setRush] = useState(false);
  const [retainer, setRetainer] = useState(false);
  const preview = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const detailRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const pos = useRef({ x: -500, y: -500, tx: -500, ty: -500 });

  useEffect(() => {
    const f = () => setTime(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Asia/Karachi" }).format(new Date()));
    f(); const id = setInterval(f, 1000); return () => clearInterval(id);
  }, []);

  /* floating index preview, lerped, clamped to viewport */
  useEffect(() => {
    if (!window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const loop = () => {
      const p = pos.current;
      p.x += (p.tx - p.x) * (reduced ? 1 : 0.12);
      p.y += (p.ty - p.y) * (reduced ? 1 : 0.12);
      if (preview.current) {
        const w = 360, h = 258;
        const x = Math.min(Math.max(p.x + 32, 12), window.innerWidth - w - 12);
        const y = Math.min(Math.max(p.y - h / 2, 12), window.innerHeight - h - 12);
        const tilt = reduced ? 0 : Math.max(-2.5, Math.min(2.5, (p.tx - p.x) * 0.018));
        preview.current.style.transform = `translate3d(${x}px,${y}px,0) rotate(${tilt}deg)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  /* master motion — Webflow-type: Lenis + GSAP ScrollTrigger throughout */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { setLoadPct(100); setLoaded(true); return; }
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.12, smoothWheel: true, touchMultiplier: 1.35 });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    lenis.stop();

    const ctx = gsap.context(() => {
      const counter = { v: 0 };
      gsap.timeline({ defaults: { ease: "power4.out" },
        onComplete: () => { setLoaded(true); lenis.start(); ScrollTrigger.refresh(); } })
        .to(counter, { v: 100, duration: 1, ease: "power2.inOut", onUpdate: () => setLoadPct(Math.round(counter.v)) })
        .to("[data-load-bar]", { scaleX: 1, duration: 1, ease: "power2.inOut" }, 0)
        .to("[data-load-fade]", { y: -24, opacity: 0, duration: 0.4, ease: "power3.in" }, "+=0.1")
        .to("[data-curtain]", { yPercent: -100, duration: 0.9, ease: "power4.inOut", stagger: 0.06 }, "-=0.12")
        .fromTo("[data-hero-char]", { yPercent: 116, rotate: 5 }, { yPercent: 0, rotate: 0, duration: 1.1, stagger: 0.035, clearProps: "transform" }, "-=0.5")
        .fromTo("[data-hero-line]", { scaleX: 0 }, { scaleX: 1, duration: 1, stagger: 0.08, ease: "power3.inOut" }, "-=0.85")
        .fromTo("[data-hero-in]", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, stagger: 0.08 }, "-=0.7")
        .fromTo("[data-header-in]", { y: -56, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75 }, "-=0.8");

      gsap.to("[data-progress]", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
      ScrollTrigger.create({ start: 90, end: "max", toggleClass: { targets: "[data-header]", className: s.topScrolled } });

      /* hero leaves: name rises slightly, serif line drifts opposite */
      gsap.to("[data-hero-title]", { yPercent: 12, opacity: 0.25, ease: "none",
        scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true } });
      gsap.to("[data-hero-serif]", { xPercent: -6, ease: "none",
        scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true } });

      /* marquee, velocity-reactive */
      const marquee = gsap.to("[data-marquee-track]", { xPercent: -50, duration: 26, ease: "none", repeat: -1 });
      ScrollTrigger.create({ onUpdate: (self) => {
        const v = gsap.utils.clamp(-3.5, 3.5, self.getVelocity() / -380);
        gsap.to(marquee, { timeScale: 1 + Math.abs(v), duration: 0.3, overwrite: true,
          onComplete: () => gsap.to(marquee, { timeScale: 1, duration: 0.9 }) });
        gsap.to("[data-marquee]", { skewX: v * -1.2, duration: 0.4, overwrite: "auto" });
      } });

      /* pinned manifesto, word by word */
      gsap.fromTo("[data-manifesto] .mword", { opacity: 0.14, y: 12 },
        { opacity: 1, y: 0, stagger: 0.05, ease: "none",
          scrollTrigger: { trigger: "[data-manifesto-wrap]", start: "top top", end: "+=120%", pin: true, scrub: 0.55, anticipatePin: 1 } });
      gsap.fromTo("[data-manifesto-rule]", { scaleX: 0 }, { scaleX: 1, ease: "none",
        scrollTrigger: { trigger: "[data-manifesto-wrap]", start: "top top", end: "+=120%", scrub: 0.55 } });

      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count || 0); const obj = { v: 0 };
        gsap.to(obj, { v: end, duration: 1.5, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => { el.textContent = String(Math.round(obj.v)).padStart(2, "0"); } });
      });

      gsap.utils.toArray<HTMLElement>("[data-split-scroll]").forEach((el) => {
        gsap.fromTo(el.querySelectorAll(".split-char"), { yPercent: 112, rotate: 4 },
          { yPercent: 0, rotate: 0, duration: 0.9, stagger: 0.026, ease: "power4.out", clearProps: "transform",
            scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { y: 52, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", clearProps: "transform",
          scrollTrigger: { trigger: el, start: "top 92%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((wrap) => {
        gsap.fromTo(wrap.children, { y: 44, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.09, ease: "power3.out", clearProps: "transform",
            scrollTrigger: { trigger: wrap, start: "top 88%", once: true } });
      });
      /* plates: clip opens while the drawing parallaxes inside */
      gsap.utils.toArray<HTMLElement>("[data-plate]").forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(10% 6% 10% 6%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "center center", scrub: 0.8 } });
        const inner = el.querySelector("[data-plate-inner]");
        if (inner) gsap.fromTo(inner, { yPercent: -4, scale: 1.06 }, { yPercent: 4, scale: 1.06, ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 } });
      });
      gsap.fromTo("[data-process-line]", { scaleX: 0 }, { scaleX: 1, ease: "none",
        scrollTrigger: { trigger: "[data-process]", start: "top 78%", end: "bottom 60%", scrub: 0.5 } });
      gsap.to("[data-footer-ghost]", { xPercent: 8, ease: "none",
        scrollTrigger: { trigger: "[data-footer]", start: "top bottom", end: "bottom bottom", scrub: true } });
    }, pageRef);

    /* magnetic actions */
    const mags = document.querySelectorAll<HTMLElement>("[data-magnetic]");
    const move = (e: MouseEvent) => {
      const el = e.currentTarget as HTMLElement; const r = el.getBoundingClientRect();
      gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.4, ease: "power3.out" });
      const inner = el.querySelector("[data-magnetic-inner]");
      if (inner) gsap.to(inner, { x: (e.clientX - r.left - r.width / 2) * 0.13, y: (e.clientY - r.top - r.height / 2) * 0.13, duration: 0.4, ease: "power3.out" });
    };
    const leave = (e: MouseEvent) => {
      gsap.to(e.currentTarget as HTMLElement, { x: 0, y: 0, duration: 0.85, ease: "elastic.out(1,0.38)" });
      const inner = (e.currentTarget as HTMLElement).querySelector("[data-magnetic-inner]");
      if (inner) gsap.to(inner, { x: 0, y: 0, duration: 0.85, ease: "elastic.out(1,0.38)" });
    };
    mags.forEach((el) => { el.addEventListener("mousemove", move); el.addEventListener("mouseleave", leave); });
    return () => {
      mags.forEach((el) => { el.removeEventListener("mousemove", move); el.removeEventListener("mouseleave", leave); });
      ctx.revert(); gsap.ticker.remove(tick); lenis.destroy(); lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!loaded || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo("[data-row]", { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, stagger: 0.06, ease: "power3.out", clearProps: "transform" });
    ScrollTrigger.refresh();
  }, [filter, loaded]);

  useEffect(() => {
    if (!loaded || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo("[data-feature-plate]", { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: 0.85, ease: "power4.inOut", clearProps: "clipPath" });
    gsap.fromTo("[data-feature-in]", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.75, stagger: 0.07, ease: "power3.out", clearProps: "transform" });
  }, [featured, loaded]);

  const toggle = (n: string) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (open === n) {
      const el = detailRefs.current[n];
      if (el && !reduced) gsap.to(el, { height: 0, opacity: 0, duration: 0.5, ease: "power3.inOut",
        onComplete: () => { setOpen(null); ScrollTrigger.refresh(); } });
      else setOpen(null);
      return;
    }
    setOpen(n);
    requestAnimationFrame(() => {
      const el = detailRefs.current[n];
      if (el && !reduced) {
        gsap.fromTo(el, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: 0.7, ease: "power3.inOut",
          clearProps: "height", onComplete: () => ScrollTrigger.refresh() });
        gsap.fromTo(el.querySelectorAll("[data-case-in]"), { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, stagger: 0.07, delay: 0.1, ease: "power3.out", clearProps: "transform" });
      }
    });
  };

  const go = (e: React.MouseEvent, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const jump = () => {
      if (lenisRef.current) lenisRef.current.scrollTo(target, { offset: -64, immediate: reduced });
      else target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    };
    if (reduced) { jump(); return; }
    gsap.timeline()
      .set("[data-wipe]", { transformOrigin: "bottom" })
      .to("[data-wipe]", { scaleY: 1, duration: 0.45, ease: "power4.inOut", stagger: 0.05 })
      .add(jump)
      .set("[data-wipe]", { transformOrigin: "top" })
      .to("[data-wipe]", { scaleY: 0, duration: 0.55, ease: "power4.inOut", stagger: 0.05 }, "+=0.06");
  };

  const visible = builds.filter((b) => filter === "All" || b.cat === filter);
  const estBase = estimateTypes[estType].base;
  const estLow = Math.round(estBase * (rush ? 1.25 : 1));
  const estHigh = Math.round(estBase * 1.4 * (rush ? 1.25 : 1));
  const estMail = `mailto:${EMAIL}?subject=${encodeURIComponent("January build slot — " + estimateTypes[estType].label)}&body=${encodeURIComponent(
    `Hello Zulfiqar,\n\nI am interested in a ${estimateTypes[estType].label.toLowerCase()}${rush ? " on a rush timeline" : ""}${retainer ? ", with monthly support after launch" : ""}.\nThe site estimate showed $${estLow}–$${estHigh}. I would like the $50 audit first.\n\nWhat I am building:\nWhen it has to ship:\n`)}`;

  return (
    <main ref={pageRef} className={s.page}
      onMouseMove={(e) => { pos.current.tx = e.clientX; pos.current.ty = e.clientY; }}>
      <a className={s.skip} href="#work">Skip to selected builds</a>
      <div className={s.progress} data-progress aria-hidden="true" />

      {!loaded && (
        <div className={s.loader} aria-hidden="true">
          {[0, 1, 2, 3].map((i) => <div key={i} className={s.curtain} data-curtain style={{ left: `${i * 25}%` }} />)}
          <div className={s.loaderInner} data-load-fade>
            <p className={s.loaderMeta}><span>Zulfiqar Ali — Faisalabad</span><span>One slot, January 2027</span></p>
            <p className={s.loaderPct}>{loadPct}<span>%</span></p>
            <div className={s.loaderTrack}><div className={s.loaderBar} data-load-bar /></div>
          </div>
        </div>
      )}
      <div className={s.wipeWrap} aria-hidden="true">
        {[0, 1, 2, 3].map((i) => <div key={i} className={s.wipe} data-wipe style={{ left: `${i * 25}%` }} />)}
      </div>

      <header className={s.top} data-header data-header-in>
        <a className={s.brand} href="#top" onClick={(e) => go(e, "top")} aria-label="Zulfiqar Ali, back to top">
          Zulfiqar Ali<em>.</em><span className={s.brandSub}>Product engineer</span>
        </a>
        <nav className={s.nav} aria-label="Sections">
          <a href="#work" onClick={(e) => go(e, "work")}>Work</a>
          <a href="#index" onClick={(e) => go(e, "index")}>Index</a>
          <a href="#rates" onClick={(e) => go(e, "rates")}>Rates</a>
          <a href="#process" onClick={(e) => go(e, "process")}>Process</a>
        </nav>
        <span className={s.place}>Faisalabad — <time className={s.clock}>{time}</time> PKT</span>
        <a data-magnetic className={s.cta} href={`mailto:${EMAIL}?subject=January%20build%20slot`}>
          <span data-magnetic-inner>Start a build</span>
        </a>
      </header>

      {/* ---------- hero: the name is the image ---------- */}
      <section className={s.hero} id="top" data-hero aria-label="Introduction">
        <div className={s.heroMetaTop}>
          <span data-hero-in><i className={s.dot} aria-hidden="true" /> One slot open — January 2027</span>
          <span data-hero-in className={s.hideMobile}>SaaS · Agents · Websites · Shopify</span>
          <span data-hero-in>Audit $50, credited</span>
        </div>
        <div className={s.rule} data-hero-line aria-hidden="true" />
        <h1 data-hero-title aria-label="Zulfiqar Ali">
          <span className={s.line}>{"ZULFIQAR".split("").map((c, i) => <span key={i} data-hero-char aria-hidden="true">{c}</span>)}</span>
          <span className={`${s.line} ${s.line2}`}>
            {"ALI".split("").map((c, i) => <span key={i} data-hero-char aria-hidden="true">{c}</span>)}
            <em data-hero-char aria-hidden="true">.</em>
            <span className={s.heroSerif} data-hero-serif aria-hidden="true">one build, finished properly</span>
          </span>
        </h1>
        <div className={s.rule} data-hero-line aria-hidden="true" />
        <div className={s.heroRow}>
          <p className={s.heroLead} data-hero-in>
            I build SaaS products, automated agents, websites and Shopify stores
            for founders who need <span className={s.serif}>customers</span>, not prototypes.
          </p>
          <dl className={s.heroFacts} data-hero-in>
            <div><dt>Availability</dt><dd>1 slot — Jan 2027</dd></div>
            <div><dt>Scope</dt><dd>Fixed, in writing</dd></div>
            <div><dt>First step</dt><dd>$50 audit, credited</dd></div>
            <div><dt>Based</dt><dd>Faisalabad, PKT</dd></div>
          </dl>
          <div className={s.heroAction} data-hero-in>
            <a data-magnetic className={s.bigCta} href={`mailto:${EMAIL}?subject=January%20build%20slot`}>
              <span data-magnetic-inner>Claim the January slot</span>
            </a>
            <a className={s.textLink} href="#work" onClick={(e) => go(e, "work")}>See the builds first</a>
          </div>
        </div>
      </section>

      <div className={s.marquee} data-marquee aria-hidden="true">
        <div className={s.marqueeTrack} data-marquee-track>
          {[0, 1].map((n) => <span key={n}>SaaS products&nbsp;&nbsp;—&nbsp;&nbsp;Automated agents&nbsp;&nbsp;—&nbsp;&nbsp;Websites&nbsp;&nbsp;—&nbsp;&nbsp;Shopify stores&nbsp;&nbsp;—&nbsp;&nbsp;<i>one slot, January 2027</i>&nbsp;&nbsp;—&nbsp;&nbsp;</span>)}
        </div>
      </div>

      {/* ---------- featured diptych ---------- */}
      <section className={s.feature} id="work" aria-labelledby="work-h">
        <div className={s.label}>
          <h2 id="work-h" data-split-scroll><Split text="Selected builds" /></h2>
          <span>Concept builds, simulated data — the standard you can buy</span>
          <span className={s.labelCount}>06</span>
        </div>
        <div className={s.diptych}>
          <div className={s.featurePlate} data-plate data-feature-plate key={featured.n}>
            <Scene b={featured} />
          </div>
          <div className={s.featureSide}>
            <p className={s.micro} data-feature-in>{featured.n} / 06 — {featured.k}</p>
            <h3 className={s.featureTitle} data-feature-in>{featured.t}</h3>
            <p className={s.featureSerif} data-feature-in>{featured.serif}</p>
            <p className={s.featureText} data-feature-in><strong>Problem.</strong> {featured.problem}<br /><strong>Decision.</strong> {featured.decision}</p>
            <ul className={s.featureList} data-feature-in>
              {featured.deliverables.map((d) => <li key={d}>{d}</li>)}
            </ul>
            <p className={s.featureMeta} data-feature-in>{featured.w} · {featured.p} · Concept build, simulated data</p>
            <a data-magnetic data-feature-in className={s.caseCta}
              href={`mailto:${EMAIL}?subject=${encodeURIComponent(featured.t + " — January slot")}`}>
              <span data-magnetic-inner>Build something like this</span>
            </a>
            <div className={s.featureNav} role="group" aria-label="Choose a featured build">
              {builds.map((b) => (
                <button key={b.n} type="button" aria-pressed={featured.n === b.n}
                  className={featured.n === b.n ? s.featureOn : ""} onClick={() => setFeatured(b)}>
                  <span>{b.n}</span>{b.t}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- pinned manifesto ---------- */}
      <section className={s.manifestoWrap} data-manifesto-wrap aria-label="How I work">
        <p className={s.microLight}>The rule of the chair</p>
        <p className={s.manifesto} data-manifesto>
          {MANIFESTO.split(" ").map((w, i) => <span key={i} className="mword">{w} </span>)}
        </p>
        <div className={s.manifestoRule} data-manifesto-rule aria-hidden="true" />
        <div className={s.stats}>
          <div><strong><span data-count="1">01</span></strong><span>build slot at a time</span></div>
          <div><strong><span data-count="6">06</span></strong><span>concept builds, labelled</span></div>
          <div><strong>$<span data-count="50">50</span></strong><span>audit, credited in full</span></div>
          <div><strong><span data-count="4">04</span></strong><span>steps, no surprises</span></div>
        </div>
      </section>

      {/* ---------- hairline index ---------- */}
      <section className={s.work} id="index" aria-labelledby="index-h">
        <div className={s.label}>
          <h2 id="index-h" data-split-scroll><Split text="The index" /></h2>
          <span>Open a build for the detail</span>
          <span className={s.labelCount}>{String(visible.length).padStart(2, "0")}</span>
        </div>
        <div className={s.filters} role="group" aria-label="Filter builds">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f}
              className={filter === f ? s.filterOn : ""} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
        {visible.map((b) => {
          const isOpen = open === b.n;
          return (
            <article key={b.n} className={s.rowWrap} data-row>
              <button type="button" className={s.row} aria-expanded={isOpen} aria-controls={`case-${b.n}`}
                onClick={() => toggle(b.n)}
                onMouseEnter={() => setHover(b)} onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(b)} onBlur={() => setHover(null)}>
                <span className={s.num}>{b.n}</span>
                <span className={s.title}>{b.t} <i>{b.serif}</i></span>
                <span className={s.kind}>{b.k}</span>
                <span className={s.weeks}>{b.w}</span>
                <span className={s.price}>{b.p}</span>
                <span className={s.meta} aria-hidden="true">{b.k} · {b.w} · {b.p}</span>
                <span className={`${s.plus} ${isOpen ? s.plusOpen : ""}`} aria-hidden="true">+</span>
              </button>
              {isOpen && (
                <div className={s.detail} id={`case-${b.n}`} role="region" aria-label={`${b.t} details`}
                  ref={(el) => { detailRefs.current[b.n] = el; }}>
                  <div data-case-in data-plate><Scene b={b} /></div>
                  <div className={s.caseText}>
                    <p data-case-in><strong>Problem.</strong> {b.problem}</p>
                    <p data-case-in><strong>Decision.</strong> {b.decision}</p>
                    <ul data-case-in>{b.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
                    <p className={s.caseMeta} data-case-in>{b.w} · {b.p} · Concept build, simulated data</p>
                    <a data-magnetic data-case-in className={s.caseCta}
                      href={`mailto:${EMAIL}?subject=${encodeURIComponent(b.t + " — January slot")}`}>
                      <span data-magnetic-inner>Build something like this</span>
                    </a>
                  </div>
                </div>
              )}
            </article>
          );
        })}
        {hover && <div ref={preview} className={s.preview} aria-hidden="true"><Scene b={hover} small /></div>}
      </section>

      {/* ---------- rates + estimator diptych ---------- */}
      <section className={s.rates} id="rates" aria-labelledby="rates-h">
        <div className={s.label}>
          <h2 id="rates-h" data-split-scroll><Split text="Rates, in writing" /></h2>
          <span>Beginner rates, rising after first paid projects</span>
          <span className={s.labelCount}>USD</span>
        </div>
        <div className={s.ratesGrid}>
          <div data-stagger>
            {rates.map((r) => (
              <div key={r[0]} className={s.rate}>
                <span>{r[0]}{r[2] && <em className={s.tag}>{r[2]}</em>}</span>
                <strong>{r[1]}</strong>
              </div>
            ))}
            <p className={s.ratesNote}>Every build starts with the $50 audit. If we go ahead, that $50 comes off the build price — in writing, before work starts.</p>
          </div>
          <div className={s.estimator} data-reveal aria-labelledby="est-h">
            <p className={s.micro}>Estimate your build</p>
            <h3 id="est-h">What would yours <span className={s.serif}>cost?</span></h3>
            <div className={s.estTypes} role="group" aria-label="Build type">
              {estimateTypes.map((t, i) => (
                <button key={t.label} type="button" aria-pressed={estType === i}
                  className={estType === i ? s.estOn : ""} onClick={() => setEstType(i)}>
                  {t.label}<span>from ${t.base}</span>
                </button>
              ))}
            </div>
            <label className={s.estToggle}>
              <input type="checkbox" checked={rush} onChange={(e) => setRush(e.target.checked)} />
              <span>Rush timeline <small>+25%</small></span>
            </label>
            <label className={s.estToggle}>
              <input type="checkbox" checked={retainer} onChange={(e) => setRetainer(e.target.checked)} />
              <span>Monthly support after launch <small>$250 / mo</small></span>
            </label>
            <p className={s.estResult} aria-live="polite">
              <span>Estimated range</span>
              <strong>${estLow.toLocaleString()} – ${estHigh.toLocaleString()}</strong>
              {retainer && <small>plus $250 / mo support</small>}
            </p>
            <a data-magnetic className={s.bigCta} href={estMail}>
              <span data-magnetic-inner>Start with the $50 audit</span>
            </a>
            <p className={s.estNote}>An estimate, not a quote. The audit fixes the exact price and ship date in writing.</p>
          </div>
        </div>
      </section>

      {/* ---------- process ---------- */}
      <section className={s.process} id="process" aria-labelledby="process-h" data-process>
        <div className={s.label}>
          <h2 id="process-h" data-split-scroll><Split text="How the slot runs" /></h2>
          <span>Four steps, no surprises</span>
          <span className={s.labelCount}>04</span>
        </div>
        <div className={s.processLine} data-process-line aria-hidden="true" />
        <div data-stagger>
          {steps.map((st) => (
            <div key={st[0]} className={s.step}>
              <span className={s.stepNum}>{st[0]}</span>
              <h3>{st[1]}</h3>
              <p>{st[2]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- FAQ diptych ---------- */}
      <section className={s.faq} aria-labelledby="faq-h">
        <div className={s.faqSide}>
          <p className={s.micro}>Before you write</p>
          <h2 id="faq-h" data-split-scroll><Split text="Plain answers" /></h2>
          <p data-reveal>Anything else, ask in the email. You get a plain answer either way — including if the slot does not fit.</p>
        </div>
        <div>
          {faqs.map((f, i) => (
            <div key={f[0]} className={s.faqItem}>
              <button type="button" aria-expanded={faqOpen === i} aria-controls={`faq-${i}`}
                onClick={() => setFaqOpen(faqOpen === i ? null : i)}>
                <span>{f[0]}</span>
                <span className={`${s.plus} ${faqOpen === i ? s.plusOpen : ""}`} aria-hidden="true">+</span>
              </button>
              {faqOpen === i && <p id={`faq-${i}`} className={s.faqAnswer}>{f[1]}</p>}
            </div>
          ))}
        </div>
      </section>

      {/* ---------- footer ---------- */}
      <footer className={s.footer} data-footer>
        <div className={s.footerGhost} data-footer-ghost aria-hidden="true">JANUARY — JANUARY</div>
        <p className={s.microLight}>One slot — January 2027</p>
        <p className={s.footBig} data-split-scroll><Split text="January has" /><br /><Split text="one chair" /><em>.</em></p>
        <p className={s.footSub} data-reveal>
          Tell me what you are building and when it has to ship. I reply with whether
          the slot fits — <span className={s.serifLight}>plainly, either way.</span>
        </p>
        <div className={s.footActions} data-reveal>
          <a data-magnetic className={s.mail} href={`mailto:${EMAIL}?subject=January%20build%20slot`}>
            <span data-magnetic-inner>{EMAIL}</span>
          </a>
          <button type="button" data-magnetic className={s.copy} aria-live="polite"
            onClick={async () => { try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2200); } catch { setCopied(false); } }}>
            <span data-magnetic-inner>{copied ? "Copied" : "Copy email"}</span>
          </button>
          <button type="button" data-magnetic className={s.copy} onClick={(e) => go(e, "top")}>
            <span data-magnetic-inner>Back to top ↑</span>
          </button>
        </div>
        <div className={s.foot}>
          <span>© 2026 Zulfiqar Ali — Faisalabad, Pakistan</span>
          <span>Concept builds, simulated data</span>
          <span>{time} PKT</span>
        </div>
      </footer>
    </main>
  );
}
