"use client";
import { useEffect, useRef, useState } from "react";
import s from "./AwardHome.module.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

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
const MANIFESTO = "Most founders do not need more features. They need one product, finished properly, in front of customers — on a date that was agreed before the work began.";

function Split({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className} aria-label={text}>
      {text.split("").map((c, i) => (
        <span key={i} className="split-char" aria-hidden="true">{c === " " ? "\u00A0" : c}</span>
      ))}
    </span>
  );
}

function Scene({ b, small }: { b: Build; small?: boolean }) {
  return (
    <div className={`${s.scene} ${small ? s.sceneSmall : ""} ${b.light ? s.sceneLight : ""}`} style={{ background: b.c }} aria-hidden="true">
      <div className={s.sceneGlow} data-parallax="-14" />
      <div className={s.sceneTop}><span data-parallax="10">{b.n}</span><span className={s.sceneKind}>{b.k}</span></div>
      <div className={s.mock} data-parallax="-7">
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
  const [loadPct, setLoadPct] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [hIndex, setHIndex] = useState(1);
  const preview = useRef<HTMLDivElement>(null);
  const pageRef = useRef<HTMLElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const detailRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const pos = useRef({ x: -400, y: -400, tx: -400, ty: -400 });
  const cur = useRef({ x: -100, y: -100, tx: -100, ty: -100 });

  useEffect(() => {
    const f = () => setTime(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Asia/Karachi" }).format(new Date()));
    f(); const id = setInterval(f, 1000); return () => clearInterval(id);
  }, []);

  /* floating preview + custom cursor share one rAF */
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
      const c = cur.current;
      c.x += (c.tx - c.x) * (reduced ? 1 : 0.18);
      c.y += (c.ty - c.y) * (reduced ? 1 : 0.18);
      if (cursorRef.current) cursorRef.current.style.transform = `translate3d(${c.x}px,${c.y}px,0) translate(-50%,-50%)`;
      if (cursorDotRef.current) cursorDotRef.current.style.transform = `translate3d(${c.tx}px,${c.ty}px,0) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const view = t.closest("[data-cursor='view']");
      const link = t.closest("a,button");
      cursorRef.current?.classList.toggle(s.cursorView, !!view);
      cursorRef.current?.classList.toggle(s.cursorLink, !!link && !view);
    };
    document.addEventListener("mouseover", over);
    return () => { cancelAnimationFrame(raf); document.removeEventListener("mouseover", over); };
  }, []);

  /* master motion system */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { setLoadPct(100); setLoaded(true); return; }
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, touchMultiplier: 1.4 });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    lenis.stop();

    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      /* ---- preloader: counter, then curtain columns lift, hero plays ---- */
      const counter = { v: 0 };
      const intro = gsap.timeline({
        defaults: { ease: "power4.out" },
        onComplete: () => { setLoaded(true); lenis.start(); ScrollTrigger.refresh(); },
      });
      intro
        .to(counter, { v: 100, duration: 1.15, ease: "power2.inOut", onUpdate: () => setLoadPct(Math.round(counter.v)) })
        .to("[data-load-bar]", { scaleX: 1, duration: 1.15, ease: "power2.inOut" }, 0)
        .to("[data-load-fade]", { y: -26, opacity: 0, duration: 0.45, ease: "power3.in" }, "+=0.12")
        .to("[data-curtain]", { yPercent: -100, duration: 0.95, ease: "power4.inOut", stagger: 0.07 }, "-=0.15")
        .fromTo("[data-hero-char]", { yPercent: 118, rotate: 7 }, { yPercent: 0, rotate: 0, duration: 1.15, stagger: 0.04, clearProps: "transform" }, "-=0.55")
        .fromTo("[data-hero-in]", { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.09 }, "-=0.7")
        .fromTo("[data-header-in]", { y: -70, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, "-=0.75");

      /* ---- scroll progress + header state ---- */
      gsap.to("[data-progress]", { scaleX: 1, ease: "none",
        scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
      ScrollTrigger.create({
        start: 80, end: "max",
        toggleClass: { targets: "[data-header]", className: s.topScrolled },
      });

      /* ---- hero scrub: name drifts/scales, meta fades as you leave ---- */
      gsap.to("[data-hero-title]", { yPercent: 16, scale: 0.965, opacity: 0.32, ease: "none",
        scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true } });
      gsap.to("[data-hero-ghost]", { xPercent: -14, ease: "none",
        scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true } });

      /* ---- marquee: infinite loop, velocity-reactive ---- */
      const marquee = gsap.to("[data-marquee-track]", { xPercent: -50, duration: 22, ease: "none", repeat: -1 });
      ScrollTrigger.create({
        onUpdate: (self) => {
          const v = gsap.utils.clamp(-4, 4, self.getVelocity() / -350);
          gsap.to(marquee, { timeScale: 1 + Math.abs(v), duration: 0.35, overwrite: true,
            onComplete: () => gsap.to(marquee, { timeScale: 1, duration: 0.8 }) });
          gsap.to("[data-marquee]", { skewX: v * -1.6, duration: 0.4, overwrite: "auto" });
        },
      });

      /* ---- pinned manifesto: words light up on scrub ---- */
      gsap.to("[data-manifesto] .mword", { opacity: 1, y: 0, stagger: 0.06, ease: "none",
        scrollTrigger: { trigger: "[data-manifesto-wrap]", start: "top top", end: "+=130%", pin: true, scrub: 0.6, anticipatePin: 1 } });
      gsap.fromTo("[data-manifesto-rule]", { scaleX: 0 }, { scaleX: 1, ease: "none",
        scrollTrigger: { trigger: "[data-manifesto-wrap]", start: "top top", end: "+=130%", scrub: 0.6 } });

      /* ---- counters ---- */
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count || 0);
        const obj = { v: 0 };
        gsap.to(obj, { v: end, duration: 1.6, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
          onUpdate: () => { el.textContent = String(Math.round(obj.v)).padStart(2, "0"); } });
      });

      /* ---- horizontal work: pinned scrub on desktop ---- */
      mm.add("(min-width: 901px)", () => {
        const track = document.querySelector<HTMLElement>("[data-h-track]");
        const wrap = document.querySelector<HTMLElement>("[data-h-wrap]");
        if (!track || !wrap) return;
        const dist = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const tween = gsap.to(track, { x: () => -dist(), ease: "none",
          scrollTrigger: {
            trigger: wrap, start: "top top", end: () => "+=" + dist(),
            pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true,
            onUpdate: (self) => {
              setHIndex(1 + Math.round(self.progress * (builds.length - 1)));
              gsap.set("[data-h-progress]", { scaleX: self.progress });
            },
          } });
        gsap.utils.toArray<HTMLElement>("[data-h-panel] [data-parallax]").forEach((el) => {
          gsap.fromTo(el, { xPercent: -6 }, { xPercent: 6, ease: "none",
            scrollTrigger: { trigger: el, containerAnimation: tween, start: "left right", end: "right left", scrub: true } });
        });
        gsap.utils.toArray<HTMLElement>("[data-h-panel]").forEach((el) => {
          gsap.fromTo(el, { rotate: 1.4, scale: 0.96 }, { rotate: 0, scale: 1, ease: "none",
            scrollTrigger: { trigger: el, containerAnimation: tween, start: "left 95%", end: "left 45%", scrub: true } });
        });
      });

      /* ---- split headings, reveals, parallax, scene scale ---- */
      gsap.utils.toArray<HTMLElement>("[data-split-scroll]").forEach((el) => {
        gsap.fromTo(el.querySelectorAll(".split-char"),
          { yPercent: 115, rotate: 5 },
          { yPercent: 0, rotate: 0, duration: 0.9, stagger: 0.028, ease: "power4.out", clearProps: "transform",
            scrollTrigger: { trigger: el, start: "top 88%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { y: 64, opacity: 0, rotate: 0.6 },
          { y: 0, opacity: 1, rotate: 0, duration: 1.05, ease: "power3.out", clearProps: "transform",
            scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((wrap) => {
        gsap.fromTo(wrap.children, { y: 56, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.95, stagger: 0.1, ease: "power3.out", clearProps: "transform",
            scrollTrigger: { trigger: wrap, start: "top 86%", once: true } });
      });
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        if (el.closest("[data-h-panel]")) return;
        gsap.to(el, { yPercent: Number(el.dataset.parallax || -10), ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1 } });
      });
      gsap.utils.toArray<HTMLElement>("[data-scene-scale]").forEach((el) => {
        gsap.fromTo(el, { scale: 1.12, clipPath: "inset(6% 4% 6% 4%)" },
          { scale: 1, clipPath: "inset(0% 0% 0% 0%)", ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "center center", scrub: 1 } });
      });
      gsap.fromTo("[data-process-line]", { scaleX: 0 }, { scaleX: 1, ease: "none",
        scrollTrigger: { trigger: "[data-process]", start: "top 75%", end: "bottom 55%", scrub: 0.6 } });
      gsap.to("[data-footer-ghost]", { xPercent: 10, ease: "none",
        scrollTrigger: { trigger: "[data-footer]", start: "top bottom", end: "bottom bottom", scrub: true } });
    }, pageRef);

    /* magnetic buttons */
    const mags = document.querySelectorAll<HTMLElement>("[data-magnetic]");
    const move = (e: MouseEvent) => {
      const el = e.currentTarget as HTMLElement; const r = el.getBoundingClientRect();
      gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.32, y: (e.clientY - r.top - r.height / 2) * 0.32, duration: 0.4, ease: "power3.out" });
      const inner = el.querySelector("[data-magnetic-inner]");
      if (inner) gsap.to(inner, { x: (e.clientX - r.left - r.width / 2) * 0.14, y: (e.clientY - r.top - r.height / 2) * 0.14, duration: 0.4, ease: "power3.out" });
    };
    const leave = (e: MouseEvent) => {
      gsap.to(e.currentTarget as HTMLElement, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1,0.38)" });
      const inner = (e.currentTarget as HTMLElement).querySelector("[data-magnetic-inner]");
      if (inner) gsap.to(inner, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1,0.38)" });
    };
    mags.forEach((el) => { el.addEventListener("mousemove", move); el.addEventListener("mouseleave", leave); });

    return () => {
      mags.forEach((el) => { el.removeEventListener("mousemove", move); el.removeEventListener("mouseleave", leave); });
      mm.revert(); ctx.revert(); gsap.ticker.remove(tick); lenis.destroy(); lenisRef.current = null;
    };
  }, []);

  /* filter change: rows re-enter */
  useEffect(() => {
    if (!loaded || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo("[data-row]", { y: 38, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.07, ease: "power3.out", clearProps: "transform" });
    ScrollTrigger.refresh();
  }, [filter, loaded]);

  const toggle = (n: string) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (open === n) {
      const el = detailRefs.current[n];
      if (el && !reduced) {
        gsap.to(el, { height: 0, opacity: 0, duration: 0.55, ease: "power3.inOut",
          onComplete: () => { setOpen(null); ScrollTrigger.refresh(); } });
      } else setOpen(null);
      return;
    }
    setOpen(n);
    requestAnimationFrame(() => {
      const el = detailRefs.current[n];
      if (el && !reduced) {
        gsap.fromTo(el, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: 0.75, ease: "power3.inOut",
          clearProps: "height", onComplete: () => ScrollTrigger.refresh() });
        gsap.fromTo(el.querySelectorAll("[data-case-in]"), { y: 34, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.08, delay: 0.12, ease: "power3.out", clearProps: "transform" });
      }
    });
  };

  /* page transition: column wipe, then scroll */
  const go = (e: React.MouseEvent, id: string) => {
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const jump = () => {
      if (lenisRef.current) lenisRef.current.scrollTo(target, { offset: -70, immediate: reduced });
      else target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    };
    if (reduced) { jump(); return; }
    gsap.timeline()
      .set("[data-wipe]", { transformOrigin: "bottom" })
      .to("[data-wipe]", { scaleY: 1, duration: 0.5, ease: "power4.inOut", stagger: 0.06 })
      .add(jump)
      .set("[data-wipe]", { transformOrigin: "top" })
      .to("[data-wipe]", { scaleY: 0, duration: 0.6, ease: "power4.inOut", stagger: 0.06 }, "+=0.08");
  };

  const visible = builds.filter((b) => filter === "All" || b.cat === filter);

  return (
    <main ref={pageRef} className={s.page}
      onMouseMove={(e) => { pos.current.tx = e.clientX; pos.current.ty = e.clientY; cur.current.tx = e.clientX; cur.current.ty = e.clientY; }}>
      <a className={s.skip} href="#work">Skip to selected builds</a>
      <div className={s.grain} aria-hidden="true" />
      <div className={s.progress} data-progress aria-hidden="true" />
      <div ref={cursorRef} className={s.cursor} aria-hidden="true"><span>View</span></div>
      <div ref={cursorDotRef} className={s.cursorDot} aria-hidden="true" />

      {/* preloader */}
      {!loaded && (
        <div className={s.loader} aria-hidden="true">
          {[0, 1, 2, 3].map((i) => <div key={i} className={s.curtain} data-curtain style={{ left: `${i * 25}%` }} />)}
          <div className={s.loaderInner} data-load-fade>
            <p className={s.loaderName}>Zulfiqar Ali<em>.</em></p>
            <p className={s.loaderPct}>{loadPct}<span>%</span></p>
            <div className={s.loaderTrack}><div className={s.loaderBar} data-load-bar /></div>
            <p className={s.loaderSub}>One slot — January 2027</p>
          </div>
        </div>
      )}

      {/* page-transition wipe */}
      <div className={s.wipeWrap} aria-hidden="true">
        {[0, 1, 2, 3].map((i) => <div key={i} className={s.wipe} data-wipe style={{ left: `${i * 25}%` }} />)}
      </div>

      <header className={s.top} data-header data-header-in>
        <a className={s.brand} href="#top" onClick={(e) => go(e, "top")} aria-label="Zulfiqar Ali, back to top">Zulfiqar Ali<em>.</em></a>
        <nav className={s.nav} aria-label="Sections">
          <a href="#work" onClick={(e) => go(e, "work")}>Work</a>
          <a href="#rates" onClick={(e) => go(e, "rates")}>Rates</a>
          <a href="#process" onClick={(e) => go(e, "process")}>Process</a>
        </nav>
        <span className={s.place}>Faisalabad — <time className={s.clock}>{time}</time> PKT</span>
        <a data-magnetic className={s.cta} href={`mailto:${EMAIL}?subject=January%20build%20slot`}><span data-magnetic-inner>Start a build</span></a>
      </header>

      <section className={s.hero} id="top" data-hero>
        <div className={s.heroGhost} data-hero-ghost aria-hidden="true">ALI — ALI — ALI</div>
        <p className={s.slot} data-hero-in><i aria-hidden="true" /> One slot open — January 2027</p>
        <h1 data-hero-title aria-label="Zulfiqar Ali">
          <span className={s.line}>{"ZULFIQAR".split("").map((c, i) => <span key={i} data-hero-char aria-hidden="true">{c}</span>)}</span>
          <span className={`${s.line} ${s.line2}`}>{"ALI".split("").map((c, i) => <span key={i} data-hero-char aria-hidden="true">{c}</span>)}<em data-hero-char aria-hidden="true">.</em></span>
        </h1>
        <div className={s.heroRow}>
          <p data-hero-in>I build SaaS products, automated agents, websites and Shopify stores for founders who need customers, not prototypes.</p>
          <p className={s.promise} data-hero-in>One build at a time.<br />Shipped on the date agreed.</p>
        </div>
        <ul className={s.heroMeta} data-hero-in>
          <li>Audit $50, credited</li>
          <li>Fixed scope in writing</li>
          <li>Concept builds below, simulated data</li>
        </ul>
        <p className={s.scrollCue} data-hero-in aria-hidden="true"><span />Scroll</p>
      </section>

      <div className={s.marquee} data-marquee aria-hidden="true">
        <div className={s.marqueeTrack} data-marquee-track>
          {[0, 1].map((n) => <span key={n}>SaaS products&nbsp;&nbsp;·&nbsp;&nbsp;Automated agents&nbsp;&nbsp;·&nbsp;&nbsp;Websites&nbsp;&nbsp;·&nbsp;&nbsp;Shopify stores&nbsp;&nbsp;·&nbsp;&nbsp;One slot, January 2027&nbsp;&nbsp;·&nbsp;&nbsp;</span>)}
        </div>
      </div>

      {/* pinned manifesto + counters */}
      <section className={s.manifestoWrap} data-manifesto-wrap aria-label="How I work">
        <p className={s.manifesto} data-manifesto>
          {MANIFESTO.split(" ").map((w, i) => <span key={i} className="mword">{w} </span>)}
        </p>
        <div className={s.manifestoRule} data-manifesto-rule aria-hidden="true" />
        <div className={s.stats}>
          <div><strong><span data-count="1">01</span></strong><span>build slot at a time</span></div>
          <div><strong><span data-count="6">06</span></strong><span>concept builds below</span></div>
          <div><strong>$<span data-count="50">50</span></strong><span>audit, credited</span></div>
          <div><strong><span data-count="4">04</span></strong><span>steps, no surprises</span></div>
        </div>
      </section>

      {/* horizontal work */}
      <section className={s.hWrap} data-h-wrap id="work" aria-labelledby="work-h">
        <div className={s.hHead}>
          <h2 id="work-h" data-split-scroll><Split text="Selected builds" /></h2>
          <span>Concept builds, simulated data</span>
          <span className={s.hCount} aria-hidden="true">{String(hIndex).padStart(2, "0")} / 06</span>
        </div>
        <div className={s.hViewport}>
          <div className={s.hTrack} data-h-track>
            {builds.map((b) => (
              <article key={b.n} className={s.hPanel} data-h-panel>
                <button type="button" className={s.hCard} data-cursor="view"
                  aria-label={`${b.t} — open details below`}
                  onClick={(e) => { setFilter("All"); setOpen(b.n); go(e, "index"); }}>
                  <Scene b={b} />
                  <span className={s.hMeta}><strong>{b.t}</strong><span>{b.k} · {b.w} · {b.p}</span></span>
                </button>
              </article>
            ))}
            <article className={`${s.hPanel} ${s.hEnd}`} data-h-panel>
              <p>Your product<br />could be<br /><em>next.</em></p>
              <a data-magnetic className={s.caseCta} href={`mailto:${EMAIL}?subject=January%20build%20slot`}><span data-magnetic-inner>Claim the January slot</span></a>
            </article>
          </div>
        </div>
        <div className={s.hProgressTrack} aria-hidden="true"><div className={s.hProgress} data-h-progress /></div>
      </section>

      {/* index + animated accordion */}
      <section className={s.work} id="index" aria-labelledby="index-h">
        <div className={s.label}><h2 id="index-h" data-split-scroll><Split text="The index" /></h2><span>Open a build for the detail</span></div>
        <div className={s.filters} role="group" aria-label="Filter builds">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} className={filter === f ? s.filterOn : ""} onClick={() => setFilter(f)}>{f}</button>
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
                <span className={s.title}>{b.t}</span>
                <span className={s.kind}>{b.k}</span>
                <span className={s.price}>{b.p}</span>
                <span className={s.meta} aria-hidden="true">{b.k} · {b.w} · {b.p}</span>
                <span className={`${s.plus} ${isOpen ? s.plusOpen : ""}`} aria-hidden="true">+</span>
              </button>
              {isOpen && (
                <div className={s.detail} id={`case-${b.n}`} role="region" aria-label={`${b.t} details`}
                  ref={(el) => { detailRefs.current[b.n] = el; }}>
                  <div data-case-in data-scene-scale><Scene b={b} /></div>
                  <div className={s.caseText}>
                    <p data-case-in><strong>Problem.</strong> {b.problem}</p>
                    <p data-case-in><strong>Decision.</strong> {b.decision}</p>
                    <ul data-case-in>{b.deliverables.map((d) => <li key={d}>{d}</li>)}</ul>
                    <p className={s.caseMeta} data-case-in>{b.w} · {b.p} · Concept build, simulated data</p>
                    <a data-magnetic data-case-in className={s.caseCta} href={`mailto:${EMAIL}?subject=${encodeURIComponent(b.t + " — January slot")}`}><span data-magnetic-inner>Build something like this</span></a>
                  </div>
                </div>
              )}
            </article>
          );
        })}
        {hover && <div ref={preview} className={s.preview} aria-hidden="true"><Scene b={hover} small /></div>}
      </section>

      <section className={s.rates} id="rates" aria-labelledby="rates-h">
        <div className={s.label}><h2 id="rates-h" data-split-scroll><Split text="Rates, in writing" /></h2><span>Beginner rates, rising after first paid projects</span></div>
        <div data-stagger>
          {rates.map((r) => (
            <div key={r[0]} className={s.rate}>
              <span>{r[0]}{r[2] && <em className={s.tag}>{r[2]}</em>}</span>
              <strong>{r[1]}</strong>
            </div>
          ))}
        </div>
        <p className={s.ratesNote} data-reveal>Every build starts with the $50 audit. If we go ahead, that $50 comes off the build price.</p>
      </section>

      <section className={s.process} id="process" aria-labelledby="process-h" data-process>
        <div className={s.label}><h2 id="process-h" data-split-scroll><Split text="How the slot runs" /></h2><span>Four steps, no surprises</span></div>
        <div className={s.processLine} data-process-line aria-hidden="true" />
        <div className={s.steps} data-stagger>
          {steps.map((st) => (
            <div key={st[0]} className={s.step}><span>{st[0]}</span><h3>{st[1]}</h3><p>{st[2]}</p></div>
          ))}
        </div>
      </section>

      <footer className={s.footer} data-footer>
        <div className={s.footerGhost} data-footer-ghost aria-hidden="true">JANUARY — JANUARY</div>
        <p className={s.footBig} data-split-scroll><Split text="January has" /><br /><Split text="one chair" /><em>.</em></p>
        <p className={s.footSub} data-reveal>Tell me what you are building and when it has to ship. I reply with whether the slot fits — plainly, either way.</p>
        <div className={s.footActions} data-reveal>
          <a data-magnetic className={s.mail} href={`mailto:${EMAIL}?subject=January%20build%20slot`}><span data-magnetic-inner>{EMAIL}</span></a>
          <button type="button" data-magnetic className={s.copy} aria-live="polite"
            onClick={async () => { try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2200); } catch { setCopied(false); } }}>
            <span data-magnetic-inner>{copied ? "Copied" : "Copy email"}</span>
          </button>
          <button type="button" data-magnetic className={s.copy} onClick={(e) => go(e, "top")}>
            <span data-magnetic-inner>Back to top ↑</span>
          </button>
        </div>
        <div className={s.foot}><span>© 2026 Zulfiqar Ali — Faisalabad, Pakistan</span><span>Concept builds, simulated data</span></div>
      </footer>
    </main>
  );
}
