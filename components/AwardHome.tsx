"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import s from "./AwardHome.module.css";

const EMAIL = "contact.zulfi3402135@icloud.com";

const BUILDS = [
  { name: "Booking Agent", kind: "Automated agent", price: "from $250", weeks: "1–3 weeks", tags: ["Booking", "Calendar", "Reminders", "Handoff"], problem: "Calls and messages arrive after hours, and bookings get lost between inboxes.", call: "One agent answers, checks the calendar, books the slot, and hands hard cases to a person with the full thread attached." },
  { name: "SaaS Portal", kind: "SaaS product", price: "from $750", weeks: "3–5 weeks", tags: ["Dashboard", "Accounts", "Billing", "Reports"], problem: "Clients ask for status by message because there is nowhere for them to look.", call: "One login where each client sees their work, files, invoices, and next step — nothing extra to learn." },
  { name: "Shopify Store", kind: "Shopify store", price: "from $250", weeks: "1–3 weeks", tags: ["Storefront", "Checkout", "Speed", "Mobile"], problem: "A good product sits behind a slow store and a checkout that asks too much.", call: "Fewer steps to pay, pages that load fast on cheap phones, and product pages that answer price, size, and delivery up front." },
  { name: "B2B Website", kind: "Website", price: "from $350", weeks: "1–2 weeks", tags: ["Website", "Copy", "Forms", "Search"], problem: "The site lists everything the firm does and gives a buyer no reason to write.", call: "One claim per page, proof next to the claim, and a form short enough that people finish it." },
  { name: "Support Agent", kind: "Automated agent", price: "from $250", weeks: "1–3 weeks", tags: ["Support", "Documents", "Citations", "Handoff"], problem: "The same twenty questions eat the day, and answers drift from person to person.", call: "Answers come from your own documents, each one shows its source, and anything unsure goes to a person." },
  { name: "Ops Dashboard", kind: "SaaS product", price: "from $750", weeks: "3–5 weeks", tags: ["Queues", "Approvals", "Logs", "Alerts"], problem: "Work moves through chats and spreadsheets, so nobody can see what is stuck.", call: "Every job in one queue with an owner, a state, and a log — stuck work turns red before a client notices." },
];

const SERVICES = [
  { name: "Automated agent", rate: "from $250", dur: "1–3 weeks", inc: ["One job done end to end", "Calendar or document hookup", "Human handoff path", "Test run on your real cases"] },
  { name: "Shopify store", rate: "from $250", dur: "1–3 weeks", inc: ["Storefront and product pages", "Checkout setup", "Speed pass for mobile", "Launch checks with you"] },
  { name: "Website", rate: "from $350", dur: "1–2 weeks", inc: ["Pages written around one claim", "Contact and booking forms", "Search basics set up", "Fast on every screen size"] },
  { name: "SaaS product", rate: "from $750", dur: "3–5 weeks", inc: ["Accounts and dashboard", "Billing hookup", "Admin view for you", "Ship date agreed in writing"] },
];

const STEPS = [
  { n: "01", t: "Audit first", d: "A $50 audit of what you have and what you want built. The fee comes off the build price if we go ahead." },
  { n: "02", t: "Fixed scope", d: "One page: what gets built, what it costs, when it ships. No open-ended hourly meter." },
  { n: "03", t: "Build in the open", d: "You get a working link early and watch it grow. One builder, no handoffs, replies within one working day." },
  { n: "04", t: "Ship and stay", d: "Launch on the date agreed. A $250/mo retainer keeps me on call for fixes and small additions." },
];

const PROFILE: [string, string][] = [
  ["Headline", "Product Engineer for SaaS Founders"],
  ["Based", "Faisalabad, Pakistan"],
  ["Timezone", "PKT, UTC+5"],
  ["Overlap", "Europe day, US morning"],
  ["Languages", "English · Urdu"],
  ["Rate", "Audit $50 · builds from $250"],
  ["Availability", "One slot — January 2027"],
  ["Response", "Within one working day"],
];

const QA = [
  { q: "Why are the prices low?", a: "I am early in my career and pricing to win first clients, not because the work is thin. The audit is $50 and comes off the build price." },
  { q: "Are these builds real client work?", a: "No. Every build on this screen is a concept build with simulated data, labelled as such. I will not invent clients or numbers." },
  { q: "How does the January slot work?", a: "One build at a time. We agree scope, price, and ship date in writing after the audit. No payment is taken on this page." },
  { q: "What does the price include?", a: "The build, launch checks, and fixes for anything broken at launch. Hosting and third-party fees stay in your name." },
  { q: "Can we talk across timezones?", a: "Yes. I work PKT (UTC+5), overlap the European day and the US morning, and reply within one working day in English or Urdu." },
];

const TABS = ["work", "services", "process", "about", "questions"] as const;
type Tab = (typeof TABS)[number];

const EST = [
  { id: "agent", label: "Agent", base: 250 },
  { id: "shopify", label: "Shopify", base: 250 },
  { id: "website", label: "Website", base: 350 },
  { id: "saas", label: "SaaS", base: 750 },
] as const;

