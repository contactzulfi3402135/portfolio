"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import styles from "./AwardHome.module.css";

const EMAIL = "contact.zulfi3402135@icloud.com";

type Build = { name: string; kind: string; problem: string; call: string; role: string; tags: string[]; weeks: string; price: string; hue: string };
const BUILDS: Build[] = [
  { name: "Booking Agent", kind: "Automated agent", problem: "A clinic loses bookings after hours because nobody answers the phone or the inbox.", call: "An agent that answers, checks the calendar, books the slot, and sends the reminder — with a human handoff the moment a case gets tricky.", role: "Design + build", tags: ["Next.js", "Calendar", "WhatsApp"], weeks: "2 weeks", price: "from $250", hue: "#ffd400" },
  { name: "SaaS Client Portal", kind: "SaaS product", problem: "Clients email for invoices, files, and status updates because there is no single place to look.", call: "One portal: accounts, plans, checkout, invoices, and a dashboard the owner reads in ten seconds.", role: "Design + build", tags: ["Next.js", "Stripe", "Postgres"], weeks: "4–6 weeks", price: "from $750", hue: "#f4f1e8" },
  { name: "Shopify Storefront", kind: "Shopify store", problem: "A good product buried in a slow theme, with filters that fight the shopper.", call: "A fast storefront with plain filters, quick view, and a cart that never loses the buyer.", role: "Design + build", tags: ["Shopify", "Liquid", "CRO"], weeks: "2–3 weeks", price: "from $250", hue: "#ffb59e" },
  { name: "B2B SaaS Site", kind: "Website", problem: "Founders explain the product on calls because the site never says what it does.", call: "A site that states the offer in one line, shows the product working, and prices it in the open.", role: "Design + build", tags: ["Next.js", "TypeScript", "SEO"], weeks: "2 weeks", price: "from $350", hue: "#b9d7c5" },
  { name: "Support Agent", kind: "Automated agent", problem: "The same twenty questions eat the support inbox every single day.", call: "An agent grounded in the help docs, answering with citations, handing off when unsure.", role: "Design + build", tags: ["RAG", "Docs", "Handoff"], weeks: "2–3 weeks", price: "from $250", hue: "#a8c8ec" },
  { name: "Ops Dashboard", kind: "SaaS product", problem: "Operations live in five tabs and a spreadsheet nobody trusts.", call: "One screen: the numbers that matter, the live log, and approvals that take one click.", role: "Design + build", tags: ["React", "Charts", "APIs"], weeks: "4 weeks", price: "from $750", hue: "#e3c8f2" },
];

const SERVICES = [
  { name: "Automated agents", includes: "Booking, support, and ops agents wired into your tools, with human handoff built in.", time: "2–3 weeks", rate: "from $250" },
  { name: "Shopify stores", includes: "Storefront, product pages, filters, cart, and checkout set up to sell from day one.", time: "2–3 weeks", rate: "from $250" },
  { name: "Websites", includes: "A site that says what you do in one line and turns readers into calls.", time: "2 weeks", rate: "from $350" },
  { name: "SaaS products", includes: "Accounts, billing, dashboards, and the core workflow — a product customers can pay for.", time: "4–6 weeks", rate: "from $750" },
];

const TYPES = [
  { id: "agent", label: "Automated agent", base: 250, weeks: 2 },
  { id: "shopify", label: "Shopify store", base: 250, weeks: 2 },
  { id: "website", label: "Website", base: 350, weeks: 2 },
  { id: "saas", label: "SaaS product", base: 750, weeks: 5 },
] as const;
const FEATURES = [
  { id: "payments", label: "Payments", add: 150 },
  { id: "accounts", label: "User accounts", add: 150 },
  { id: "dashboard", label: "Dashboard", add: 200 },
  { id: "integrations", label: "Tool integrations", add: 120 },
  { id: "copy", label: "Copy written for you", add: 100 },
] as const;

const FAQS = [
  { q: "Are these real client projects?", a: "No. Every build shown here is a concept build with simulated data, labelled that way on the page. What you are judging is the standard of the work and how I think, not a client list I do not have yet." },
  { q: "Why are the rates low?", a: "Founding rates. I am building a client base, so the first builds are priced to start, not to stay. The audit is $50 and credited toward the build if we go ahead." },
  { q: "How does the January slot work?", a: "One build at a time. We agree the scope and the ship date before work starts, you get progress as it happens, and the product ships on the date agreed." },
  { q: "Where are you, and when do you work?", a: "Faisalabad, Pakistan — PKT, UTC+5. That overlaps the European working day and US mornings. I reply within one working day, in English or Urdu." },
  { q: "What do you need from me to start?", a: "One call or one long email: what the product must do, who pays for it, and what exists already. From there I write the scope, the price, and the date." },
];

