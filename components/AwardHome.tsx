"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import s from "./AwardHome.module.css";

const EMAIL = "contact.zulfi3402135@icloud.com";

const builds = [
  { n: "01", title: "Booking Agent", kind: "Automated agent", price: "from $250", weeks: "1–3 weeks", tags: ["Calls", "Calendar", "Reminders", "Handoff"], problem: "Calls land after hours and bookings die in voicemail.", decision: "The agent answers, checks the calendar, books the slot and sends a reminder. Anything odd goes to a person with the full transcript.", hue: "#14503a", glyph: "02:14 — BOOKED" },
  { n: "02", title: "Shopify Store", kind: "Shopify", price: "from $250", weeks: "1–3 weeks", tags: ["Storefront", "Checkout", "Speed", "Email capture"], problem: "A store that looks fine and still loses people at checkout.", decision: "One clear path from product to payment, fast pages, and recovery emails for carts left behind.", hue: "#7c2d12", glyph: "CART → PAID" },
  { n: "03", title: "SaaS Portal", kind: "SaaS product", price: "from $750", weeks: "3–5 weeks", tags: ["Dashboard", "Billing", "Roles", "Invoices"], problem: "Founders running client work from spreadsheets and chat threads.", decision: "One door for clients: plans, invoices, files and status, with billing wired in from day one.", hue: "#17245e", glyph: "ONE DOOR IN" },
  { n: "04", title: "Founder Website", kind: "Website", price: "from $350", weeks: "1–2 weeks", tags: ["Copy", "Motion", "Forms", "Search basics"], problem: "A good product explained so vaguely nobody books a call.", decision: "One claim per screen, proof next to the claim, and a booking form that takes under a minute.", hue: "#5e1230", glyph: "ONE CLAIM" },
  { n: "05", title: "Support Agent", kind: "Automated agent", price: "from $250", weeks: "1–3 weeks", tags: ["Your docs", "Citations", "Handoff", "Checks"], problem: "The same twenty questions eating the support inbox every day.", decision: "Answers come from your own documents with the source shown. Low confidence goes to your team, never guessed.", hue: "#0f4c4c", glyph: "ANSWER + SOURCE" },
  { n: "06", title: "Ops Dashboard", kind: "SaaS product", price: "from $750", weeks: "3–5 weeks", tags: ["Queues", "Approvals", "Logs", "Alerts"], problem: "Work scattered across tools, nobody sure what is stuck.", decision: "Every job in one queue with an owner, a state and a log. Stuck work flags itself.", hue: "#3a2a10", glyph: "NOTHING STUCK" },
];

const services = [
  { name: "Automated agent", price: "from $250", weeks: "1–3 weeks", includes: ["Booking or support flow", "Calendar and email wiring", "Human handoff rules", "Test calls before launch"] },
  { name: "Shopify store", price: "from $250", weeks: "1–3 weeks", includes: ["Storefront and product pages", "Checkout path cleaned up", "Speed pass", "Cart recovery emails"] },
  { name: "Website", price: "from $350", weeks: "1–2 weeks", includes: ["Pages written around one claim", "Motion across the full page", "Booking or contact form", "Search and sharing basics"] },
  { name: "SaaS product", price: "from $750", weeks: "3–5 weeks", includes: ["Accounts, roles and billing", "Dashboard your clients live in", "Admin view for you", "Launch checklist, done together"] },
];

const steps = [
  { n: "1", name: "Audit", text: "$50, credited to the build. I read what you have, name what is broken, and price the fix in writing." },
  { n: "2", name: "Plan", text: "Scope, screens and a ship date agreed before work starts. No open-ended hourly meter." },
  { n: "3", name: "Build", text: "You see a live link early and often. One build at a time means your project is the project." },
  { n: "4", name: "Ship", text: "Launch, checks on real phones, and a short handover note so you can run it without me." },
];

const faqs = [
  { q: "Where are you, and when do you work?", a: "Faisalabad, Pakistan, on PKT (UTC+5). That overlaps the full European workday and the US morning. Replies land within one working day." },
  { q: "What languages do we work in?", a: "English for everything written and spoken on the project. Urdu if you prefer it." },
  { q: "Why is pricing this low?", a: "These are founding rates while I build a client list. The audit is $50 and credited, so the first step costs you nothing if we build." },
  { q: "What does the price include?", a: "Design, build, launch checks and the handover note. Hosting and third-party fees stay in your name and are quoted before we start." },
  { q: "Are the builds on this page real client work?", a: "They are concept builds with simulated data, labelled as such. They show how I think and build, not invented client results." },
  { q: "How does the January slot work?", a: "One slot, one build. Send the claim email, we agree scope and date in writing, then the slot is yours. No payment before the audit." },
];

