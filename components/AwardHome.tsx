"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import styles from "./AwardHome.module.css";

const EMAIL = "contact.zulfi3402135@icloud.com";

const builds = [
  { title: "Booking Agent", kind: "Automated agent", price: "from $250", weeks: "1–3 weeks", tags: ["Bookings", "Calendar", "Reminders"], problem: "Calls and messages arrive after hours. The diary stays empty.", decision: "One agent answers, checks the calendar, books the slot and sends the reminder. Every booking lands in one log the owner can read.", hue: "#2b2bd8" },
  { title: "Shopify Store", kind: "Shopify", price: "from $250", weeks: "1–3 weeks", tags: ["Storefront", "Checkout", "Speed"], problem: "Products are listed, but the path to payment takes too many taps.", decision: "A short path from product to checkout, clear prices at every step, and pages that load fast on a phone.", hue: "#ff6b35" },
  { title: "SaaS Portal", kind: "SaaS product", price: "from $750", weeks: "3–5 weeks", tags: ["Dashboard", "Billing", "Accounts"], problem: "Clients ask for updates by message because there is nowhere to look.", decision: "One portal for accounts, plans, invoices and status. Clients check for themselves; the inbox goes quiet.", hue: "#0e7c66" },
  { title: "Founder Website", kind: "Website", price: "from $350", weeks: "1–2 weeks", tags: ["Copy", "Design", "Build"], problem: "The offer is strong. The page explains it like a brochure.", decision: "One claim per section, prices in the open, and a single next step repeated where proof sits.", hue: "#8a2be2" },
  { title: "Support Agent", kind: "Automated agent", price: "from $250", weeks: "1–3 weeks", tags: ["Answers", "Citations", "Handoff"], problem: "The same questions return every day, and answers drift.", decision: "Answers come from your own documents, with the source shown. Anything unsure goes to a person.", hue: "#c2185b" },
  { title: "Ops Dashboard", kind: "SaaS product", price: "from $750", weeks: "3–5 weeks", tags: ["Queues", "Approvals", "Reports"], problem: "Work moves through chats and spreadsheets. Nobody sees the whole queue.", decision: "One board for queues, approvals and daily totals, so the next job is always obvious.", hue: "#b8860b" },
];

const services = [
  { name: "Automated agent", includes: "Booking or support flow, calendar or document hookup, owner log, handoff rules", duration: "1–3 weeks", rate: "from $250" },
  { name: "Shopify store", includes: "Storefront, product pages, checkout path, speed pass", duration: "1–3 weeks", rate: "from $250" },
  { name: "Website", includes: "Pages, copy structure, design, build, launch checks", duration: "1–2 weeks", rate: "from $350" },
  { name: "SaaS product", includes: "Accounts, dashboard, billing shape, admin view", duration: "3–5 weeks", rate: "from $750" },
];

const faqs = [
  ["Why are the prices low?", "I am at the start of paid client work and pricing to earn first reviews. The scope is fixed in writing before work begins, so low does not mean vague."],
  ["What does the $50 audit cover?", "A written read of your current page, store or idea: what blocks sales or bookings, what to fix first, and a fixed price for the build. The $50 comes off the build price if we go ahead."],
  ["How do time zones work?", "I am in Faisalabad, Pakistan (PKT, UTC+5), with live clock on this page. That overlaps Europe through the working day and the US in the morning. Replies land within one working day."],
  ["What is included in the price?", "Design, build, launch checks and fixes for anything broken at handover. Hosting and third-party fees stay in your name and are not marked up."],
  ["Are the builds on this page real client work?", "No. They are concept builds with simulated data, labelled as such. They show how I think and build; they are not client results."],
  ["How does the January slot work?", "One build at a time. We agree scope and ship date in writing, the audit comes first, and no payment is due to claim the slot."],
];