function useClock() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const tick = () => setNow(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date()));
    tick(); const t = setInterval(tick, 1000); return () => clearInterval(t);
  }, []);
  return now;
}

export default function AwardHome() {
  const root = useRef<HTMLDivElement>(null);
  const clock = useClock();
  const [open, setOpen] = useState(0);
  const [faq, setFaq] = useState(0);
  const [copied, setCopied] = useState(false);
  const [type, setType] = useState<(typeof TYPES)[number]>(TYPES[3]);
  const [feats, setFeats] = useState<string[]>(["payments", "dashboard"]);
  const [rush, setRush] = useState(false);
  const [retainer, setRetainer] = useState(false);

  const estimate = useMemo(() => {
    let total = type.base + FEATURES.filter(f => feats.includes(f.id)).reduce((s, f) => s + f.add, 0);
    if (rush) total = Math.round(total * 1.4);
    const weeks = Math.max(1, type.weeks + Math.floor(feats.length / 2) - (rush ? 1 : 0));
    const ship = new Date(2027, 0, 5 + weeks * 7);
    return { low: total, high: Math.round(total * 1.35), weeks, shipLabel: ship.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) };
  }, [type, feats, rush]);

  const claimHref = `mailto:${EMAIL}?subject=${encodeURIComponent("January slot — " + type.label)}&body=${encodeURIComponent(`Hi Zulfiqar,\n\nI want the January slot for a ${type.label.toLowerCase()}.\nFeatures: ${feats.length ? FEATURES.filter(f => feats.includes(f.id)).map(f => f.label).join(", ") : "core only"}${rush ? "\nRush: yes" : ""}${retainer ? "\nRetainer after launch: yes ($250/mo)" : ""}\nEstimate shown on site: $${estimate.low}–$${estimate.high}, about ${estimate.weeks} weeks, ship around ${estimate.shipLabel}.\n\nAbout the product:\n`)}`;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.09 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf); gsap.ticker.lagSmoothing(0);
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-line]", { yPercent: 115 }, { yPercent: 0, duration: 1.05, ease: "power4.out", stagger: 0.09, delay: 0.1 });
      gsap.fromTo("[data-machine]", { y: 60, rotate: 1.5, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.45 });
      gsap.to("[data-portrait]", { yPercent: -10, ease: "none", scrollTrigger: { trigger: "[data-hero]", start: "top top", end: "bottom top", scrub: true } });
      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach(el => {
        gsap.fromTo(el, { y: 46, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.utils.toArray<HTMLElement>("[data-plate]").forEach((el, i) => {
        gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "power4.inOut", scrollTrigger: { trigger: el, start: "top 85%" }, delay: (i % 2) * 0.08 });
      });
      gsap.to("[data-marquee]", { xPercent: -50, duration: 22, ease: "none", repeat: -1 });
      gsap.to("[data-progress]", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
      gsap.fromTo("[data-footname]", { xPercent: 4 }, { xPercent: -4, ease: "none", scrollTrigger: { trigger: "[data-footer]", start: "top bottom", end: "bottom bottom", scrub: true } });
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach(el => {
        const end = Number(el.dataset.count || 0); const obj = { v: 0 };
        gsap.to(obj, { v: end, duration: 1.4, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 92%" }, onUpdate: () => { el.textContent = String(Math.round(obj.v)); } });
      });
    }, root);
    return () => { ctx.revert(); gsap.ticker.remove(raf); lenis.destroy(); };
  }, []);

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard unavailable */ }
  };

  return (
    <div ref={root} className={styles.page}>
      <a className={styles.skip} href="#work">Skip to work</a>
      <div className={styles.progress} data-progress aria-hidden="true" />
      <header className={styles.header}>
        <a href="#top" className={styles.brand}>Zulfiqar Ali<span>Product engineer</span></a>
        <nav className={styles.nav} aria-label="Sections">
          <a href="#work">Work</a><a href="#services">Services</a><a href="#rates">Rates</a><a href="#about">About</a><a href="#questions">Questions</a>
        </nav>
        <div className={styles.headMeta}>
          <span>Faisalabad {clock} PKT</span>
          <a className={styles.headCta} href="#claim">Claim the January slot</a>
        </div>
      </header>
      <main id="top">
        <section className={styles.hero} data-hero>
          <div className={styles.heroLeft}>
            <p className={styles.kicker}>SaaS products · Automated agents · Websites · Shopify stores</p>
            <h1 className={styles.h1}>
              <span className={styles.mask}><span data-line>Try the</span></span>
              <span className={styles.mask}><span data-line>product</span></span>
              <span className={styles.mask}><span data-line>before you</span></span>
              <span className={styles.mask}><span data-line>buy it.</span></span>
            </h1>
            <p className={styles.lede}>I am Zulfiqar Ali. I build one product at a time and ship it on the date agreed. The panel beside this text is not a picture of my work — it is my work. Price your build, see the date, then decide.</p>
            <div className={styles.heroStats}>
              <div><strong data-count="1">1</strong><span>build at a time</span></div>
              <div><strong>$<span data-count="50">50</span></strong><span>audit, credited</span></div>
              <div><strong data-count="6">6</strong><span>concept builds below</span></div>
              <div><strong>Jan 27</strong><span>one slot open</span></div>
            </div>
            <div className={styles.portraitWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img data-portrait src="/cut.webp" alt="Zulfiqar Ali" className={styles.portrait} />
              <p>Zulfiqar Ali — Faisalabad, Pakistan. English · Urdu. Replies within one working day.</p>
            </div>
          </div>
          <div className={styles.machine} data-machine id="claim">
            <div className={styles.machineHead}><span>Scope your build</span><span className={styles.live}><i />Live</span></div>
            <p className={styles.machineLabel}>What are we building?</p>
            <div className={styles.typeGrid} role="group" aria-label="Build type">
              {TYPES.map(t => (
                <button key={t.id} type="button" aria-pressed={type.id === t.id} className={type.id === t.id ? styles.typeOn : styles.type} onClick={() => setType(t)}>{t.label}<small>from ${t.base}</small></button>
              ))}
            </div>
            <p className={styles.machineLabel}>What must it do?</p>
            <div className={styles.featGrid}>
              {FEATURES.map(f => {
                const on = feats.includes(f.id);
                return <button key={f.id} type="button" aria-pressed={on} className={on ? styles.featOn : styles.feat} onClick={() => setFeats(on ? feats.filter(x => x !== f.id) : [...feats, f.id])}>{on ? "✓ " : "+ "}{f.label}<small> +${f.add}</small></button>;
              })}
            </div>
            <div className={styles.toggles}>
              <button type="button" aria-pressed={rush} className={rush ? styles.featOn : styles.feat} onClick={() => setRush(!rush)}>Rush build <small>+40%</small></button>
              <button type="button" aria-pressed={retainer} className={retainer ? styles.featOn : styles.feat} onClick={() => setRetainer(!retainer)}>Retainer after launch <small>$250/mo</small></button>
            </div>
            <div className={styles.readout} aria-live="polite">
              <div><span>Estimate</span><strong>${estimate.low}–${estimate.high}</strong></div>
              <div><span>Build time</span><strong>about {estimate.weeks} weeks</strong></div>
              <div><span>Ship date</span><strong>{estimate.shipLabel}</strong></div>
            </div>
            <a className={styles.claimBtn} href={claimHref}>Claim the January slot with this scope</a>
            <p className={styles.machineNote}>No payment on this page. The button opens an email with your scope already written. Final price is fixed in writing before work starts.</p>
          </div>
        </section>

        <div className={styles.marquee} aria-hidden="true">
          <div data-marquee className={styles.marqueeTrack}>
            {Array.from({ length: 2 }).map((_, i) => <span key={i}>One builder — no handoffs — one product — one date, kept — founding rates — concept builds labelled simulated —&nbsp;</span>)}
          </div>
        </div>

        <section id="work" className={styles.section}>
          <div className={styles.secHead} data-rise>
            <h2>Six builds,<br />opened up.</h2>
            <p>Every one is a concept build with simulated data — labelled, not dressed up as client work. Press a build to read the problem and the call I made.</p>
          </div>
          <div className={styles.workGrid}>
            {BUILDS.map((b, i) => (
              <article key={b.name} className={styles.plate} data-plate style={{ background: b.hue }}>
                <button type="button" className={styles.plateBtn} aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                  <span className={styles.plateKind}>{b.kind}</span>
                  <span className={styles.plateName}>{b.name}</span>
                  <span className={styles.plateMeta}>{b.weeks} · {b.price}</span>
                  <span className={styles.stamp}>Concept build · simulated data</span>
                </button>
                {open === i && (
                  <div className={styles.plateBody}>
                    <div><h3>The problem</h3><p>{b.problem}</p></div>
                    <div><h3>The call</h3><p>{b.call}</p></div>
                    <div className={styles.plateFacts}><span>{b.role}</span>{b.tags.map(t => <span key={t}>{t}</span>)}<span>{b.weeks}</span><span>{b.price}</span></div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="services" className={styles.sectionDark}>
          <div className={styles.secHead} data-rise>
            <h2>What you can<br />hire me to build.</h2>
            <p>Four services, priced in the open. Each one includes the scope in writing, progress as it happens, and a ship date agreed before work starts.</p>
          </div>
          <div>
            {SERVICES.map(s => (
              <a key={s.name} href="#claim" className={styles.serviceRow} data-rise>
                <span className={styles.serviceName}>{s.name}</span>
                <span className={styles.serviceInc}>{s.includes}</span>
                <span className={styles.serviceTime}>{s.time}</span>
                <span className={styles.serviceRate}>{s.rate}</span>
              </a>
            ))}
          </div>
          <ol className={styles.process}>
            <li data-rise><strong>Scope</strong><p>One call or one long email. I write what gets built, what it costs, and the date.</p></li>
            <li data-rise><strong>Build</strong><p>You watch it take shape with progress updates, not silence until launch week.</p></li>
            <li data-rise><strong>Ship</strong><p>Live on the date agreed, with the handover notes your team actually needs.</p></li>
            <li data-rise><strong>Stay</strong><p>Optional retainer at $250/mo for fixes, small features, and honest advice.</p></li>
          </ol>
        </section>

        <section id="rates" className={styles.section}>
          <div className={styles.secHead} data-rise>
            <h2>Founding rates,<br />stated plainly.</h2>
            <p>Low because I am building a client base, not because the work is small. When the January slot is taken, the next opening is priced again.</p>
          </div>
          <div className={styles.rates} data-rise>
            <div><span>Audit</span><strong>$50</strong><small>credited toward the build</small></div>
            <div><span>Automated agent</span><strong>from $250</strong><small>2–3 weeks</small></div>
            <div><span>Shopify store</span><strong>from $250</strong><small>2–3 weeks</small></div>
            <div><span>Website</span><strong>from $350</strong><small>2 weeks</small></div>
            <div><span>SaaS product</span><strong>from $750</strong><small>4–6 weeks</small></div>
            <div><span>Retainer</span><strong>$250/mo</strong><small>after launch</small></div>
          </div>
        </section>

        <section id="about" className={styles.sectionDark}>
          <div className={styles.secHead} data-rise>
            <h2>One builder.<br />No handoffs.</h2>
            <p>You talk to the person writing the code. No account manager, no relay, no surprises about who did the work.</p>
          </div>
          <dl className={styles.profile} data-rise>
            <div><dt>Headline</dt><dd>Product Engineer for SaaS Founders</dd></div>
            <div><dt>Location</dt><dd>Faisalabad, Pakistan</dd></div>
            <div><dt>Timezone</dt><dd>PKT (UTC+5) — now {clock}</dd></div>
            <div><dt>Overlap</dt><dd>Europe working day · US mornings</dd></div>
            <div><dt>Languages</dt><dd>English · Urdu</dd></div>
            <div><dt>Rate</dt><dd>Founding rates, from $250</dd></div>
            <div><dt>Availability</dt><dd>One slot — January 2027</dd></div>
            <div><dt>Response</dt><dd>Within one working day</dd></div>
            <div><dt>Tools</dt><dd>Next.js · TypeScript · React · Shopify · Stripe · Postgres</dd></div>
          </dl>
        </section>

        <section id="questions" className={styles.section}>
          <div className={styles.secHead} data-rise><h2>Questions,<br />answered straight.</h2></div>
          <div className={styles.faqs}>
            {FAQS.map((f, i) => (
              <div key={f.q} className={styles.faq}>
                <button type="button" aria-expanded={faq === i} onClick={() => setFaq(faq === i ? -1 : i)}>{f.q}<span aria-hidden="true">{faq === i ? "−" : "+"}</span></button>
                {faq === i && <p>{f.a}</p>}
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className={styles.footer} data-footer>
        <p className={styles.footLead} data-rise>The January slot is one build.<br />Price yours above, or just write.</p>
        <div className={styles.footActions}>
          <a className={styles.claimBtn} href={claimHref}>Claim the January slot</a>
          <button type="button" className={styles.copyBtn} onClick={copyEmail}>{copied ? "Copied" : `Copy ${EMAIL}`}</button>
        </div>
        <div className={styles.footName} data-footname aria-hidden="true">ZULFIQAR ALI</div>
        <p className={styles.colophon}>Version 29 · Zulfiqar Ali, Faisalabad · {clock} PKT · Concept builds on this page use simulated data.</p>
      </footer>
    </div>
  );
}