const rates: Record<string, number> = { agent: 250, shopify: 250, website: 350, saas: 750 };
const rateNames: Record<string, string> = { agent: "Automated agent", shopify: "Shopify store", website: "Website", saas: "SaaS product" };

export default function AwardHome() {
  const root = useRef<HTMLDivElement>(null);
  const [clock, setClock] = useState("");
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [kind, setKind] = useState("saas");
  const [rush, setRush] = useState(false);
  const [retainer, setRetainer] = useState(false);

  useEffect(() => {
    const tick = () => setClock(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Asia/Karachi" }).format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.15 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    const ctx = gsap.context(() => {
      gsap.fromTo(`.${s.wordmark}`, { yPercent: 26, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.15, ease: "power4.out", delay: 0.15 });
      gsap.fromTo(`.${s.cut}`, { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "power3.out", delay: 0.35 });
      gsap.fromTo(`.${s.script}`, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "power2.inOut", delay: 1 });
      gsap.fromTo(`.${s.badge}`, { yPercent: -130, rotate: 7 }, { yPercent: 0, rotate: 0, duration: 1.4, ease: "elastic.out(1,0.55)", delay: 0.7 });
      gsap.fromTo(`.${s.tag}`, { y: -46, rotate: -4, opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "back.out(1.8)", delay: 0.1 });
      gsap.to(`.${s.plate}`, { yPercent: 12, ease: "none", scrollTrigger: { trigger: `.${s.hero}`, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(`.${s.wordmark}`, { xPercent: -4, ease: "none", scrollTrigger: { trigger: `.${s.hero}`, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(`.${s.cut}`, { yPercent: 7, ease: "none", scrollTrigger: { trigger: `.${s.hero}`, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(`.${s.marqueeTrack}`, { xPercent: -50, duration: 22, ease: "none", repeat: -1 });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { y: 46, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.utils.toArray<HTMLElement>(`.${s.plateCard}`).forEach((el) => {
        gsap.fromTo(el, { clipPath: "inset(12% 6% 12% 6% round 18px)" }, { clipPath: "inset(0% 0% 0% 0% round 18px)", ease: "none", scrollTrigger: { trigger: el, start: "top 92%", end: "top 45%", scrub: true } });
      });
      gsap.to(`.${s.progress}`, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
      gsap.to(`.${s.footerName}`, { xPercent: -6, ease: "none", scrollTrigger: { trigger: `.${s.footer}`, start: "top bottom", end: "bottom bottom", scrub: true } });
    }, root);
    return () => { ctx.revert(); gsap.ticker.remove(raf); lenis.destroy(); };
  }, []);

  const estimate = useMemo(() => {
    const base = rates[kind];
    const low = Math.round(base * (rush ? 1.35 : 1));
    const high = Math.round(base * 1.6 * (rush ? 1.35 : 1));
    return { low, high };
  }, [kind, rush]);

  const claimHref = `mailto:${EMAIL}?subject=${encodeURIComponent("January slot — " + rateNames[kind])}&body=${encodeURIComponent(`Hi Zulfiqar,\n\nI want the January 2027 slot for: ${rateNames[kind]}${rush ? " (rush)" : ""}${retainer ? " + monthly retainer" : ""}.\nEstimate shown: $${estimate.low}–$${estimate.high}. Start with the $50 credited audit.\n\nAbout the project:\n`)}`;

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { setCopied(false); }
  };

  return (
    <div ref={root} className={s.page}>
      <a className={s.skip} href="#work">Skip to work</a>
      <div className={s.progress} aria-hidden="true" />

      <header className={s.hero}>
        <img className={s.plate} src="/hero.webp" alt="" aria-hidden="true" />
        <div className={s.heroShade} aria-hidden="true" />
        <h1 className={s.wordmark} aria-label="Zulfiqar Ali">ZULFIQAR</h1>
        <img className={s.cut} src="/cut.webp" alt="Zulfiqar Ali standing in a green studio, phone to his ear, laptop in hand" />
        <p className={s.script} aria-hidden="true">product-engineer</p>

        <nav className={s.nav} aria-label="Main">
          <a className={s.tag} href="#about">my studio</a>
          <a className={s.tag} href="#work">portfolio</a>
          <span className={s.navSpacer} />
          <a className={s.tag} href="#contact">contacts</a>
          <a className={`${s.tag} ${s.tagDark}`} href={claimHref}>discuss a project</a>
        </nav>

        <aside className={s.badge} aria-label="Builder card">
          <div className={s.badgeCard}>
            <div className={s.badgeTop}><strong>BUILDER<br />CARD</strong><span>2026</span></div>
            <p className={s.badgeRole}>PRODUCT ENGINEER // BUILDER</p>
            <div className={s.badgePhoto} aria-hidden="true" />
            <dl className={s.badgeRows}>
              <div><dt>NAME</dt><dd>ZULFIQAR ALI</dd></div>
              <div><dt>FOCUS</dt><dd>SAAS · WEBSITES</dd></div>
              <div><dt>PLACE</dt><dd>FAISALABAD, PK</dd></div>
              <div><dt>EMAIL</dt><dd>{EMAIL.toUpperCase()}</dd></div>
            </dl>
          </div>
        </aside>

        <div className={s.heroFoot}>
          <p className={s.heroClaim}>I build SaaS products, automated agents, websites and Shopify stores for founders. <em>One build at a time, shipped on the date agreed.</em></p>
          <div className={s.heroMeta}>
            <span>One slot open — January 2027</span>
            <span>Audit $50, credited</span>
            <span>Faisalabad {clock} PKT</span>
          </div>
          <a className={s.scrollHint} href="#about"><span aria-hidden="true" />scroll into the work</a>
        </div>
      </header>

      <div className={s.marquee} aria-hidden="true">
        <div className={s.marqueeTrack}>
          {[0, 1].map((i) => (
            <span key={i}>SAAS PRODUCTS ✦ AUTOMATED AGENTS ✦ WEBSITES ✦ SHOPIFY STORES ✦ ONE SLOT — JANUARY 2027 ✦&nbsp;</span>
          ))}
        </div>
      </div>

      <section id="about" className={s.about}>
        <p className={s.kicker} data-reveal>Version 22 · The studio</p>
        <h2 data-reveal>One builder.<br /><em>No handoffs.</em></h2>
        <div className={s.aboutGrid}>
          <div data-reveal>
            <p className={s.lede}>You talk to the person who designs it, builds it and ships it. No account manager relaying messages, no junior handed your project after the sale.</p>
            <p>I work with founders who need a product customers can use, not a prototype for a pitch deck. Fixed scope, a date in writing, and a live link while the work is still changeable.</p>
            <p className={s.tools}>Next.js · TypeScript · React · Shopify · GSAP motion · Automated agents · Dashboards · Checkout and booking flows</p>
          </div>
          <dl className={s.profile} data-reveal>
            <div><dt>Headline</dt><dd>Product Engineer for SaaS Founders</dd></div>
            <div><dt>Location</dt><dd>Faisalabad, Pakistan</dd></div>
            <div><dt>Timezone</dt><dd>PKT, UTC+5 — now {clock}</dd></div>
            <div><dt>Overlap</dt><dd>Full European day, US morning</dd></div>
            <div><dt>Languages</dt><dd>English · Urdu</dd></div>
            <div><dt>Rate</dt><dd>From $250 · Audit $50 credited</dd></div>
            <div><dt>Availability</dt><dd>One slot, January 2027</dd></div>
            <div><dt>Response</dt><dd>Within one working day</dd></div>
          </dl>
        </div>
      </section>

      <section id="work" className={s.work}>
        <div className={s.sectionHead} data-reveal>
          <p className={s.kicker}>Portfolio · Six concept builds</p>
          <h2>Work, <em>labelled honestly.</em></h2>
          <p>Every build below is a concept with simulated data. The thinking is real; the client names are not invented.</p>
        </div>
        {builds.map((b, i) => (
          <article key={b.n} className={`${s.build} ${i % 2 ? s.buildFlip : ""}`}>
            <div className={s.plateCard} style={{ background: b.hue }}>
              <span className={s.plateNum}>{b.n} / 06</span>
              <span className={s.plateGlyph}>{b.glyph}</span>
              <span className={s.plateStamp}>CONCEPT BUILD · SIMULATED DATA</span>
            </div>
            <div className={s.buildText} data-reveal>
              <p className={s.buildKind}>{b.kind} · {b.weeks} · {b.price}</p>
              <h3>{b.title}</h3>
              <p><strong>The problem.</strong> {b.problem}</p>
              <p><strong>The decision.</strong> {b.decision}</p>
              <p className={s.role}>Role: design + build</p>
              <ul className={s.tags}>{b.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </article>
        ))}
      </section>

      <section id="services" className={s.services}>
        <div className={s.sectionHead} data-reveal>
          <p className={s.kicker}>Services · What is included</p>
          <h2>Four things I build. <em>Nothing else.</em></h2>
        </div>
        <div className={s.serviceRows}>
          {services.map((sv) => (
            <article key={sv.name} className={s.service} data-reveal>
              <h3>{sv.name}</h3>
              <ul>{sv.includes.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className={s.serviceMeta}><span>{sv.weeks}</span><strong>{sv.price}</strong></p>
              <a href="#rates">Claim the slot →</a>
            </article>
          ))}
        </div>
      </section>

      <section id="process" className={s.process}>
        <p className={s.kicker} data-reveal>Process · Four steps</p>
        <h2 data-reveal>Audit first. <em>Then we build.</em></h2>
        <ol className={s.steps}>
          {steps.map((st) => (
            <li key={st.n} data-reveal>
              <span className={s.stepNum}>{st.n}</span>
              <h3>{st.name}</h3>
              <p>{st.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="rates" className={s.rates}>
        <div className={s.ratesGrid}>
          <div data-reveal>
            <p className={s.kicker}>Rates · Founding pricing</p>
            <h2>Beginner prices.<br /><em>Written down.</em></h2>
            <dl className={s.rateList}>
              <div><dt>Audit, credited to the build</dt><dd>$50</dd></div>
              <div><dt>Automated agent</dt><dd>from $250</dd></div>
              <div><dt>Shopify store</dt><dd>from $250</dd></div>
              <div><dt>Website</dt><dd>from $350</dd></div>
              <div><dt>SaaS product</dt><dd>from $750</dd></div>
              <div><dt>Monthly retainer</dt><dd>$250/mo</dd></div>
            </dl>
          </div>
          <form className={s.ticket} data-reveal onSubmit={(e) => e.preventDefault()} aria-label="Estimate your build">
            <p className={s.ticketHead}>SLOT CLAIM — JANUARY 2027</p>
            <fieldset>
              <legend>What are we building?</legend>
              {Object.keys(rates).map((k) => (
                <label key={k} className={kind === k ? s.picked : ""}>
                  <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} />
                  {rateNames[k]} <span>from ${rates[k]}</span>
                </label>
              ))}
            </fieldset>
            <label className={s.toggle}><input type="checkbox" checked={rush} onChange={(e) => setRush(e.target.checked)} /> Rush start, ahead of the queue</label>
            <label className={s.toggle}><input type="checkbox" checked={retainer} onChange={(e) => setRetainer(e.target.checked)} /> Add retainer after launch, $250/mo</label>
            <p className={s.estimate} aria-live="polite">Estimate <strong>${estimate.low}–${estimate.high}</strong>{retainer ? " + $250/mo" : ""}</p>
            <a className={s.claimBtn} href={claimHref}>Claim the January slot</a>
            <p className={s.ticketNote}>No payment now. Audit first, scope and date agreed in writing, then the slot is yours.</p>
          </form>
        </div>
      </section>

      <section id="faq" className={s.faq}>
        <div className={s.sectionHead} data-reveal>
          <p className={s.kicker}>Questions · Plain answers</p>
          <h2>Before you <em>write to me.</em></h2>
        </div>
        <div className={s.faqList}>
          {faqs.map((f, i) => (
            <div key={f.q} className={s.faqItem} data-reveal>
              <button aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                {f.q}<span aria-hidden="true">{openFaq === i ? "−" : "+"}</span>
              </button>
              {openFaq === i && <p>{f.a}</p>}
            </div>
          ))}
        </div>
      </section>

      <footer id="contact" className={s.footer}>
        <p className={s.kicker} data-reveal>Contacts · One slot, January 2027</p>
        <h2 data-reveal>Tell me what<br /><em>you are building.</em></h2>
        <div className={s.contactRow} data-reveal>
          <a className={s.emailBtn} href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <button className={s.copyBtn} onClick={copyEmail}>{copied ? "Copied" : "Copy email"}</button>
        </div>
        <dl className={s.footerMeta} data-reveal>
          <div><dt>Place</dt><dd>Faisalabad, Pakistan</dd></div>
          <div><dt>Local time</dt><dd>{clock} PKT, UTC+5</dd></div>
          <div><dt>Languages</dt><dd>English · Urdu</dd></div>
          <div><dt>Response</dt><dd>Within one working day</dd></div>
        </dl>
        <p className={s.footerName} aria-hidden="true">ZULFIQAR ALI</p>
        <p className={s.colophon}>Version 22 · Concept builds on this page use simulated data · © 2026 Zulfiqar Ali</p>
      </footer>
    </div>
  );
}
