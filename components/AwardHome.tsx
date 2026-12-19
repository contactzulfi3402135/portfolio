"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import s from "./AwardHome.module.css";

const EMAIL = "contact.zulfi3402135@icloud.com";

type Build = {
  title: string; kind: string; price: string; weeks: string;
  problem: string; call: string; role: string; tags: string[];
};

const BUILDS: Build[] = [
  { title: "Booking Agent", kind: "Automated agent", price: "from $250", weeks: "2 weeks",
    problem: "A clinic took bookings by phone all day. Staff repeated the same questions and slots still clashed.",
    call: "The agent asks three things, checks the real calendar, and books only slots that exist. Anything odd goes to a person with the full thread attached.",
    role: "Design and build, start to finish", tags: ["Next.js", "Calendar sync", "Email confirmations"] },
  { title: "Shopify Storefront", kind: "Shopify store", price: "from $250", weeks: "2 weeks",
    problem: "Good products, slow pages. Shoppers left before the first image finished loading.",
    call: "Rebuilt the theme around the product photo, cut every app that was not earning its place, and put checkout one tap from the grid.",
    role: "Theme build and speed work", tags: ["Shopify", "Theme design", "Cart and checkout"] },
  { title: "SaaS Client Portal", kind: "SaaS product", price: "from $750", weeks: "4 weeks",
    problem: "Clients emailed for invoices and status updates because the product had no home for them.",
    call: "One portal for plans, invoices, and progress. Clients help themselves, and the inbox goes quiet.",
    role: "Product design and full build", tags: ["Next.js", "Stripe billing", "Postgres"] },
  { title: "B2B SaaS Site", kind: "Website", price: "from $350", weeks: "2 weeks",
    problem: "A strong tool with a homepage that read like a feature list. Visitors could not tell who it was for.",
    call: "Rewrote the page around one buyer and one outcome, then built it fast enough that the demo button is never the slow part.",
    role: "Copy structure and build", tags: ["Next.js", "TypeScript", "Analytics"] },
  { title: "Support Agent", kind: "Automated agent", price: "from $250", weeks: "2 weeks",
    problem: "The same twenty questions filled the support queue every week, and real problems waited behind them.",
    call: "The agent answers from the help docs and shows its source. When the docs run out, it hands over to a person instead of guessing.",
    role: "Design and build, start to finish", tags: ["Docs search", "Citations", "Human handoff"] },
  { title: "Ops Dashboard", kind: "SaaS product", price: "from $750", weeks: "4 weeks",
    problem: "The team ran on spreadsheets and memory. Nobody could see what was stuck until a customer complained.",
    call: "One screen for the queue, the numbers that matter, and approvals. Stuck work turns red before it turns into a complaint.",
    role: "Product design and full build", tags: ["React", "Live data", "Approvals"] },
];

const SERVICES = [
  { name: "Automated agent", rate: "from $250", time: "2 weeks",
    includes: "One job done well: bookings, support answers, or follow-ups. Connected to your calendar, inbox, or docs, with a person stepping in when it should." },
  { name: "Shopify store", rate: "from $250", time: "2 weeks",
    includes: "Theme built around your products, fast pages, clean checkout, and the few apps that actually pay for themselves." },
  { name: "Website", rate: "from $350", time: "2 weeks",
    includes: "A site that says who it is for in the first screen, loads fast on a phone, and turns visits into calls or signups." },
  { name: "SaaS product", rate: "from $750", time: "4 weeks",
    includes: "Accounts, billing, and the core workflow your customers pay for. Built to launch, not to demo." },
];

const PROCESS = [
  { phase: "Scope", when: "Days 1 to 3", text: "We write down what ships, what it costs, and the date. Fixed price, agreed before work starts. The $50 audit comes off the bill if we build." },
  { phase: "Build", when: "Weeks 1 to 3", text: "You get a working link early and watch it grow. One builder, so nothing gets lost between a designer, a developer, and a manager." },
  { phase: "Check", when: "Final days", text: "Tested on phones and laptops, slow connections included. You try the real thing, not screenshots of it." },
  { phase: "Ship", when: "The date agreed", text: "Live on your domain with handover notes in plain words. A $250 a month retainer keeps me on call after launch if you want it." },
];

