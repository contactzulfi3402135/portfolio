"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import s from "./AwardHome.module.css";

const EMAIL = "contact.zulfi3402135@icloud.com";

const builds = [
  { name: "Booking Agent", kind: "Automated agent", price: "from $250", weeks: "1 to 2 weeks", problem: "Bookings arrive by message and phone, then get lost in threads.", call: "One agent that takes the booking, checks the calendar, confirms, and logs every step where the owner can see it.", role: "Design and build", tags: ["Next.js", "Calendar", "Messaging"] },
  { name: "SaaS Client Portal", kind: "SaaS product", price: "from $750", weeks: "3 to 5 weeks", problem: "Clients ask for files, invoices and status in five different places.", call: "One signed-in portal with clients, plans, invoices and downloads, priced in tiers the owner can change.", role: "Design and build", tags: ["Next.js", "Auth", "Payments"] },
  { name: "Shopify Storefront", kind: "Shopify store", price: "from $250", weeks: "1 to 3 weeks", problem: "A default theme that looks like every other store and buries the product.", call: "A storefront built around the product photography, with filters, quick view and a short path to checkout.", role: "Design and build", tags: ["Shopify", "Theme", "Checkout"] },
  { name: "Company Website", kind: "Website", price: "from $350", weeks: "2 to 4 weeks", problem: "A serious company with a website that undersells it in the first five seconds.", call: "A fast, plain-spoken site with one clear offer per page and proof placed next to each promise.", role: "Design and build", tags: ["Next.js", "Copy", "SEO basics"] },
  { name: "Support Agent", kind: "Automated agent", price: "from $250", weeks: "1 to 2 weeks", problem: "The same twenty questions answered by hand, every day.", call: "An agent that answers from your own documents, cites its source, and hands over to a person when unsure.", role: "Design and build", tags: ["Documents", "Search", "Handoff"] },
  { name: "Ops Dashboard", kind: "SaaS product", price: "from $750", weeks: "3 to 5 weeks", problem: "Work scattered across spreadsheets nobody trusts.", call: "One dashboard with live numbers, a work log, and approvals in the place the team already looks.", role: "Design and build", tags: ["Next.js", "Data", "Approvals"] },
];

const services = [
  { name: "Website", price: "from $350", time: "2 to 4 weeks", includes: "Design, build, copy structure, contact form, launch on your domain" },
  { name: "SaaS product", price: "from $750", time: "3 to 5 weeks", includes: "Accounts, dashboard, payments, admin view, launch" },
  { name: "Automated agent", price: "from $250", time: "1 to 2 weeks", includes: "Booking or support flow, your documents or calendar connected, handoff to a person" },
  { name: "Shopify store", price: "from $250", time: "1 to 3 weeks", includes: "Storefront design, product pages, filters, checkout setup" },
];

const faqs = [
  { q: "How does a project start?", a: "Message me with what you want built. I reply within one working day with questions, a fixed scope and a price. A $50 audit is credited toward the build if you want a written plan first." },
  { q: "Where are you based, and when do you work?", a: "Faisalabad, Pakistan, on Pakistan time (UTC+5). That overlaps the European working day and the US morning, so replies land inside your day." },
  { q: "Which languages do you work in?", a: "English for all client work. Urdu as well, if you prefer it." },
  { q: "Are the builds on this page real client work?", a: "They are concept builds with simulated data, labelled as such. They show how I design and build. I do not invent clients, reviews or earnings." },
  { q: "What do you need from me?", a: "Your offer in plain words, any logo or photos you have, and one person who can answer questions. I handle design, build and launch." },
];

const types = [
  { id: "website", label: "Website", base: 350, weeks: 3 },
  { id: "saas", label: "SaaS product", base: 750, weeks: 4 },
  { id: "agent", label: "Automated agent", base: 250, weeks: 2 },
  { id: "shopify", label: "Shopify store", base: 250, weeks: 2 },
];

