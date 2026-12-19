"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import styles from "./AwardHome.module.css";

const EMAIL = "contact.zulfi3402135@icloud.com";

const SERVICES = [
  { id: "websites", word: "Websites", line: "A site that loads fast, reads clearly and turns a visit into a message.", price: 350, weeks: "2 to 3 weeks", includes: ["Design and build", "Copy structure", "Contact and booking forms", "Search basics and analytics"] },
  { id: "saas", word: "SaaS products", line: "Accounts, billing and a dashboard your first customers can actually use.", price: 750, weeks: "4 to 6 weeks", includes: ["Accounts and roles", "Payments and plans", "Admin dashboard", "Launch checklist"] },
  { id: "agents", word: "Automated agents", line: "Booking, support and follow-up handled while you are away from the desk.", price: 250, weeks: "1 to 2 weeks", includes: ["Conversation flow", "Calendar or inbox connection", "Human handoff", "Test conversations"] },
  { id: "shopify", word: "Shopify stores", line: "A storefront set up to sell, with checkout and shipping sorted from day one.", price: 250, weeks: "1 to 2 weeks", includes: ["Theme setup and design", "Products and collections", "Checkout and shipping", "Order emails"] },
];

const BUILDS = [
  { name: "Booking Agent", kind: "Automated agent", price: "$250", weeks: "1 to 2 weeks", role: "Design and build", tags: "Chat, calendar, reminders", problem: "Calls and messages arrive after hours and bookings get lost.", call: "The agent offers real open times, confirms the booking and sends a reminder, then hands tricky cases to a person.", tone: "toneA" },
  { name: "SaaS Client Portal", kind: "SaaS product", price: "$750", weeks: "4 to 6 weeks", role: "Design and build", tags: "Accounts, billing, dashboard", problem: "Clients ask for files, invoices and progress updates across five different apps.", call: "One login holds projects, files, plans and invoices, so the answer is always in the same place.", tone: "toneB" },
  { name: "Shopify Storefront", kind: "Shopify store", price: "$250", weeks: "1 to 2 weeks", role: "Design and build", tags: "Storefront, cart, checkout", problem: "A good product sits in a store that is slow and hard to buy from on a phone.", call: "Short product pages, clear prices and a checkout with nothing extra in the way.", tone: "toneC" },
  { name: "B2B SaaS Website", kind: "Website", price: "$350", weeks: "2 to 3 weeks", role: "Design and build", tags: "Marketing site, pricing, forms", problem: "The product is strong but the website explains it in words only the team understands.", call: "One plain sentence, the product shown working, prices in the open and one clear next step.", tone: "toneD" },
  { name: "Support Agent", kind: "Automated agent", price: "$250", weeks: "1 to 2 weeks", role: "Design and build", tags: "Help docs, chat, handoff", problem: "The same twenty questions fill the inbox every week.", call: "Answers come from your own help pages with the source shown, and anything unsure goes to a person.", tone: "toneE" },
  { name: "Ops Dashboard", kind: "SaaS product", price: "$750", weeks: "4 to 6 weeks", role: "Design and build", tags: "Reports, approvals, alerts", problem: "The state of the business lives in spreadsheets nobody trusts.", call: "One screen with the numbers that matter, approvals in one tap and alerts when something slips.", tone: "toneF" },
];

const FAQS = [
  { q: "How do we start?", a: "Send a message with what you want built. You get a fixed scope, a price and a ship date before any work begins. A $50 audit is credited toward the build if you go ahead." },
  { q: "Are the builds on this page real client work?", a: "They are concept builds with simulated data, labelled that way on purpose. They show how I design and build, without inventing clients, earnings or reviews." },
  { q: "What do you need from me?", a: "Your goals, your content and one person who can answer questions. I handle design, build, testing and launch." },
  { q: "Where are you based, and when do you reply?", a: "Faisalabad, Pakistan, on Pakistan time (UTC+5). That overlaps the European day and the US morning. Replies land within one working day, in English or Urdu." },
  { q: "What happens after launch?", a: "You get the finished product, the accounts in your name and a short handover note. A retainer from $250 a month covers fixes, small changes and watching the numbers." },
];