const PROFILE: [string, string][] = [
  ["Headline", "Product Engineer for SaaS Founders"],
  ["Based in", "Faisalabad, Pakistan"],
  ["Timezone", "PKT, UTC+5"],
  ["Overlap", "Europe all day, US mornings"],
  ["Languages", "English and Urdu"],
  ["Rates", "Founding rates, from $250"],
  ["Availability", "One slot, January 2027"],
  ["Replies", "Within one working day"],
  ["Tools", "Next.js, TypeScript, React, Shopify, Stripe, Postgres"],
];

const FAQS = [
  { q: "Are the builds on this page real client work?",
    a: "They are concept builds with simulated data, labelled that way on every plate. They show how I think and what I can ship. I would rather show honest concepts than borrow someone else's results." },
  { q: "Why one slot at a time?",
    a: "Because you talk to the person building it. One product gets my full week, a fixed price, and a ship date I can keep. When the slot is taken, the next one opens the following month." },
  { q: "What does the $50 audit cover?",
    a: "I look at your current site, store, or product and write down what is costing you customers, in order of impact. If we build together, the $50 comes off the final bill." },
  { q: "How do we start?",
    a: "Email me what you want built and when it needs to ship. I reply within one working day with questions, a fixed price, and the earliest date I can honestly promise." },
  { q: "What happens after launch?",
    a: "You get handover notes and full access to everything. If you want me around for fixes and small features, the retainer is $250 a month, cancel any time." },
];

const TYPES = [
  { id: "agent", label: "Automated agent", low: 250, high: 400, weeks: 2 },
  { id: "shopify", label: "Shopify store", low: 250, high: 450, weeks: 2 },
  { id: "website", label: "Website", low: 350, high: 600, weeks: 2 },
  { id: "saas", label: "SaaS product", low: 750, high: 1200, weeks: 4 },
] as const;

function PlateArt({ index }: { index: number }) {
  const pink = "#ff4d9d", teal = "#007a87", ink = "#1d1a2e";
  const scenes = [
    <g key="a"><rect x="30" y="26" width="240" height="150" fill="none" stroke={teal} strokeWidth="7" />
      {[0,1,2,3].map(r => [0,1,2,3,4].map(c => (
        <rect key={`${r}-${c}`} x={46 + c * 44} y={44 + r * 32} width="30" height="20"
          fill={r === 1 && c === 2 ? pink : teal} opacity={r === 1 && c === 2 ? 1 : 0.35} />)))}
      <circle cx="162" cy="86" r="26" fill="none" stroke={pink} strokeWidth="7" /></g>,
    <g key="b"><path d="M95 70 L205 70 L222 190 L78 190 Z" fill={teal} opacity="0.85" />
      <path d="M118 70 a32 32 0 0 1 64 0" fill="none" stroke={pink} strokeWidth="9" />
      <circle cx="150" cy="132" r="30" fill={pink} style={{ mixBlendMode: "multiply" }} /></g>,
    <g key="c"><rect x="34" y="30" width="232" height="146" fill="none" stroke={ink} strokeWidth="7" />
      <rect x="34" y="30" width="232" height="30" fill={teal} />
      {[52, 92, 132, 172].map((x, i) => (
        <rect key={x} x={x} y={150 - i * 22} width="26" height={18 + i * 22} fill={i === 3 ? pink : teal} opacity={i === 3 ? 1 : 0.5} />))}
      <circle cx="238" cy="45" r="7" fill={pink} /></g>,
    <g key="d"><rect x="36" y="34" width="150" height="20" fill={ink} />
      <rect x="36" y="66" width="104" height="14" fill={teal} />
      <rect x="36" y="92" width="128" height="14" fill={teal} opacity="0.5" />
      <rect x="36" y="128" width="86" height="34" fill={pink} />
      <circle cx="228" cy="104" r="52" fill={teal} opacity="0.8" style={{ mixBlendMode: "multiply" }} />
      <circle cx="252" cy="82" r="34" fill={pink} opacity="0.85" style={{ mixBlendMode: "multiply" }} /></g>,
    <g key="e"><rect x="36" y="34" width="168" height="62" rx="16" fill={teal} />
      <rect x="96" y="112" width="168" height="62" rx="16" fill={pink} style={{ mixBlendMode: "multiply" }} />
      {[58, 92, 126].map(x => <circle key={x} cx={x} cy="65" r="9" fill="#fffdf6" />)}
      <rect x="118" y="134" width="104" height="12" fill="#fffdf6" />
      <rect x="118" y="154" width="70" height="12" fill="#fffdf6" opacity="0.7" /></g>,
    <g key="f"><path d="M44 176 A112 112 0 0 1 256 176" fill="none" stroke={teal} strokeWidth="16" />
      <path d="M44 176 A112 112 0 0 1 196 84" fill="none" stroke={pink} strokeWidth="16" />
      <line x1="150" y1="176" x2="206" y2="104" stroke={ink} strokeWidth="8" strokeLinecap="round" />
      <circle cx="150" cy="176" r="13" fill={ink} /></g>,
  ];
  return (
    <svg viewBox="0 0 300 210" role="img" aria-hidden="true" className={s.plateArt} preserveAspectRatio="xMidYMid meet">
      {scenes[index % scenes.length]}
    </svg>
  );
}