export default function AwardHome() {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(0);
  const [faq, setFaq] = useState(0);
  const [type, setType] = useState(types[0]);
  const [rush, setRush] = useState(false);
  const [retainer, setRetainer] = useState(false);
  const [copied, setCopied] = useState(false);
  const [clock, setClock] = useState("");

  useEffect(() => {
    const tick = () =>
      setClock(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Karachi", hour: "2-digit", minute: "2-digit" }));
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ duration: 1.1 });
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-line]", { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.12, ease: "power4.out", delay: 0.1 });
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(el, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } });
      });
      gsap.to("[data-progress]", { scaleX: 1, ease: "none", scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 } });
      gsap.to("[data-marquee]", { xPercent: -50, duration: 26, ease: "none", repeat: -1 });
      gsap.to("[data-footname]", { xPercent: -6, ease: "none", scrollTrigger: { trigger: "[data-footer]", start: "top bottom", end: "bottom top", scrub: 0.4 } });
    }, root);
    return () => { ctx.revert(); gsap.ticker.remove(raf); lenis.destroy(); };
  }, []);

  const estimate = useMemo(() => {
    const low = Math.round(type.base * (rush ? 1.4 : 1));
    const high = Math.round(low * 1.6);
    return { low, high };
  }, [type, rush]);

  const startHref = `mailto:${EMAIL}?subject=${encodeURIComponent("Start a project: " + type.label)}&body=${encodeURIComponent(
    `Hi Zulfiqar,\n\nI want a ${type.label.toLowerCase()} built. Your page estimated $${estimate.low} to $${estimate.high}${rush ? ", rush" : ""}${retainer ? ", plus the $250/mo retainer" : ""}.\n\nAbout my project:\n`
  )}`;
  const messageHref = `mailto:${EMAIL}?subject=${encodeURIComponent("Message for Zulfiqar Ali")}`;

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch {}
  };

  return (
    <div ref={root} className={s.page}>
      <a className={s.skip} href="#work">Skip to work</a>
      <div className={s.progress} data-progress aria-hidden="true" />

      <header className={s.topbar}>
        <a className={s.brand} href="#top">Zulfiqar Ali</a>
        <nav className={s.nav} aria-label="Page">
          <a href="#work">Work</a><a href="#services">Services</a><a href="#rates">Rates</a><a href="#about">About</a>
        </nav>
        <div className={s.topActions}>
          <a className={s.btnGhost} href={messageHref}>Message</a>
          <a className={s.btnSolid} href={startHref}>Start a project</a>
        </div>
      </header>

      <main id="top" className={s.wrap}>
        <section className={s.profile} aria-label="Profile">
          <div className={s.avatar} aria-hidden="true">ZA</div>
          <div className={s.profileMain}>
            <h1 className={s.name}>Zulfiqar Ali</h1>
            <p className={s.title}>Full-stack product builder for websites, SaaS products, automated agents and Shopify stores</p>
            <ul className={s.facts}>
              <li>Faisalabad, Pakistan</li>
              <li>English and Urdu</li>
              <li>Pakistan time, UTC+5{clock ? `, ${clock} now` : ""}</li>
              <li>Replies within one working day</li>
            </ul>
          </div>
          <div className={s.profileSide}>
            <p className={s.priceLabel}>Projects from</p>
            <p className={s.price}>$250</p>
            <a className={s.btnSolidBig} href={startHref}>Start a project</a>
            <a className={s.btnGhostBig} href={messageHref}>Message</a>
          </div>
        </section>

        <section className={s.hero}>
          <h2 className={s.heroHead}>
            <span className={s.mask}><span data-line>Websites built like products.</span></span>
            <span className={s.mask}><span data-line>Products built to be used.</span></span>
          </h2>
          <p className={s.heroSub}>
            I design and build the whole thing myself: the website your customers judge you by,
            the SaaS product behind it, the agent that answers and books, and the store that sells.
            Fixed scope, fixed price, shipped on the date we agree.
          </p>
          <div className={s.heroActions}>
            <a className={s.btnSolidBig} href={startHref}>Start a project</a>
            <a className={s.btnGhostBig} href="#rates">See rates</a>
          </div>
        </section>

        <div className={s.marquee} aria-hidden="true">
          <div className={s.marqueeTrack} data-marquee>
            {[0, 1].map((n) => (
              <span key={n}>Websites&nbsp;&nbsp;SaaS products&nbsp;&nbsp;Automated agents&nbsp;&nbsp;Shopify stores&nbsp;&nbsp;</span>
            ))}
          </div>
        </div>

        <section id="work" className={s.section}>
          <h2 className={s.h2} data-reveal>Selected builds</h2>
          <p className={s.lede} data-reveal>Concept builds with simulated data, shown so you can judge the work itself. Press one to open it.</p>
          <div className={s.builds}>
            {builds.map((b, i) => (
              <article key={b.name} className={s.build} data-reveal>
                <button className={s.buildHead} aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                  <span className={s.buildName}>{b.name}</span>
                  <span className={s.buildKind}>{b.kind}</span>
                  <span className={s.buildPrice}>{b.price}</span>
                  <span className={s.buildToggle} aria-hidden="true">{open === i ? "Close" : "Open"}</span>
                </button>
                {open === i && (
                  <div className={s.buildBody}>
                    <p className={s.stamp}>Concept build, simulated data</p>
                    <div className={s.buildGrid}>
                      <div><h3>The problem</h3><p>{b.problem}</p></div>
                      <div><h3>The call</h3><p>{b.call}</p></div>
                      <div>
                        <h3>Details</h3>
                        <p>{b.role}. {b.weeks}. {b.price}.</p>
                        <ul className={s.tags}>{b.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="services" className={s.section}>
          <h2 className={s.h2} data-reveal>Services</h2>
          <div className={s.services}>
            {services.map((sv) => (
              <article key={sv.name} className={s.service} data-reveal>
                <div>
                  <h3>{sv.name}</h3>
                  <p>{sv.includes}</p>
                </div>
                <div className={s.serviceMeta}>
                  <p className={s.servicePrice}>{sv.price}</p>
                  <p>{sv.time}</p>
                  <a href={startHref}>Start a project</a>
                </div>
              </article>
            ))}
          </div>
          <ol className={s.process} data-reveal>
            <li><strong>Scope.</strong> We agree what gets built, the price and the ship date, in writing.</li>
            <li><strong>Build.</strong> You see working pages as they land, not a reveal at the end.</li>
            <li><strong>Check.</strong> We test on real phones and browsers before launch.</li>
            <li><strong>Ship.</strong> Launched on your domain, with handover notes you can keep.</li>
          </ol>
        </section>

        <section id="rates" className={s.section}>
          <h2 className={s.h2} data-reveal>Rates</h2>
          <div className={s.ratesGrid}>
            <ul className={s.rateList} data-reveal>
              <li><span>Audit, credited toward your build</span><strong>$50</strong></li>
              <li><span>Automated agent</span><strong>from $250</strong></li>
              <li><span>Shopify store</span><strong>from $250</strong></li>
              <li><span>Website</span><strong>from $350</strong></li>
              <li><span>SaaS product</span><strong>from $750</strong></li>
              <li><span>Retainer, changes and care</span><strong>$250/mo</strong></li>
            </ul>
            <div className={s.estimator} data-reveal>
              <h3>Price your project</h3>
              <div className={s.typeRow} role="group" aria-label="Project type">
                {types.map((t) => (
                  <button key={t.id} aria-pressed={type.id === t.id} className={type.id === t.id ? s.chipOn : s.chip} onClick={() => setType(t)}>{t.label}</button>
                ))}
              </div>
              <label className={s.check}><input type="checkbox" checked={rush} onChange={(e) => setRush(e.target.checked)} /> Rush, plus 40%</label>
              <label className={s.check}><input type="checkbox" checked={retainer} onChange={(e) => setRetainer(e.target.checked)} /> Add the $250/mo retainer</label>
              <p className={s.estimate} aria-live="polite">
                ${estimate.low} to ${estimate.high}
                <span>About {type.weeks} weeks{retainer ? ", then $250/mo" : ""}. Final price fixed in writing before work starts. No payment on this page.</span>
              </p>
              <a className={s.btnSolidBig} href={startHref}>Start a project</a>
            </div>
          </div>
        </section>

        <section id="about" className={s.section}>
          <h2 className={s.h2} data-reveal>About</h2>
          <p className={s.lede} data-reveal>
            I am a full-stack builder in Faisalabad. One person designs, builds and ships your
            project, so nothing is lost between a designer, a developer and an account manager.
          </p>
          <dl className={s.profileGrid} data-reveal>
            <div><dt>Location</dt><dd>Faisalabad, Pakistan</dd></div>
            <div><dt>Languages</dt><dd>English, Urdu</dd></div>
            <div><dt>Timezone</dt><dd>Pakistan time, UTC+5</dd></div>
            <div><dt>Working hours overlap</dt><dd>Europe, and the US morning</dd></div>
            <div><dt>Response time</dt><dd>Within one working day</dd></div>
            <div><dt>Projects from</dt><dd>$250</dd></div>
            <div><dt>Tools</dt><dd>Next.js, TypeScript, React, Shopify, Vercel</dd></div>
            <div><dt>Availability</dt><dd>Taking on new projects</dd></div>
          </dl>
        </section>

        <section className={s.section}>
          <h2 className={s.h2} data-reveal>Questions</h2>
          <div className={s.faqs}>
            {faqs.map((f, i) => (
              <div key={f.q} className={s.faq} data-reveal>
                <button aria-expanded={faq === i} onClick={() => setFaq(faq === i ? -1 : i)}>{f.q}</button>
                {faq === i && <p>{f.a}</p>}
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className={s.footer} data-footer>
        <div className={s.wrap}>
          <h2 className={s.footHead}>Tell me what you want built.</h2>
          <div className={s.heroActions}>
            <a className={s.btnLight} href={startHref}>Start a project</a>
            <a className={s.btnOutlineLight} href={messageHref}>Message</a>
            <button className={s.btnOutlineLight} onClick={copyEmail}>{copied ? "Email copied" : "Copy email"}</button>
          </div>
          <p className={s.footMeta}>
            {EMAIL} · Faisalabad, Pakistan · English and Urdu
          </p>
          <div className={s.footNameWrap} aria-hidden="true"><div className={s.footName} data-footname>ZULFIQAR ALI</div></div>
          <p className={s.colophon}>Version 32. Concept builds on this page use simulated data.</p>
        </div>
      </footer>
    </div>
  );
}