export default function AwardHome() {
  const root = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [copied, setCopied] = useState(false);
  const [clock, setClock] = useState("");
  const [type, setType] = useState(250);
  const [rush, setRush] = useState(false);
  const [retainer, setRetainer] = useState(false);

  useEffect(() => {
    const tick = () => setClock(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Asia/Karachi" }).format(new Date()));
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
      gsap.fromTo("[data-line]", { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.12, ease: "power4.out", delay: 0.15 });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.to("[data-progress]", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
      gsap.fromTo("[data-bar]", { scaleY: 0 }, { scaleY: 1, duration: 1, stagger: 0.08, ease: "power3.out", scrollTrigger: { trigger: "[data-plate]", start: "top 80%" } });
      gsap.to("[data-marquee]", { xPercent: -50, duration: 22, ease: "none", repeat: -1 });
      gsap.fromTo("[data-process-line]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: "[data-process]", start: "top 75%", end: "bottom 45%", scrub: 0.4 } });
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count || 0);
        const obj = { v: 0 };
        gsap.to(obj, { v: end, duration: 1.4, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%" }, onUpdate: () => { el.textContent = String(Math.round(obj.v)).padStart(2, "0"); } });
      });
    }, root);
    return () => { ctx.revert(); gsap.ticker.remove(raf); lenis.destroy(); };
  }, []);

  const low = Math.round(type * (rush ? 1.3 : 1));
  const high = Math.round(low * 1.6);
  const claim = `mailto:${EMAIL}?subject=${encodeURIComponent("January 2027 build slot")}&body=${encodeURIComponent(`Hi Zulfiqar,\n\nI want the January slot. Estimate shown: $${low}–$${high}${retainer ? " plus $250/mo retainer" : ""}.\n\nMy project:\n`)}`;
  const b = builds[sel];

  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard unavailable */ }
  };

  return (
    <div ref={root} className={styles.shell}>
      <a className={styles.skip} href="#work">Skip to work</a>
      <div className={styles.progress} data-progress aria-hidden="true" />

      <aside className={styles.rail}>
        <div>
          <p className={styles.railName}>Zulfiqar Ali</p>
          <p className={styles.railRole}>Product engineer for SaaS founders</p>
          <p className={styles.status}><span aria-hidden="true" /> One slot open — January 2027</p>
        </div>
        <nav className={styles.railNav} aria-label="Sections">
          {[["Work", "#work"], ["Services", "#services"], ["Process", "#process"], ["Rates", "#rates"], ["About", "#about"], ["Contact", "#contact"]].map(([label, href], i) => (
            <a key={href} href={href}><small>0{i + 1}</small>{label}</a>
          ))}
        </nav>
        <dl className={styles.railMeta}>
          <div><dt>Based</dt><dd>Faisalabad, Pakistan</dd></div>
          <div><dt>Time</dt><dd>PKT UTC+5 · {clock}</dd></div>
          <div><dt>Languages</dt><dd>English · Urdu</dd></div>
          <div><dt>Reply</dt><dd>Within one working day</dd></div>
          <div><dt>Rate</dt><dd>From $250 · audit $50</dd></div>
        </dl>
        <div className={styles.railFoot}>
          <button type="button" onClick={copy} aria-live="polite">{copied ? "Email copied" : EMAIL}</button>
          <a className={styles.railCta} href={claim}>Claim the January slot</a>
          <p>Version 23</p>
        </div>
      </aside>

      <main className={styles.main}>
        <section className={styles.hero}>
          <p className={styles.kicker}>SaaS · automated agents · websites · Shopify</p>
          <h1>
            <span className={styles.mask}><span data-line>I build the product.</span></span>
            <span className={styles.mask}><span data-line>You talk to <em>the builder.</em></span></span>
          </h1>
          <p className={styles.lede}>No account manager, no handoff chain. One person designs it, builds it, and ships it on the date agreed — for founders who need customers, not prototypes.</p>
          <div className={styles.heroCtas}>
            <a className={styles.primary} href={claim}>Claim the January slot</a>
            <a className={styles.ghost} href="#work">See the builds</a>
          </div>
          <div className={styles.stats}>
            <div><strong data-count="1">01</strong><span>build at a time</span></div>
            <div><strong data-count="6">06</strong><span>concept builds below</span></div>
            <div><strong>$50</strong><span>audit, credited to build</span></div>
            <div><strong data-count="4">04</strong><span>steps to shipped</span></div>
          </div>
          <div className={styles.plate} data-plate aria-hidden="true">
            <div className={styles.plateHead}><span>booking-agent / live log</span><span>simulated data</span></div>
            <div className={styles.bars}>
              {[38, 62, 45, 80, 56, 92, 70, 100, 64, 84, 52, 96].map((h, i) => (
                <span key={i} data-bar style={{ height: `${h}%`, background: i % 4 === 3 ? "#ff6b35" : "#2b2bd8" }} />
              ))}
            </div>
            <div className={styles.plateFoot}><span>02:14 — booked</span><span>02:31 — reminder sent</span><span>03:02 — owner log updated</span></div>
          </div>
        </section>

        <div className={styles.marquee} aria-hidden="true">
          <div data-marquee>
            {[0, 1].map((n) => <span key={n}>One slot — January 2027 · Audit $50 credited · From $250 · Shipped on the date agreed ·&nbsp;</span>)}
          </div>
        </div>

        <section id="work" className={styles.section}>
          <header data-reveal><p className={styles.kicker}>01 — Work</p><h2>Six builds. Pick one.</h2><p>Concept builds with simulated data. Each one shows the problem, the call I made, and what it costs to build yours.</p></header>
          <div className={styles.workGrid} data-reveal>
            <div className={styles.workList} role="tablist" aria-label="Concept builds">
              {builds.map((item, i) => (
                <button key={item.title} role="tab" aria-selected={sel === i} className={sel === i ? styles.active : ""} onClick={() => setSel(i)}>
                  <small>0{i + 1}</small><span>{item.title}</span><em>{item.price}</em>
                </button>
              ))}
            </div>
            <article className={styles.workDetail} key={b.title}>
              <div className={styles.workPlate} style={{ background: b.hue }}>
                <span>{b.kind}</span><strong>{b.title}</strong><small>Concept build · simulated data</small>
              </div>
              <p><b>Problem.</b> {b.problem}</p>
              <p><b>The call.</b> {b.decision}</p>
              <ul className={styles.tags}>{b.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              <p className={styles.workMeta}>Role: design + build · {b.weeks} · {b.price}</p>
            </article>
          </div>
        </section>

        <section id="services" className={styles.section}>
          <header data-reveal><p className={styles.kicker}>02 — Services</p><h2>What you can buy.</h2></header>
          <div>
            {services.map((s, i) => (
              <article key={s.name} className={styles.service} data-reveal>
                <small>0{i + 1}</small>
                <div><h3>{s.name}</h3><p>{s.includes}</p></div>
                <span>{s.duration}</span><strong>{s.rate}</strong>
                <a href={claim} aria-label={`Claim slot for ${s.name}`}>Claim →</a>
              </article>
            ))}
          </div>
          <p className={styles.tools} data-reveal>Tools: Next.js · TypeScript · React · Shopify · GSAP motion · dashboards · checkout · booking · support flows</p>
        </section>

        <section id="process" className={styles.section}>
          <header data-reveal><p className={styles.kicker}>03 — Process</p><h2>Four steps. No fog.</h2></header>
          <div className={styles.process} data-process>
            <span className={styles.processLine} data-process-line aria-hidden="true" />
            {[["Audit", "I read your page, store or idea and write what blocks sales, what to fix first, and a fixed price. $50, credited to the build."], ["Scope", "We agree the build, the price and the ship date in writing. Nothing starts on a guess."], ["Build", "You see working pages as they land, not a reveal at the end. One builder, direct messages."], ["Ship", "Launch checks, handover notes, and fixes for anything broken at handover."]].map(([t, d], i) => (
              <article key={t} data-reveal><strong>0{i + 1}</strong><div><h3>{t}</h3><p>{d}</p></div></article>
            ))}
          </div>
        </section>

        <section id="rates" className={styles.section}>
          <header data-reveal><p className={styles.kicker}>04 — Rates</p><h2>Beginner prices, in the open.</h2><p>I am pricing to earn first reviews. Scope and ship date are fixed in writing before work begins.</p></header>
          <div className={styles.ratesGrid}>
            <ul className={styles.rateList} data-reveal>
              <li><span>Audit</span><strong>$50</strong><em>credited to build</em></li>
              <li><span>Automated agent</span><strong>from $250</strong><em>1–3 weeks</em></li>
              <li><span>Shopify store</span><strong>from $250</strong><em>1–3 weeks</em></li>
              <li><span>Website</span><strong>from $350</strong><em>1–2 weeks</em></li>
              <li><span>SaaS product</span><strong>from $750</strong><em>3–5 weeks</em></li>
              <li><span>Retainer</span><strong>$250/mo</strong><em>fixes + small builds</em></li>
            </ul>
            <div className={styles.estimator} data-reveal>
              <h3>Estimate your build</h3>
              <div className={styles.estTypes}>
                {[["Agent", 250], ["Shopify", 250], ["Website", 350], ["SaaS", 750]].map(([label, v]) => (
                  <button key={label} aria-pressed={type === v} className={type === v ? styles.active : ""} onClick={() => setType(Number(v))}>{label}</button>
                ))}
              </div>
              <label><input type="checkbox" checked={rush} onChange={(e) => setRush(e.target.checked)} /> Rush start (+30%)</label>
              <label><input type="checkbox" checked={retainer} onChange={(e) => setRetainer(e.target.checked)} /> Add $250/mo retainer</label>
              <p className={styles.estOut} aria-live="polite">${low}–${high}{retainer ? " + $250/mo" : ""}</p>
              <a className={styles.primary} href={claim}>Claim with this estimate</a>
              <small>No payment now. Audit first; the slot is yours once scope and date are agreed in writing.</small>
            </div>
          </div>
        </section>

        <section id="about" className={styles.section}>
          <header data-reveal><p className={styles.kicker}>05 — About</p><h2>One builder. No handoffs.</h2></header>
          <p className={styles.aboutText} data-reveal>I am Zulfiqar Ali, a product engineer in Faisalabad, Pakistan. I design and build SaaS products, automated agents, websites and Shopify stores for founders, and I take one build at a time so the person you brief is the person who ships.</p>
          <dl className={styles.profile} data-reveal>
            <div><dt>Headline</dt><dd>Product Engineer for SaaS Founders</dd></div>
            <div><dt>Location</dt><dd>Faisalabad, Pakistan</dd></div>
            <div><dt>Timezone</dt><dd>PKT UTC+5 · {clock} local</dd></div>
            <div><dt>Overlap</dt><dd>Europe working day · US morning</dd></div>
            <div><dt>Languages</dt><dd>English · Urdu</dd></div>
            <div><dt>Availability</dt><dd>One slot — January 2027</dd></div>
            <div><dt>Response</dt><dd>Within one working day</dd></div>
            <div><dt>Rate</dt><dd>From $250 · audit $50 credited</dd></div>
          </dl>
        </section>

        <section className={styles.section}>
          <header data-reveal><p className={styles.kicker}>06 — Questions</p><h2>Plain answers.</h2></header>
          <div>
            {faqs.map(([q, a], i) => (
              <div key={q} className={styles.faq} data-reveal>
                <button aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>{q}<span aria-hidden="true">{openFaq === i ? "−" : "+"}</span></button>
                {openFaq === i && <p>{a}</p>}
              </div>
            ))}
          </div>
        </section>

        <footer id="contact" className={styles.footer}>
          <p className={styles.kicker}>07 — Contact</p>
          <h2 data-reveal>January has one slot.<br />Take it before someone else does.</h2>
          <button className={styles.bigEmail} onClick={copy} aria-live="polite">{copied ? "Copied" : EMAIL}</button>
          <div className={styles.footMeta}>
            <span>Faisalabad, Pakistan · PKT {clock}</span>
            <span>English · Urdu · reply within one working day</span>
            <a href={claim}>Claim the January slot →</a>
          </div>
          <p className={styles.colophon}>Version 23 · Concept builds labelled simulated data · Prices in USD</p>
        </footer>
      </main>
    </div>
  );
}