export default function AwardHome() {
  const [tab, setTab] = useState<Tab>("work");
  const [idx, setIdx] = useState(0);
  const [est, setEst] = useState<(typeof EST)[number]["id"]>("agent");
  const [rush, setRush] = useState(false);
  const [retainer, setRetainer] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openQ, setOpenQ] = useState(0);
  const [clock, setClock] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const cable = useRef<SVGPathElement>(null);

  useEffect(() => {
    const tick = () =>
      setClock(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(`.${s.top}`, { y: -60, opacity: 0, duration: 0.7, ease: "power3.out" });
      gsap.from(`.${s.jack}`, { x: -40, opacity: 0, duration: 0.5, stagger: 0.07, delay: 0.2, ease: "back.out(1.6)" });
      gsap.from(`.${s.readout}`, { y: 50, opacity: 0, duration: 0.8, delay: 0.3, ease: "power3.out" });
      gsap.from(`.${s.side} > *`, { x: 40, opacity: 0, duration: 0.6, stagger: 0.1, delay: 0.4, ease: "power3.out" });
    }, root);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const p = cable.current;
    if (!p || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const len = p.getTotalLength();
    gsap.fromTo(p, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.7, ease: "power2.out" });
    gsap.fromTo(`.${s.readInner}`, { opacity: 0, y: 24, rotate: -0.6 }, { opacity: 1, y: 0, rotate: 0, duration: 0.55, ease: "power3.out" });
  }, [idx, tab]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") { setTab("work"); setIdx((i) => (i + 1) % BUILDS.length); }
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") { setTab("work"); setIdx((i) => (i + BUILDS.length - 1) % BUILDS.length); }
      const n = Number(e.key);
      if (n >= 1 && n <= 6) { setTab("work"); setIdx(n - 1); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const b = BUILDS[idx];
  const base = EST.find((e) => e.id === est)!.base;
  const low = Math.round((base * (rush ? 1.4 : 1)) / 10) * 10;
  const high = Math.round((low * 1.6) / 10) * 10;
  const claim = useMemo(() => {
    const body = `Hello Zulfiqar,\n\nI want the January 2027 slot.\nBuild type: ${est}\nRush: ${rush ? "yes" : "no"}\nRetainer after launch: ${retainer ? "yes, $250/mo" : "no"}\nEstimate shown: $${low}–$${high}\n\nStart with the $50 audit, credited toward the build.`;
    return `mailto:${EMAIL}?subject=${encodeURIComponent("January slot — " + est)}&body=${encodeURIComponent(body)}`;
  }, [est, rush, retainer, low, high]);

  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard unavailable */ }
  };

  const jackY = (idx + 0.5) * 100;

  return (
    <div className={s.screen} ref={root}>
      <a className={s.skip} href="#readout">Skip to the work</a>
      <header className={s.top}>
        <p className={s.brand}>ZULFIQAR ALI <span>product engineer</span></p>
        <p className={s.topMeta}>FAISALABAD, PK · {clock} PKT</p>
        <p className={s.slot}><i aria-hidden /> ONE SLOT — JANUARY 2027</p>
        <p className={s.ver}>VERSION 24</p>
      </header>

      <main className={s.board}>
        <nav className={s.panel} aria-label="Concept builds">
          <p className={s.panelHead}>PATCH IN A BUILD <span>keys 1–6</span></p>
          <div className={s.jacks}>
            <svg className={s.cables} viewBox="0 0 100 600" preserveAspectRatio="none" aria-hidden>
              <path ref={cable} d={`M6 ${jackY} C 55 ${jackY}, 55 300, 100 300`} fill="none" stroke="#ffb000" strokeWidth="3" />
            </svg>
            {BUILDS.map((x, i) => (
              <button key={x.name} type="button" className={`${s.jack} ${i === idx && tab === "work" ? s.jackOn : ""}`}
                aria-pressed={i === idx && tab === "work"}
                onClick={() => { setIdx(i); setTab("work"); }}>
                <i className={s.lamp} aria-hidden />
                <span className={s.jackNo}>{String(i + 1).padStart(2, "0")}</span>
                <span className={s.jackName}>{x.name}</span>
                <span className={s.jackPrice}>{x.price}</span>
              </button>
            ))}
          </div>
          <p className={s.panelFoot}>Every build here is a concept build, simulated data.</p>
        </nav>

        <section className={s.readout} id="readout" aria-live="polite">
          <div className={s.tabs} role="tablist" aria-label="Sections">
            {TABS.map((t) => (
              <button key={t} type="button" role="tab" aria-selected={tab === t}
                className={`${s.tab} ${tab === t ? s.tabOn : ""}`} onClick={() => setTab(t)}>{t}</button>
            ))}
          </div>

          <div className={s.readInner} key={tab + idx}>
            {tab === "work" && (
              <>
                <p className={s.kicker}>{b.kind} · {b.weeks} · {b.price} <em>concept build · simulated data</em></p>
                <h1 className={s.title}>{b.name}</h1>
                <div className={s.cols}>
                  <div><h2>The problem</h2><p>{b.problem}</p></div>
                  <div><h2>The call</h2><p>{b.call}</p></div>
                </div>
                <dl className={s.rows}>
                  <div><dt>Role</dt><dd>Design + build, one person</dd></div>
                  <div><dt>Parts</dt><dd>{b.tags.join(" · ")}</dd></div>
                  <div><dt>Time</dt><dd>{b.weeks}</dd></div>
                  <div><dt>Price</dt><dd>{b.price} · audit $50 credited</dd></div>
                </dl>
                <div className={s.prevNext}>
                  <button type="button" onClick={() => setIdx((idx + BUILDS.length - 1) % BUILDS.length)}>← previous</button>
                  <span>{String(idx + 1).padStart(2, "0")} / 06</span>
                  <button type="button" onClick={() => setIdx((idx + 1) % BUILDS.length)}>next →</button>
                </div>
              </>
            )}
            {tab === "services" && (
              <>
                <p className={s.kicker}>Four things I build <em>fixed scope, ship date in writing</em></p>
                <h1 className={s.title}>Services</h1>
                {SERVICES.map((x) => (
                  <article key={x.name} className={s.svc}>
                    <header><h2>{x.name}</h2><p>{x.rate} · {x.dur}</p></header>
                    <ul>{x.inc.map((i) => <li key={i}>{i}</li>)}</ul>
                  </article>
                ))}
              </>
            )}
            {tab === "process" && (
              <>
                <p className={s.kicker}>How a build runs <em>one at a time</em></p>
                <h1 className={s.title}>Process</h1>
                {STEPS.map((x) => (
                  <article key={x.n} className={s.step}><span>{x.n}</span><div><h2>{x.t}</h2><p>{x.d}</p></div></article>
                ))}
              </>
            )}
            {tab === "about" && (
              <>
                <p className={s.kicker}>The builder <em>no handoffs</em></p>
                <h1 className={s.title}>One builder.<br />No handoffs.</h1>
                <p className={s.bio}>I am Zulfiqar Ali, a product engineer in Faisalabad. I design and build SaaS products, automated agents, websites, and Shopify stores for founders who need the thing shipped, not a deck about the thing. You talk to the person writing the code, and the ship date is agreed before we start.</p>
                <dl className={s.profile}>
                  {PROFILE.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
                </dl>
                <p className={s.tools}>Tools: Next.js · TypeScript · React · Shopify · GSAP motion · booking, checkout, and support systems</p>
              </>
            )}
            {tab === "questions" && (
              <>
                <p className={s.kicker}>Plain answers <em>before you write</em></p>
                <h1 className={s.title}>Questions</h1>
                {QA.map((x, i) => (
                  <div key={x.q} className={s.qa}>
                    <button type="button" aria-expanded={openQ === i} onClick={() => setOpenQ(openQ === i ? -1 : i)}>
                      {x.q}<span aria-hidden>{openQ === i ? "−" : "+"}</span>
                    </button>
                    {openQ === i && <p>{x.a}</p>}
                  </div>
                ))}
              </>
            )}
          </div>
        </section>

        <aside className={s.side} aria-label="Estimate and claim the slot">
          <div className={s.ticket}>
            <p className={s.ticketHead}>SLOT CLAIM — JAN 2027</p>
            <p className={s.ticketSub}>Audit $50 first, credited toward the build. No payment on this page.</p>
            <div className={s.estBtns} role="group" aria-label="Build type">
              {EST.map((e) => (
                <button key={e.id} type="button" aria-pressed={est === e.id}
                  className={est === e.id ? s.estOn : ""} onClick={() => setEst(e.id)}>{e.label}</button>
              ))}
            </div>
            <label className={s.toggle}><input type="checkbox" checked={rush} onChange={(e) => setRush(e.target.checked)} /> Rush build (+40%)</label>
            <label className={s.toggle}><input type="checkbox" checked={retainer} onChange={(e) => setRetainer(e.target.checked)} /> Retainer after launch ($250/mo)</label>
            <p className={s.range} aria-live="polite">${low}–${high}{retainer ? " + $250/mo" : ""}</p>
            <a className={s.claim} href={claim}>Claim the January slot →</a>
            <button type="button" className={s.copy} onClick={copy}>{copied ? "Email copied" : "Copy " + EMAIL}</button>
          </div>
          <dl className={s.mini}>
            <div><dt>Based</dt><dd>Faisalabad, Pakistan</dd></div>
            <div><dt>Hours</dt><dd>PKT UTC+5 · Europe + US morning</dd></div>
            <div><dt>Languages</dt><dd>English · Urdu</dd></div>
            <div><dt>Reply</dt><dd>Within one working day</dd></div>
          </dl>
        </aside>
      </main>

      <footer className={s.ticker} aria-hidden>
        <div className={s.tickerTrack}>
          {[0, 1].map((k) => (
            <span key={k}>SAAS PRODUCTS ✦ AUTOMATED AGENTS ✦ WEBSITES ✦ SHOPIFY STORES ✦ AUDIT $50 CREDITED ✦ BUILDS FROM $250 ✦ ONE SLOT — JANUARY 2027 ✦ CONCEPT BUILDS, SIMULATED DATA ✦&nbsp;</span>
          ))}
        </div>
      </footer>
    </div>
  );
}