function useClock() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const tick = () =>
      setNow(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export default function AwardHome() {
  const root = useRef<HTMLDivElement>(null);
  const clock = useClock();
  const [active, setActive] = useState(0);
  const [openBuild, setOpenBuild] = useState<number | null>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [copied, setCopied] = useState(false);
  const [kind, setKind] = useState(0);
  const [rush, setRush] = useState(false);
  const [retainer, setRetainer] = useState(false);
  const paused = useRef(false);

  useEffect(() => {
    const id = setInterval(() => {
      if (!paused.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches)
        setActive((a) => (a + 1) % SERVICES.length);
    }, 4200);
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
      gsap.fromTo("[data-line]", { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.09, ease: "power4.out", delay: 0.1 });
      gsap.fromTo("[data-demo]", { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "power4.inOut", delay: 0.35 });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.to("[data-progress]", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
      gsap.to("[data-footer-name]", { xPercent: -6, ease: "none", scrollTrigger: { trigger: "[data-footer]", start: "top bottom", end: "bottom bottom", scrub: 0.4 } });
    }, root);
    return () => { ctx.revert(); gsap.ticker.remove(raf); lenis.destroy(); };
  }, []);

  const estimate = useMemo(() => {
    const base = SERVICES[kind].price;
    const total = Math.round((rush ? base * 1.4 : base) / 10) * 10;
    return { low: total, high: Math.round((total * 1.6) / 10) * 10 };
  }, [kind, rush]);

  const mail = (subject: string, body: string) =>
    `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard unavailable */ }
  };

  const svc = SERVICES[active];

  return (
    <div ref={root} className={styles.page}>
      <a className={styles.skip} href="#work">Skip to work</a>
      <div className={styles.progress} data-progress aria-hidden="true" />

      <header className={styles.topbar}>
        <a className={styles.brand} href="#top">Zulfiqar Ali</a>
        <nav className={styles.nav} aria-label="Sections">
          <a href="#work">Work</a><a href="#services">Services</a><a href="#rates">Rates</a><a href="#about">About</a><a href="#questions">Questions</a>
        </nav>
        <div className={styles.topActions}>
          <a className={styles.btnGhost} href={mail("Message for Zulfiqar", "Hello Zulfiqar,\n\n")}>Message</a>
          <a className={styles.btnSolid} href={mail("Start a project", "Hello Zulfiqar,\n\nI want to build: \nMy deadline is: \n")}>Start a project</a>
        </div>
      </header>

      <main id="top">
        {/* HERO: split screen, service words left, live demo right */}
        <section className={styles.hero} onMouseEnter={() => (paused.current = true)} onMouseLeave={() => (paused.current = false)}>
          <div className={styles.heroLeft}>
            <p className={styles.heroMeta}>Zulfiqar Ali, Faisalabad, Pakistan. Pakistan time {clock || "UTC+5"}.</p>
            <h1 className={styles.heroTitle}>
              <span className={styles.mask}><span data-line>Full-stack product builder for</span></span>
              {SERVICES.map((s, i) => (
                <span key={s.id} className={styles.mask}>
                  <button
                    type="button"
                    data-line
                    className={`${styles.heroWord} ${i === active ? styles.heroWordOn : ""}`}
                    aria-pressed={i === active}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                  >
                    {s.word}{i < SERVICES.length - 1 ? "," : "."}
                  </button>
                </span>
              ))}
            </h1>
            <p className={styles.heroLine} aria-live="polite">{svc.line}</p>
            <div className={styles.heroActions}>
              <a className={styles.btnSolid} href={mail(`Start a project: ${svc.word}`, `Hello Zulfiqar,\n\nI want to build: ${svc.word}\nMy deadline is: \n`)}>Start a project</a>
              <a className={styles.btnGhost} href="#work">See the builds</a>
            </div>
            <dl className={styles.heroStats}>
              <div><dt>Projects from</dt><dd>$250</dd></div>
              <div><dt>Audit, credited</dt><dd>$50</dd></div>
              <div><dt>Reply within</dt><dd>1 working day</dd></div>
              <div><dt>Languages</dt><dd>English, Urdu</dd></div>
            </dl>
          </div>

          <div className={styles.heroRight} data-demo>
            <div className={styles.demoBar}>
              <span className={styles.demoDots} aria-hidden="true"><i /><i /><i /></span>
              <span>{svc.word}</span>
              <span className={styles.demoTag}>Concept build, simulated data</span>
            </div>
            <div className={styles.demoBody} key={svc.id}>
              {svc.id === "websites" && (
                <div className={styles.mockSite}>
                  <p className={styles.mockHead}>Your product, explained in one line.</p>
                  <p className={styles.mockSub}>Prices in the open. One clear next step.</p>
                  <span className={styles.mockBtn}>Start a project</span>
                  <div className={styles.mockRows}><i /><i /><i /></div>
                </div>
              )}
              {svc.id === "saas" && (
                <div className={styles.mockDash}>
                  <div className={styles.mockSide}><i className={styles.on} /><i /><i /><i /></div>
                  <div className={styles.mockMain}>
                    <div className={styles.mockCards}><b>128 clients</b><b>$4,210 billed</b><b>96% renewed</b></div>
                    <div className={styles.mockBars}><i style={{ height: "38%" }} /><i style={{ height: "55%" }} /><i style={{ height: "47%" }} /><i style={{ height: "72%" }} /><i style={{ height: "64%" }} /><i style={{ height: "88%" }} /></div>
                  </div>
                </div>
              )}
              {svc.id === "agents" && (
                <div className={styles.mockChat}>
                  <p className={styles.bubbleIn}>Can I book for Thursday evening?</p>
                  <p className={styles.bubbleOut}>Thursday 6:30 or 7:15 are open. Which suits you?</p>
                  <p className={styles.bubbleIn}>6:30 please.</p>
                  <p className={styles.bubbleOut}>Booked for Thursday 6:30. A reminder will arrive that morning.</p>
                </div>
              )}
              {svc.id === "shopify" && (
                <div className={styles.mockShop}>
                  {[["Everyday tote", "$48"], ["Linen shirt", "$72"], ["Ceramic set", "$96"]].map(([n, p]) => (
                    <div key={n} className={styles.mockProduct}><span className={styles.mockSwatch} /><b>{n}</b><span>{p}</span><em>Add to cart</em></div>
                  ))}
                </div>
              )}
            </div>
            <div className={styles.demoFoot}>
              <span>From ${svc.price}</span><span>{svc.weeks}</span>
              <span className={styles.demoDotsNav}>
                {SERVICES.map((s, i) => (
                  <button key={s.id} type="button" aria-label={`Show ${s.word}`} aria-pressed={i === active} className={i === active ? styles.dotOn : ""} onClick={() => setActive(i)} />
                ))}
              </span>
            </div>
          </div>
        </section>

        {/* PROFILE STRIP: exact top-freelancer details */}
        <section className={styles.profile} data-reveal aria-label="Profile">
          <span className={styles.avatar} aria-hidden="true">ZA</span>
          <div className={styles.profileText}>
            <h2>Zulfiqar Ali</h2>
            <p>Full-stack product builder for websites, SaaS products, automated agents and Shopify stores</p>
            <p className={styles.profileMeta}>Faisalabad, Pakistan. English and Urdu. Pakistan time, UTC+5, overlapping Europe and the US morning. Replies within one working day. Projects from $250.</p>
          </div>
          <div className={styles.profileActions}>
            <a className={styles.btnGhost} href={mail("Message for Zulfiqar", "Hello Zulfiqar,\n\n")}>Message</a>
            <a className={styles.btnSolid} href={mail("Start a project", "Hello Zulfiqar,\n\nI want to build: \n")}>Start a project</a>
          </div>
        </section>

        {/* WORK: horizontal gallery */}
        <section id="work" className={styles.section}>
          <div className={styles.sectionHead} data-reveal>
            <h2>Selected builds</h2>
            <p>Six concept builds with simulated data. Press one to open it.</p>
          </div>
          <div className={styles.gallery}>
            {BUILDS.map((b, i) => (
              <article key={b.name} className={`${styles.plate} ${styles[b.tone]} ${openBuild === i ? styles.plateOpen : ""}`} data-reveal>
                <button type="button" className={styles.plateBtn} aria-expanded={openBuild === i} onClick={() => setOpenBuild(openBuild === i ? null : i)}>
                  <span className={styles.plateKind}>{b.kind}</span>
                  <span className={styles.plateName}>{b.name}</span>
                  <span className={styles.plateMeta}>From {b.price}. {b.weeks}.</span>
                  <span className={styles.plateStamp}>Concept build, simulated data</span>
                </button>
                {openBuild === i && (
                  <div className={styles.plateBody}>
                    <p><strong>The problem.</strong> {b.problem}</p>
                    <p><strong>The call.</strong> {b.call}</p>
                    <p className={styles.plateRole}>{b.role}. {b.tags}.</p>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* SERVICES: editorial table */}
        <section id="services" className={styles.section}>
          <div className={styles.sectionHead} data-reveal>
            <h2>Services</h2>
            <p>Fixed scope, fixed price, shipped on the date agreed.</p>
          </div>
          <div className={styles.serviceTable}>
            {SERVICES.map((s) => (
              <div key={s.id} className={styles.serviceRow} data-reveal>
                <h3>{s.word}</h3>
                <p>{s.line}</p>
                <ul>{s.includes.map((x) => <li key={x}>{x}</li>)}</ul>
                <div className={styles.servicePrice}>
                  <strong>From ${s.price}</strong>
                  <span>{s.weeks}</span>
                  <a href={mail(`Start a project: ${s.word}`, `Hello Zulfiqar,\n\nI want to build: ${s.word}\n`)}>Start a project</a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROCESS */}
        <section className={styles.section}>
          <div className={styles.sectionHead} data-reveal>
            <h2>How a build runs</h2>
          </div>
          <ol className={styles.process}>
            {[
              ["Scope", "We agree the exact scope, price and ship date in writing before work starts."],
              ["Build", "You see working pages as they land, not a big reveal at the end."],
              ["Check", "Every screen is tested on phone and computer, with real content in place."],
              ["Ship", "Launch on the agreed date, accounts in your name, handover note included."],
            ].map(([t, d]) => (
              <li key={t} data-reveal><h3>{t}</h3><p>{d}</p></li>
            ))}
          </ol>
        </section>

        {/* RATES + ESTIMATOR */}
        <section id="rates" className={styles.rates}>
          <div className={styles.ratesInner}>
            <div data-reveal>
              <h2>Rates</h2>
              <ul className={styles.rateList}>
                <li><span>Audit, credited toward your build</span><strong>$50</strong></li>
                <li><span>Automated agent</span><strong>from $250</strong></li>
                <li><span>Shopify store</span><strong>from $250</strong></li>
                <li><span>Website</span><strong>from $350</strong></li>
                <li><span>SaaS product</span><strong>from $750</strong></li>
                <li><span>Retainer after launch</span><strong>$250 a month</strong></li>
              </ul>
              <p className={styles.rateNote}>Founding rates while the client list is being built. The price agreed at scope is the price you pay.</p>
            </div>
            <div className={styles.estimator} data-reveal>
              <h3>Price your build</h3>
              <div className={styles.estKinds} role="group" aria-label="Build type">
                {SERVICES.map((s, i) => (
                  <button key={s.id} type="button" aria-pressed={kind === i} className={kind === i ? styles.estOn : ""} onClick={() => setKind(i)}>{s.word}</button>
                ))}
              </div>
              <label className={styles.estToggle}><input type="checkbox" checked={rush} onChange={(e) => setRush(e.target.checked)} /> Rush delivery, plus 40%</label>
              <label className={styles.estToggle}><input type="checkbox" checked={retainer} onChange={(e) => setRetainer(e.target.checked)} /> Retainer after launch, $250 a month</label>
              <p className={styles.estTotal} aria-live="polite">
                ${estimate.low} to ${estimate.high}
                {retainer ? ", then $250 a month" : ""}
              </p>
              <p className={styles.estNote}>{SERVICES[kind].weeks}. No payment on this page.</p>
              <a className={styles.btnSolid} href={mail(`Start a project: ${SERVICES[kind].word}`, `Hello Zulfiqar,\n\nI want to build: ${SERVICES[kind].word}\nEstimate shown: $${estimate.low} to $${estimate.high}${rush ? ", rush" : ""}${retainer ? ", with retainer" : ""}\nMy deadline is: \n`)}>Start a project</a>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className={styles.section}>
          <div className={styles.sectionHead} data-reveal>
            <h2>About</h2>
            <p>One builder, start to finish. You talk to the person doing the work.</p>
          </div>
          <dl className={styles.aboutGrid} data-reveal>
            <div><dt>Name</dt><dd>Zulfiqar Ali</dd></div>
            <div><dt>Title</dt><dd>Full-stack product builder for websites, SaaS products, automated agents and Shopify stores</dd></div>
            <div><dt>Location</dt><dd>Faisalabad, Pakistan</dd></div>
            <div><dt>Languages</dt><dd>English and Urdu</dd></div>
            <div><dt>Timezone</dt><dd>Pakistan time, UTC+5{clock ? `, now ${clock}` : ""}. Overlaps Europe and the US morning.</dd></div>
            <div><dt>Response time</dt><dd>Within one working day</dd></div>
            <div><dt>Starting price</dt><dd>Projects from $250, audit $50 credited</dd></div>
            <div><dt>Tools</dt><dd>Next.js, TypeScript, React, Shopify, Vercel</dd></div>
          </dl>
        </section>

        {/* FAQ */}
        <section id="questions" className={styles.section}>
          <div className={styles.sectionHead} data-reveal><h2>Questions</h2></div>
          <div className={styles.faqs}>
            {FAQS.map((f, i) => (
              <div key={f.q} className={styles.faq} data-reveal>
                <button type="button" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? null : i)}>{f.q}</button>
                {openFaq === i && <p>{f.a}</p>}
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className={styles.footer} data-footer>
        <div className={styles.footerInner}>
          <h2>Tell me what you want built.</h2>
          <p>Faisalabad, Pakistan. Pakistan time {clock || "UTC+5"}. Replies within one working day.</p>
          <div className={styles.footerActions}>
            <a className={styles.btnLight} href={mail("Start a project", "Hello Zulfiqar,\n\nI want to build: \n")}>Start a project</a>
            <a className={styles.btnOutlineLight} href={mail("Message for Zulfiqar", "Hello Zulfiqar,\n\n")}>Message</a>
            <button type="button" className={styles.btnOutlineLight} onClick={copyEmail}>{copied ? "Email copied" : "Copy email"}</button>
          </div>
          <p className={styles.footerMail}>{EMAIL}</p>
        </div>
        <div className={styles.footerNameWrap} aria-hidden="true">
          <span className={styles.footerName} data-footer-name>Zulfiqar Ali</span>
        </div>
        <p className={styles.colophon}>Version 33. Concept builds on this page use simulated data.</p>
      </footer>
    </div>
  );
}