export default function AwardHome() {
  const root = useRef<HTMLDivElement>(null);
  const [openBuild, setOpenBuild] = useState<number | null>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [typeId, setTypeId] = useState<string>("agent");
  const [rush, setRush] = useState(false);
  const [retainer, setRetainer] = useState(false);
  const [copied, setCopied] = useState(false);
  const [clock, setClock] = useState("");

  useEffect(() => {
    const tick = () => setClock(new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit", minute: "2-digit", second: "2-digit",
      hour12: false, timeZone: "Asia/Karachi",
    }).format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.09 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    const ctx = gsap.context(() => {
      gsap.from("[data-layer-pink]", { x: 26, y: 16, duration: 1.4, ease: "power3.out" });
      gsap.from("[data-layer-teal]", { x: -26, y: -14, duration: 1.4, ease: "power3.out" });
      gsap.from("[data-hero-line]", { yPercent: 115, duration: 1, stagger: 0.12, ease: "power4.out", delay: 0.15 });
      gsap.to("[data-progress]", { scaleX: 1, ease: "none",
        scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 } });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, { y: 44, opacity: 0, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.utils.toArray<HTMLElement>("[data-plate]").forEach((el) => {
        gsap.from(el, { clipPath: "inset(0 0 100% 0)", duration: 1, ease: "power3.inOut",
          scrollTrigger: { trigger: el, start: "top 86%" } });
      });
      gsap.fromTo("[data-footer-name]", { xPercent: -2 }, { xPercent: 2, ease: "none",
        scrollTrigger: { trigger: "[data-footer]", start: "top bottom", end: "bottom bottom", scrub: 0.4 } });
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count || 0);
        const obj = { v: 0 };
        gsap.to(obj, { v: end, duration: 1.4, ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 92%" },
          onUpdate: () => { el.textContent = String(Math.round(obj.v)); } });
      });
    }, root);
    return () => { ctx.revert(); gsap.ticker.remove(raf); lenis.destroy(); };
  }, []);

  const type = TYPES.find((t) => t.id === typeId) ?? TYPES[0];
  const estimate = useMemo(() => {
    const mult = rush ? 1.4 : 1;
    const low = Math.round((type.low * mult) / 10) * 10;
    const high = Math.round((type.high * mult) / 10) * 10;
    const weeks = rush ? Math.max(1, type.weeks - 1) : type.weeks;
    const ship = new Date(2027, 0, 5 + weeks * 7);
    const shipText = ship.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
    return { low, high, weeks, shipText };
  }, [type, rush]);

  const claimHref = `mailto:${EMAIL}?subject=${encodeURIComponent("January slot: " + type.label)}&body=${encodeURIComponent(
    `Hi Zulfiqar,\n\nI want to claim the January 2027 slot for a ${type.label.toLowerCase()}.\nEstimate shown: $${estimate.low} to $${estimate.high}${rush ? " (rush)" : ""}${retainer ? ", plus the $250/month retainer" : ""}.\nShip date shown: ${estimate.shipText}.\n\nWhat I need built:\n`)}`;

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2200); }
    catch { setCopied(false); }
  };

  return (
    <div ref={root} className={s.page}>
      <a className={s.skip} href="#work">Skip to work</a>
      <div className={s.progress} data-progress aria-hidden="true" />

      <header className={s.header}>
        <a className={s.brand} href="#top" aria-label="Zulfiqar Ali, home">
          <span className={s.mark} aria-hidden="true"><i /><i /></span>
          <span className={s.brandText}>Zulfiqar Ali</span>
        </a>
        <nav className={s.nav} aria-label="Sections">
          <a href="#work">Work</a><a href="#services">Services</a>
          <a href="#rates">Rates</a><a href="#about">About</a>
        </nav>
        <span className={s.clock}>{clock ? `Faisalabad ${clock} PKT` : "Faisalabad, PKT"}</span>
        <a className={s.claimBtn} href="#rates">Claim the January slot</a>
      </header>

      <main id="top" className={s.wrap}>
        <section className={s.hero} aria-label="Introduction">
          <div className={s.dots} aria-hidden="true" />
          <p className={s.heroMeta}>Product Engineer for SaaS Founders, Faisalabad, Pakistan</p>
          <h1 className={s.poster} aria-label="Zulfiqar Ali">
            <span className={`${s.layer} ${s.layerPink}`} data-layer-pink aria-hidden="true">Zulfiqar<br />Ali</span>
            <span className={`${s.layer} ${s.layerTeal}`} data-layer-teal aria-hidden="true">Zulfiqar<br />Ali</span>
            <span className={s.layerMain}>Zulfiqar<br />Ali</span>
          </h1>
          <div className={s.heroGrid}>
            <div>
              <p className={s.statement}>
                <span className={s.lineMask}><span data-hero-line>Two inks, one builder,</span></span>
                <span className={s.lineMask}><span data-hero-line>one date kept.</span></span>
              </p>
              <p className={s.lede}>
                I design and build SaaS products, automated agents, websites, and Shopify stores
                for founders who need customers, not prototypes. Fixed scope, one build slot at
                a time, shipped on the date agreed.
              </p>
              <div className={s.heroActions}>
                <a className={s.btnInk} href="#rates">Price your build</a>
                <a className={s.btnGhost} href="#work">See the concept builds</a>
              </div>
            </div>
            <dl className={s.stats}>
              <div><dt>Build slot</dt><dd><span data-count="1">1</span>, January 2027</dd></div>
              <div><dt>Concept builds shown</dt><dd><span data-count="6">6</span>, labelled simulated</dd></div>
              <div><dt>Audit</dt><dd>$<span data-count="50">50</span>, credited to the build</dd></div>
              <div><dt>Replies</dt><dd>Within <span data-count="1">1</span> working day</dd></div>
            </dl>
          </div>
        </section>
      </main>

      <div className={s.marquee} aria-hidden="true">
        <div className={s.marqueeTrack}>
          {[0, 1].map((n) => (
            <span key={n}>SaaS products&nbsp;&nbsp;/&nbsp;&nbsp;Automated agents&nbsp;&nbsp;/&nbsp;&nbsp;Websites&nbsp;&nbsp;/&nbsp;&nbsp;Shopify stores&nbsp;&nbsp;/&nbsp;&nbsp;One slot, January 2027&nbsp;&nbsp;/&nbsp;&nbsp;</span>
          ))}
        </div>
      </div>

      <main className={s.wrap}>
        <section id="work" className={s.section} aria-label="Concept builds">
          <h2 className={s.h2} data-reveal>Printed proof, honestly labelled</h2>
          <p className={s.sectionLede} data-reveal>
            Six concept builds, each stamped simulated data. Press one open to read the problem,
            the call I made, and what it would cost you.
          </p>
          <div className={s.plates}>
            {BUILDS.map((b, i) => {
              const open = openBuild === i;
              return (
                <article key={b.title} className={`${s.plate} ${i % 2 ? s.plateOffset : ""}`} data-reveal>
                  <button className={s.plateHead} aria-expanded={open}
                    onClick={() => setOpenBuild(open ? null : i)}>
                    <span className={s.plateArtWrap} data-plate><PlateArt index={i} /></span>
                    <span className={s.plateTitleRow}>
                      <span className={s.plateTitle}>{b.title}</span>
                      <span className={s.stamp}>Concept build, simulated data</span>
                    </span>
                    <span className={s.plateMeta}>{b.kind}, {b.weeks}, {b.price}</span>
                  </button>
                  {open && (
                    <div className={s.plateBody}>
                      <p><strong>The problem.</strong> {b.problem}</p>
                      <p><strong>The call.</strong> {b.call}</p>
                      <p><strong>My role.</strong> {b.role}</p>
                      <ul className={s.tags}>{b.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <section id="services" className={s.section} aria-label="Services">
          <h2 className={s.h2} data-reveal>What you can book</h2>
          <div className={s.services}>
            {SERVICES.map((sv) => (
              <a key={sv.name} className={s.serviceRow} href="#rates" data-reveal>
                <span className={s.serviceName}>{sv.name}</span>
                <span className={s.serviceText}>{sv.includes}</span>
                <span className={s.serviceMeta}>{sv.time}<br />{sv.rate}</span>
              </a>
            ))}
          </div>
        </section>

        <section className={s.section} aria-label="Process">
          <h2 className={s.h2} data-reveal>How a build runs</h2>
          <ol className={s.process}>
            {PROCESS.map((p) => (
              <li key={p.phase} data-reveal>
                <p className={s.phase}>{p.phase}</p>
                <p className={s.when}>{p.when}</p>
                <p className={s.phaseText}>{p.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="rates" className={s.section} aria-label="Rates and estimator">
          <h2 className={s.h2} data-reveal>Founding rates, fixed before we start</h2>
          <div className={s.ratesGrid}>
            <ul className={s.rateList} data-reveal>
              <li><span>Audit, credited to your build</span><strong>$50</strong></li>
              <li><span>Automated agent</span><strong>from $250</strong></li>
              <li><span>Shopify store</span><strong>from $250</strong></li>
              <li><span>Website</span><strong>from $350</strong></li>
              <li><span>SaaS product</span><strong>from $750</strong></li>
              <li><span>Retainer after launch</span><strong>$250 / month</strong></li>
            </ul>
            <div className={s.estimator} data-reveal>
              <p className={s.estTitle}>Price your build</p>
              <div className={s.typeGrid} role="group" aria-label="Build type">
                {TYPES.map((t) => (
                  <button key={t.id} aria-pressed={typeId === t.id}
                    className={typeId === t.id ? s.typeOn : s.typeBtn}
                    onClick={() => setTypeId(t.id)}>{t.label}</button>
                ))}
              </div>
              <label className={s.toggle}>
                <input type="checkbox" checked={rush} onChange={(e) => setRush(e.target.checked)} />
                Rush it, plus 40 percent, one week sooner
              </label>
              <label className={s.toggle}>
                <input type="checkbox" checked={retainer} onChange={(e) => setRetainer(e.target.checked)} />
                Add the $250 a month retainer after launch
              </label>
              <p className={s.estOut} aria-live="polite">
                ${estimate.low} to ${estimate.high}
                {retainer ? " plus $250 a month" : ""}, about {estimate.weeks}{" "}
                {estimate.weeks === 1 ? "week" : "weeks"}, ships {estimate.shipText}.
              </p>
              <a className={s.btnPink} href={claimHref}>Claim the January slot by email</a>
              <p className={s.estNote}>No payment on this page. The email arrives with this scope already written.</p>
            </div>
          </div>
        </section>

        <section id="about" className={s.section} aria-label="About">
          <h2 className={s.h2} data-reveal>One builder. No handoffs.</h2>
          <p className={s.sectionLede} data-reveal>
            You brief the person who builds it, and that same person answers when something needs
            changing. That is the whole agency.
          </p>
          <dl className={s.profile} data-reveal>
            {PROFILE.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </section>

        <section className={s.section} aria-label="Questions">
          <h2 className={s.h2} data-reveal>Questions, answered plainly</h2>
          <div className={s.faqs}>
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <div key={f.q} className={s.faq} data-reveal>
                  <button className={s.faqQ} aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : i)}>
                    <span>{f.q}</span><span aria-hidden="true">{open ? "−" : "+"}</span>
                  </button>
                  {open && <p className={s.faqA}>{f.a}</p>}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer className={s.footer} data-footer>
        <div className={s.wrap}>
          <p className={s.footerLead}>The January slot is one build. Yours, if you write first.</p>
          <div className={s.footerActions}>
            <a className={s.btnPink} href={claimHref}>Claim the January slot</a>
            <button className={s.btnGhostLight} onClick={copyEmail} aria-live="polite">
              {copied ? "Email copied" : `Copy ${EMAIL}`}
            </button>
          </div>
          <p className={s.footerName} data-footer-name aria-hidden="true">Zulfiqar Ali</p>
          <p className={s.colophon}>
            Version 31. Zulfiqar Ali, Faisalabad, Pakistan. {clock ? `${clock} PKT. ` : ""}
            Concept builds on this page use simulated data.
          </p>
        </div>
      </footer>
    </div>
  );
}
